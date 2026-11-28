import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  SANDBOX_GATEWAY,
  PROD_GATEWAY,
  SANDBOX_SERVICE_ID,
  base64UrlDecode,
  base64UrlEncode,
  createMachinePayGateway,
} from '../src/a2m.mjs';
import { AUDIT_RESOURCE_PATH, createMachinePayApp } from '../src/server.mjs';

const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', {
  modulusLength: 2048,
  privateKeyEncoding: { type: 'pkcs1', format: 'der' },
  publicKeyEncoding: { type: 'spki', format: 'pem' },
});
const PRIVATE_KEY_B64 = privateKey.toString('base64');

function verifySellerBillSignature(paymentNeeded) {
  const { protocol, method } = paymentNeeded;
  const params = {
    amount: protocol.amount,
    currency: protocol.currency,
    goods_name: method.goods_name,
    out_trade_no: protocol.out_trade_no,
    pay_before: protocol.pay_before,
    resource_id: protocol.resource_id,
    seller_id: method.seller_id,
    service_id: method.service_id,
  };
  const signContent = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join('&');
  return crypto
    .createVerify('RSA-SHA256')
    .update(signContent, 'utf8')
    .verify(publicKey, protocol.seller_signature, 'base64');
}

async function startServer({ mode = 'sandbox', sdkHandler }) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'moonpickle-a2m-'));
  const dbPath = path.join(tmpDir, 'a2m.sqlite');
  const cfg = {
    configured: true,
    mode,
    appId: '2026999900008888',
    privateKey: PRIVATE_KEY_B64,
    alipayPublicKey: 'MOCK_ALIPAY_PUB',
    sellerId: '2088102180008888',
    serviceId: mode === 'sandbox' ? SANDBOX_SERVICE_ID : 'prod_service_real_001',
    gateway: mode === 'sandbox' ? SANDBOX_GATEWAY : PROD_GATEWAY,
    priceAmount: '0.50',
    sellerName: 'MoonPickle Guard',
    goodsName: 'AI模型CWE-502按次安全审计',
  };
  const gateway = createMachinePayGateway(tmpDir, cfg, { exec: sdkHandler });
  const { app, orderRepository } = createMachinePayApp({ dbPath, gatewayOverride: gateway });
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  return {
    baseUrl: `http://127.0.0.1:${server.address().port}`,
    close: async () => {
      await new Promise((r) => server.close(r));
      orderRepository.db.close();
      fs.rmSync(tmpDir, { recursive: true, force: true });
    },
  };
}

test('HTTP 402 bill RSA2 signing, strict Payment-Proof verify, fulfillment retry & idempotency', async () => {
  let confirmCalls = 0;
  let failFirstConfirm = true;
  let activeOutTradeNo = '';

  const srv = await startServer({
    mode: 'sandbox',
    sdkHandler: async (method, { bizContent }) => {
      if (method === 'alipay.aipay.agent.payment.verify') {
        if (bizContent.payment_proof === 'BAD_AMT_PROOF') {
          return {
            code: '10000',
            active: true,
            trade_no: bizContent.trade_no,
            out_trade_no: activeOutTradeNo,
            amount: '0.01',
            resource_id: AUDIT_RESOURCE_PATH,
          };
        }
        return {
          code: '10000',
          active: true,
          trade_no: bizContent.trade_no,
          out_trade_no: activeOutTradeNo,
          amount: '0.50',
          resource_id: AUDIT_RESOURCE_PATH,
        };
      }
      if (method === 'alipay.aipay.agent.fulfillment.confirm') {
        confirmCalls += 1;
        if (failFirstConfirm) {
          failFirstConfirm = false;
          return { code: '20000', sub_code: 'isp.unknow-error', sub_msg: '系统繁忙' };
        }
        return { code: '10000', msg: 'Success' };
      }
      throw new Error('unexpected sdk method ' + method);
    },
  });

  try {
    // 1. Unpaid request -> HTTP 402 + signed Payment-Needed header
    const r402 = await fetch(`${srv.baseUrl}${AUDIT_RESOURCE_PATH}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sampleId: 'stealth_pop_backdoor' }),
    });
    assert.equal(r402.status, 402);
    const neededRaw = r402.headers.get('payment-needed');
    assert.ok(neededRaw);
    const needed = JSON.parse(base64UrlDecode(neededRaw));
    assert.equal(needed.method.service_id, SANDBOX_SERVICE_ID);
    assert.equal(verifySellerBillSignature(needed), true);
    activeOutTradeNo = needed.protocol.out_trade_no;

    // 2. Tampered/mismatched amount proof MUST be rejected with 402
    const badProof = base64UrlEncode(
      JSON.stringify({ protocol: { payment_proof: 'BAD_AMT_PROOF', trade_no: 'T_BAD_1' } })
    );
    const rBadAmt = await fetch(`${srv.baseUrl}${AUDIT_RESOURCE_PATH}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Payment-Proof': badProof },
      body: JSON.stringify({ sampleId: 'stealth_pop_backdoor' }),
    });
    assert.equal(rBadAmt.status, 402);

    // 3. Valid proof when confirm fails transiently -> 502, persists PENDING_CONFIRM
    const goodProof = base64UrlEncode(
      JSON.stringify({
        protocol: { payment_proof: 'VALID_PROOF_1', trade_no: '20261128A2M0001' },
        method: { client_session: 'sess_agent_01' },
      })
    );
    const r502 = await fetch(`${srv.baseUrl}${AUDIT_RESOURCE_PATH}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Payment-Proof': goodProof },
      body: JSON.stringify({ sampleId: 'stealth_pop_backdoor' }),
    });
    assert.equal(r502.status, 502);

    // 4. Retry with SAME Payment-Proof -> confirm succeeds, delivers HTTP 200 + Payment-Validation + MPK004 audit
    const r200 = await fetch(`${srv.baseUrl}${AUDIT_RESOURCE_PATH}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Payment-Proof': goodProof },
      body: JSON.stringify({ sampleId: 'stealth_pop_backdoor' }),
    });
    assert.equal(r200.status, 200);
    const validationHeader = JSON.parse(base64UrlDecode(r200.headers.get('payment-validation')));
    assert.equal(validationHeader.validated, true);
    assert.equal(validationHeader.trade_no, '20261128A2M0001');
    const body = await r200.json();
    assert.equal(body.already_fulfilled, false);
    assert.equal(body.audit.verdict, 'MALICIOUS');
    assert.ok(body.audit.findings.some((f) => f.ruleId === 'MPK004'));
    assert.equal(body.audit.sarif.version, '2.1.0');

    // 5. Idempotent replay after FULFILLED -> returns cached result without calling confirm again!
    const confirmBefore = confirmCalls;
    const rReplay = await fetch(`${srv.baseUrl}${AUDIT_RESOURCE_PATH}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Payment-Proof': goodProof },
      body: JSON.stringify({ sampleId: 'stealth_pop_backdoor' }),
    });
    assert.equal(rReplay.status, 200);
    const replayBody = await rReplay.json();
    assert.equal(replayBody.already_fulfilled, true);
    assert.equal(confirmCalls, confirmBefore);
  } finally {
    await srv.close();
  }
});

test('Production mode strictly rejects missing verify amount (never falls back)', async () => {
  let activeOutTradeNo = '';
  const srv = await startServer({
    mode: 'production',
    sdkHandler: async (method, { bizContent }) => {
      if (method === 'alipay.aipay.agent.payment.verify') {
        return {
          code: '10000',
          active: true,
          trade_no: bizContent.trade_no,
          out_trade_no: activeOutTradeNo,
          amount: '', // missing in production -> MUST REJECT!
          resource_id: AUDIT_RESOURCE_PATH,
        };
      }
      return { code: '10000' };
    },
  });
  try {
    const r402 = await fetch(`${srv.baseUrl}${AUDIT_RESOURCE_PATH}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sampleId: 'rce_os_system' }),
    });
    const needed = JSON.parse(base64UrlDecode(r402.headers.get('payment-needed')));
    activeOutTradeNo = needed.protocol.out_trade_no;

    const proof = base64UrlEncode(
      JSON.stringify({ protocol: { payment_proof: 'PROD_NO_AMT', trade_no: 'T_PROD_1' } })
    );
    const res = await fetch(`${srv.baseUrl}${AUDIT_RESOURCE_PATH}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Payment-Proof': proof },
      body: JSON.stringify({ sampleId: 'rce_os_system' }),
    });
    assert.equal(res.status, 402);
  } finally {
    await srv.close();
  }
});
