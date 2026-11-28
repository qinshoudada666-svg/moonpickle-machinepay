import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { analyzePayloadBuffer } from './analyzer.mjs';
import {
  base64UrlEncode,
  createMachinePayGateway,
  formatISO8601WithTimezone,
} from './a2m.mjs';
import { createSqliteOrderRepository, normalizeAmount } from './repository.mjs';
import { DEMO_SAMPLES } from './samples.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

const PORT = Number(process.env.PORT || 3466);
const HOST = process.env.HOST || '127.0.0.1';
const DB_PATH = path.resolve(PROJECT_ROOT, process.env.DB_FILE || 'data/machinepay.sqlite');

export const AUDIT_RESOURCE_PATH = '/api/v1/a2m/audit';

export function createMachinePayApp({
  projectRoot = PROJECT_ROOT,
  dbPath = DB_PATH,
  gatewayOverride = null,
} = {}) {
  const app = express();
  const orderRepository = createSqliteOrderRepository(dbPath);
  const gateway = gatewayOverride || createMachinePayGateway(projectRoot);

  app.use(express.json({ limit: '15mb' }));
  app.use(express.static(path.join(projectRoot, 'public'), { dotfiles: 'allow' }));

  function resolveInputPayload(body = {}, query = {}) {
    const sampleId = body.sampleId || query.sampleId;
    const policy = body.policy || query.policy || 'pytorch';
    if (sampleId) {
      const sample = DEMO_SAMPLES.find((s) => s.id === sampleId);
      if (!sample) {
        const err = new Error(`未找到演示样本: ${sampleId}`);
        err.status = 404;
        throw err;
      }
      return {
        buffer: Buffer.from(sample.hex, 'hex'),
        filename: sample.filename,
        policy: body.policy || query.policy || sample.policy,
      };
    }
    if (typeof body.contentBase64 === 'string' && body.contentBase64.length > 0) {
      const buffer = Buffer.from(body.contentBase64, 'base64');
      if (buffer.length === 0 || buffer.length > 10 * 1024 * 1024) {
        const err = new Error('载荷大小须在 1 字节至 10MB 之间');
        err.status = 400;
        throw err;
      }
      return {
        buffer,
        filename: String(body.filename || 'agent_upload.pkl').slice(0, 160),
        policy,
      };
    }
    // Default sample for GET quick-test / precheck convenience
    const fallback = DEMO_SAMPLES.find((s) => s.id === 'rce_os_system') || DEMO_SAMPLES[0];
    return {
      buffer: Buffer.from(fallback.hex, 'hex'),
      filename: fallback.filename,
      policy: fallback.policy,
    };
  }

  async function issuePaymentRequired(req, res, resourceId, requestDigest) {
    try {
      const outTradeNo = `A2M_${Date.now()}_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`;
      const amount = normalizeAmount(gateway.config.priceAmount) || '0.50';
      const payBeforeStr = formatISO8601WithTimezone(new Date(Date.now() + 30 * 60 * 1000));

      const { payload, encoded } = gateway.buildPaymentNeeded({
        outTradeNo,
        resourceId,
        payBeforeStr,
        amount,
      });

      await orderRepository.createPending({
        outTradeNo,
        amount,
        currency: 'CNY',
        resourceId,
        goodsName: gateway.config.goodsName,
        payBefore: payBeforeStr,
        requestDigest,
      });

      res.set('Payment-Needed', encoded);
      return res.status(402).json({
        code: 'Payment-Needed',
        message: '需要通过支付宝 Machine Pay（HTTP 402）完成按次支付后重试并携带 Payment-Proof 请求头',
        out_trade_no: outTradeNo,
        amount,
        currency: 'CNY',
        goods_name: gateway.config.goodsName,
        resource_id: resourceId,
        pay_before: payBeforeStr,
        protocol_preview: {
          service_id: payload.method.service_id,
          seller_sign_type: payload.protocol.seller_sign_type,
        },
      });
    } catch (err) {
      const status = err?.code === 'A2M_NOT_CONFIGURED' ? 503 : 500;
      return res.status(status).json({
        code: err?.code || 'CREATE_ORDER_ERROR',
        message: err?.message || '生成 HTTP 402 账单失败',
      });
    }
  }

  function sendValidatedDelivery(res, { tradeNo, outTradeNo, resourceId, serviceResult, alreadyFulfilled }) {
    res.set(
      'Payment-Validation',
      base64UrlEncode(
        JSON.stringify({
          trade_no: tradeNo,
          out_trade_no: outTradeNo,
          validated: true,
          resource_id: resourceId,
        })
      )
    );
    return res.status(200).json({
      resource_id: resourceId,
      trade_no: tradeNo,
      out_trade_no: outTradeNo,
      already_fulfilled: alreadyFulfilled,
      fulfillment_confirmed: true,
      audit: serviceResult,
    });
  }

  async function handlePaidResource(req, res) {
    const resourceId = AUDIT_RESOURCE_PATH;
    let resolved;
    try {
      resolved = resolveInputPayload(req.body, req.query);
    } catch (err) {
      return res.status(err.status || 400).json({ code: 'INVALID_PAYLOAD', message: err.message });
    }

    const requestDigest = crypto
      .createHash('sha256')
      .update(resolved.buffer)
      .update('|' + resolved.policy)
      .digest('hex');

    const rawProof = req.headers['payment-proof'];
    if (!rawProof || String(rawProof).trim() === '') {
      return issuePaymentRequired(req, res, resourceId, requestDigest);
    }

    const parsedProof = gateway.parsePaymentProofHeader(String(rawProof).trim());
    if (!parsedProof) {
      return issuePaymentRequired(req, res, resourceId, requestDigest);
    }

    try {
      const verifyResult = await gateway.verifyPaymentProof(parsedProof);
      if (!verifyResult.ok) {
        return issuePaymentRequired(req, res, resourceId, requestDigest);
      }

      const order = verifyResult.outTradeNo
        ? await orderRepository.findByOutTradeNo(verifyResult.outTradeNo)
        : null;

      const check = gateway.validateVerificationAgainstOrder({
        verifyResult,
        proofTradeNo: parsedProof.tradeNo,
        order,
        expectedResourceId: resourceId,
      });

      if (!check.valid) {
        return issuePaymentRequired(req, res, resourceId, requestDigest);
      }

      let fulfillment;
      try {
        fulfillment = await orderRepository.prepareFulfillment({
          outTradeNo: check.outTradeNo,
          tradeNo: check.tradeNo,
          expectedAmount: check.amount,
          expectedResourceId: check.resourceId,
          createResource: () => {
            const analyzed = analyzePayloadBuffer(resolved.buffer, {
              filename: resolved.filename,
              policy: resolved.policy,
            });
            return {
              engine: analyzed.forensics.engine,
              filename: resolved.filename,
              byte_size: resolved.buffer.length,
              policy: analyzed.forensics.policy,
              verdict: analyzed.verdict,
              risk_score: analyzed.riskScore,
              executive_summary: analyzed.forensics.executiveSummary,
              findings: analyzed.forensics.enrichedFindings,
              recommendations: analyzed.forensics.recommendations,
              disassembly: analyzed.disasmText,
              sarif: analyzed.sarif,
              audited_at: formatISO8601WithTimezone(new Date()),
            };
          },
        });
      } catch (err) {
        if (['TRADE_NO_REUSED', 'TRADE_NO_CONFLICT', 'ORDER_EXPIRED', 'ORDER_MISMATCH', 'ORDER_NOT_FOUND'].includes(err?.code)) {
          return issuePaymentRequired(req, res, resourceId, requestDigest);
        }
        throw err;
      }

      if (fulfillment.state === 'FULFILLED') {
        return sendValidatedDelivery(res, {
          tradeNo: check.tradeNo,
          outTradeNo: check.outTradeNo,
          resourceId: check.resourceId,
          serviceResult: fulfillment.serviceResult,
          alreadyFulfilled: true,
        });
      }

      const confirmed = await gateway.confirmFulfillment(check.tradeNo);
      if (!confirmed) {
        return res.status(502).json({
          code: 'FULFILLMENT_CONFIRM_FAILED',
          message: '审计结果已生成并持久化，但支付宝履约确认暂未成功，请使用同一 Payment-Proof 重试',
        });
      }

      await orderRepository.markFulfilled(check.outTradeNo, check.tradeNo);
      return sendValidatedDelivery(res, {
        tradeNo: check.tradeNo,
        outTradeNo: check.outTradeNo,
        resourceId: check.resourceId,
        serviceResult: fulfillment.serviceResult,
        alreadyFulfilled: false,
      });
    } catch (err) {
      return res.status(500).json({
        code: 'VERIFY_FAILED',
        message: `支付凭证核验异常: ${err?.message || 'unknown'}`,
      });
    }
  }

  // Primary HTTP 402 Machine Pay endpoint (supports both POST for agent payloads and GET for quick 402 inspection)
  app.post(AUDIT_RESOURCE_PATH, handlePaidResource);
  app.get(AUDIT_RESOURCE_PATH, handlePaidResource);

  app.get('/api/v1/status', (_req, res) => {
    res.json({
      ok: true,
      service: 'moonpickle-machinepay',
      endpoint: AUDIT_RESOURCE_PATH,
      machinePay: gateway.getPublicStatus(),
    });
  });

  app.get('/api/v1/samples', (_req, res) => {
    res.json({
      samples: DEMO_SAMPLES.map(({ id, filename, title, tag, policy, desc }) => ({
        id,
        filename,
        title,
        tag,
        policy,
        desc,
      })),
    });
  });

  app.get('/api/v1/orders', (_req, res) => {
    const orders = orderRepository.listRecent(15).map((o) => ({
      outTradeNo: o.outTradeNo,
      tradeNo: o.tradeNo,
      amount: o.amount,
      currency: o.currency,
      resourceId: o.resourceId,
      orderStatus: o.orderStatus,
      fulfillStatus: o.fulfillStatus,
      payBefore: o.payBefore,
      createdAt: o.createdAt,
    }));
    res.json({ orders });
  });

  return { app, orderRepository, gateway };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isMain) {
  const { app, gateway } = createMachinePayApp();
  app.listen(PORT, HOST, () => {
    const st = gateway.getPublicStatus();
    console.log(`[MoonPickle Guard 402] Machine Pay 服务已启动: http://${HOST}:${PORT}${AUDIT_RESOURCE_PATH}`);
    console.log(`[MoonPickle Guard 402] 状态: mode=${st.mode}, configured=${st.configured}, price=¥${st.priceAmount}`);
  });
}
