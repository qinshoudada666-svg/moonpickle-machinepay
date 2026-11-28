import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { AlipaySdk } from 'alipay-sdk';
import { amountsEqual, normalizeAmount } from './repository.mjs';

export const SANDBOX_GATEWAY = 'https://openapi-sandbox.dl.alipaydev.com/gateway.do';
export const PROD_GATEWAY = 'https://openapi.alipay.com/gateway.do';
export const SANDBOX_SERVICE_ID = 'api_mock_service_id';

export function base64UrlEncode(str) {
  return Buffer.from(str, 'utf8')
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');
}

export function base64UrlDecode(str) {
  let padded = String(str || '').replace(/-/g, '+').replace(/_/g, '/');
  while (padded.length % 4) padded += '=';
  return Buffer.from(padded, 'base64').toString('utf8');
}

export function formatISO8601WithTimezone(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  const offset = -date.getTimezoneOffset();
  const sign = offset >= 0 ? '+' : '-';
  const hh = pad(Math.floor(Math.abs(offset) / 60));
  const mm = pad(Math.abs(offset) % 60);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}${sign}${hh}:${mm}`;
}

/**
 * Generates RSA-SHA256 seller_signature over canonical sorted bill parameters:
 * amount, currency, goods_name, out_trade_no, pay_before, resource_id, seller_id, service_id
 */
export function generateSellerSignature(params, privateKeyRaw) {
  const keys = Object.keys(params).sort();
  const signContent = keys
    .filter((k) => params[k] !== null && params[k] !== undefined && params[k] !== '')
    .map((k) => `${k}=${params[k]}`)
    .join('&');

  let keyObj;
  if (privateKeyRaw.includes('BEGIN ')) {
    keyObj = crypto.createPrivateKey(privateKeyRaw);
  } else {
    // Try PKCS#1 first (standard for Alipay Node.js SDK / appPrivatePkcsKey), fallback to PKCS#8
    try {
      keyObj = crypto.createPrivateKey({
        key: Buffer.from(privateKeyRaw, 'base64'),
        format: 'der',
        type: 'pkcs1',
      });
    } catch {
      keyObj = crypto.createPrivateKey({
        key: Buffer.from(privateKeyRaw, 'base64'),
        format: 'der',
        type: 'pkcs8',
      });
    }
  }

  return crypto.createSign('RSA-SHA256').update(signContent, 'utf8').sign(keyObj, 'base64');
}

export function loadMachinePayConfig(projectRoot) {
  const explicitMode = (process.env.ALIPAY_MODE || '').trim().toLowerCase();
  const sandboxPath = path.resolve(projectRoot, '.alipay-sandbox.json');
  const priceAmount = normalizeAmount(process.env.A2M_PRICE_AMOUNT || '0.50') || '0.50';
  const sellerName = (process.env.A2M_SELLER_NAME || 'MoonPickle Guard AI安全审计').trim();
  const goodsName = (process.env.A2M_GOODS_NAME || 'AI模型CWE-502按次深度安全审计').trim();

  if (explicitMode === 'production') {
    const appId = (process.env.ALIPAY_APP_ID || '').trim();
    const privateKey = (process.env.ALIPAY_PRIVATE_KEY || '').trim();
    const alipayPublicKey = (process.env.ALIPAY_PUBLIC_KEY || '').trim();
    const sellerId = (process.env.ALIPAY_SELLER_ID || '').trim();
    const serviceId = (process.env.ALIPAY_SERVICE_ID || '').trim();
    const gateway = (process.env.ALIPAY_GATEWAY || PROD_GATEWAY).trim();

    if (!appId || !privateKey || !alipayPublicKey || !sellerId || !serviceId || serviceId === SANDBOX_SERVICE_ID) {
      return {
        configured: false,
        mode: 'production',
        priceAmount,
        sellerName,
        goodsName,
        reason: '生产模式缺少 ALIPAY_APP_ID / ALIPAY_PRIVATE_KEY / ALIPAY_PUBLIC_KEY / ALIPAY_SELLER_ID / 真实 ALIPAY_SERVICE_ID',
      };
    }

    return {
      configured: true,
      mode: 'production',
      appId,
      privateKey,
      alipayPublicKey,
      sellerId,
      serviceId,
      gateway,
      priceAmount,
      sellerName,
      goodsName,
    };
  }

  if (fs.existsSync(sandboxPath)) {
    const raw = JSON.parse(fs.readFileSync(sandboxPath, 'utf8'));
    const appEntry = Array.isArray(raw.appIds) ? raw.appIds[0] : null;
    const appId = appEntry?.appId?.trim() || '';
    const privateKey = (appEntry?.appPrivatePkcsKey || appEntry?.appPrivateKey || '').trim();
    const alipayPublicKey = (appEntry?.alipayPublicKey || '').trim();
    const sellerId = (raw?.sandboxAccounts?.partner?.userId || '').trim();

    if (!appId || !privateKey || !alipayPublicKey || !sellerId) {
      return {
        configured: false,
        mode: 'sandbox',
        priceAmount,
        sellerName,
        goodsName,
        reason: '.alipay-sandbox.json 缺少必需字段',
      };
    }

    return {
      configured: true,
      mode: 'sandbox',
      appId,
      privateKey,
      alipayPublicKey,
      sellerId,
      serviceId: SANDBOX_SERVICE_ID,
      gateway: SANDBOX_GATEWAY,
      priceAmount,
      sellerName,
      goodsName,
    };
  }

  return {
    configured: false,
    mode: 'unconfigured',
    priceAmount,
    sellerName,
    goodsName,
    reason: '尚未配置 .alipay-sandbox.json（沙箱）或 ALIPAY_MODE=production 正式环境变量',
  };
}

export function createMachinePayGateway(projectRoot, overrideConfig = null, overrideSdk = null) {
  const config = overrideConfig || loadMachinePayConfig(projectRoot);
  let sdk = overrideSdk || null;
  if (!sdk && config.configured) {
    sdk = new AlipaySdk({
      appId: config.appId,
      privateKey: config.privateKey,
      alipayPublicKey: config.alipayPublicKey,
      gateway: config.gateway,
      signType: 'RSA2',
      timeout: 30000,
    });
  }

  function isExactSandboxMode() {
    return config.gateway === SANDBOX_GATEWAY && config.serviceId === SANDBOX_SERVICE_ID;
  }

  function assertConfigured() {
    if (!config.configured || !sdk) {
      const err = new Error(config.reason || 'Machine Pay 支付宝配置未就绪');
      err.code = 'A2M_NOT_CONFIGURED';
      throw err;
    }
  }

  function buildPaymentNeeded({ outTradeNo, resourceId, payBeforeStr, amount = config.priceAmount }) {
    assertConfigured();
    const currency = 'CNY';
    const sellerSignature = generateSellerSignature(
      {
        amount,
        currency,
        goods_name: config.goodsName,
        out_trade_no: outTradeNo,
        pay_before: payBeforeStr,
        resource_id: resourceId,
        seller_id: config.sellerId,
        service_id: config.serviceId,
      },
      config.privateKey
    );

    const payload = {
      protocol: {
        out_trade_no: outTradeNo,
        amount,
        currency,
        resource_id: resourceId,
        pay_before: payBeforeStr,
        seller_signature: sellerSignature,
        seller_sign_type: 'RSA2',
        seller_unique_id: config.sellerId,
      },
      method: {
        seller_name: config.sellerName,
        seller_id: config.sellerId,
        seller_app_id: config.appId,
        goods_name: config.goodsName,
        seller_unique_id_key: 'seller_id',
        service_id: config.serviceId,
      },
    };
    return {
      payload,
      encoded: base64UrlEncode(JSON.stringify(payload)),
    };
  }

  function parsePaymentProofHeader(rawHeader) {
    try {
      const decoded = base64UrlDecode(rawHeader);
      const json = JSON.parse(decoded);
      const paymentProof = json?.protocol?.payment_proof?.trim() || '';
      const tradeNo = json?.protocol?.trade_no?.trim() || '';
      const clientSession = json?.method?.client_session?.trim() || '';
      if (!paymentProof || !tradeNo) return null;
      return { paymentProof, tradeNo, clientSession };
    } catch {
      return null;
    }
  }

  async function verifyPaymentProof({ paymentProof, tradeNo, clientSession }) {
    assertConfigured();
    const bizContent = {
      payment_proof: paymentProof,
      trade_no: tradeNo,
      ...(clientSession ? { client_session: clientSession } : {}),
    };
    const resp = await sdk.exec('alipay.aipay.agent.payment.verify', { bizContent });
    const data = resp?.alipay_aipay_agent_payment_verify_response || resp || {};
    if (String(data.code) !== '10000') {
      return {
        ok: false,
        code: data.code,
        subCode: data.sub_code || data.errorCode,
        subMsg: data.sub_msg || data.msg || '支付凭证验证失败',
      };
    }

    return {
      ok: true,
      active: data.active === true,
      tradeNo: data.trade_no || data.tradeNo || '',
      outTradeNo: data.out_trade_no || data.outTradeNo || '',
      amount: data.amount,
      resourceId: data.resource_id || data.resourceId || '',
    };
  }

  async function confirmFulfillment(tradeNo) {
    assertConfigured();
    if (!tradeNo) return false;
    const resp = await sdk.exec('alipay.aipay.agent.fulfillment.confirm', {
      bizContent: { trade_no: tradeNo },
    });
    const data = resp?.alipay_aipay_agent_fulfillment_confirm_response || resp || {};
    return String(data.code) === '10000';
  }

  function validateVerificationAgainstOrder({ verifyResult, proofTradeNo, order, expectedResourceId }) {
    const sandboxMode = isExactSandboxMode();
    const verifiedTradeNo = verifyResult.tradeNo || (sandboxMode ? proofTradeNo : '');
    const amountMissing =
      verifyResult.amount === undefined || verifyResult.amount === null || verifyResult.amount === '';
    // Strict production guard: NEVER fallback to local order amount outside exact sandbox!
    const verifiedAmount = amountMissing && sandboxMode && order ? order.amount : verifyResult.amount;
    const verifiedResourceId =
      verifyResult.resourceId || (sandboxMode && order ? order.resourceId : '');

    if (
      verifyResult.active !== true ||
      !verifiedTradeNo ||
      verifiedTradeNo !== proofTradeNo ||
      !verifyResult.outTradeNo ||
      !verifiedResourceId ||
      !order
    ) {
      return { valid: false, reason: 'PROOF_OR_ORDER_INVALID' };
    }

    const amountOk = amountsEqual(order.amount, verifiedAmount);
    const resourceOk = order.resourceId === verifiedResourceId && verifiedResourceId === expectedResourceId;
    const inProgress = ['PENDING_CONFIRM', 'FULFILLED'].includes(order.fulfillStatus);
    const orderUsable =
      order.currency === 'CNY' &&
      ['PENDING_PAYMENT', 'PAID'].includes(order.orderStatus) &&
      ['UNFULFILLED', 'PENDING_CONFIRM', 'FULFILLED'].includes(order.fulfillStatus) &&
      (inProgress || Date.parse(order.payBefore) > Date.now());

    if (!amountOk) return { valid: false, reason: 'AMOUNT_MISMATCH' };
    if (!resourceOk) return { valid: false, reason: 'RESOURCE_MISMATCH' };
    if (!orderUsable) return { valid: false, reason: 'ORDER_NOT_USABLE' };

    return {
      valid: true,
      tradeNo: verifiedTradeNo,
      outTradeNo: verifyResult.outTradeNo,
      amount: normalizeAmount(verifiedAmount),
      resourceId: verifiedResourceId,
    };
  }

  return {
    config,
    isExactSandboxMode,
    getPublicStatus() {
      return {
        configured: config.configured,
        mode: config.mode,
        priceAmount: config.priceAmount,
        serviceId: config.configured ? config.serviceId : null,
        appIdMasked: config.appId ? `${config.appId.slice(0, 6)}***${config.appId.slice(-4)}` : null,
        reason: config.configured ? null : config.reason,
      };
    },
    buildPaymentNeeded,
    parsePaymentProofHeader,
    verifyPaymentProof,
    confirmFulfillment,
    validateVerificationAgainstOrder,
  };
}
