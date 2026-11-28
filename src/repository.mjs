import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export function normalizeAmount(value) {
  if (typeof value !== 'string' && typeof value !== 'number') return null;
  const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(String(value ?? '').trim());
  if (!match) return null;
  return `${BigInt(match[1]).toString()}.${(match[2] || '').padEnd(2, '0')}`;
}

export function amountsEqual(left, right) {
  const l = normalizeAmount(left);
  const r = normalizeAmount(right);
  return l !== null && r !== null && l === r;
}

/**
 * Persistent SQLite orderRepository implementing strict transactional state machine
 * for Alipay Machine Pay (HTTP 402) without in-memory fallbacks.
 */
export function createSqliteOrderRepository(dbPath) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS a2m_orders (
      out_trade_no TEXT PRIMARY KEY,
      trade_no TEXT UNIQUE,
      amount TEXT NOT NULL,
      currency TEXT NOT NULL,
      resource_id TEXT NOT NULL,
      goods_name TEXT NOT NULL,
      pay_before TEXT NOT NULL,
      order_status TEXT NOT NULL,
      fulfill_status TEXT NOT NULL,
      request_digest TEXT,
      service_result_json TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);

  const nowIso = () => new Date().toISOString();

  function mapRow(r) {
    if (!r) return null;
    return {
      outTradeNo: r.out_trade_no,
      tradeNo: r.trade_no,
      amount: r.amount,
      currency: r.currency,
      resourceId: r.resource_id,
      goodsName: r.goods_name,
      payBefore: r.pay_before,
      orderStatus: r.order_status,
      fulfillStatus: r.fulfill_status,
      requestDigest: r.request_digest,
      serviceResult: r.service_result_json ? JSON.parse(r.service_result_json) : null,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
    };
  }

  return {
    db,

    async createPending(order) {
      const normAmount = normalizeAmount(order.amount);
      if (!normAmount) throw new Error(`Invalid order amount: ${order.amount}`);
      const ts = nowIso();
      db.prepare(
        `INSERT INTO a2m_orders (
          out_trade_no, trade_no, amount, currency, resource_id, goods_name,
          pay_before, order_status, fulfill_status, request_digest, service_result_json, created_at, updated_at
        ) VALUES (?, NULL, ?, ?, ?, ?, ?, 'PENDING_PAYMENT', 'UNFULFILLED', ?, NULL, ?, ?)`
      ).run(
        order.outTradeNo,
        normAmount,
        order.currency,
        order.resourceId,
        order.goodsName,
        order.payBefore,
        order.requestDigest || null,
        ts,
        ts
      );
      return this.findByOutTradeNo(order.outTradeNo);
    },

    async findByOutTradeNo(outTradeNo) {
      const row = db.prepare('SELECT * FROM a2m_orders WHERE out_trade_no = ?').get(outTradeNo);
      return mapRow(row);
    },

    async findByTradeNo(tradeNo) {
      const row = db.prepare('SELECT * FROM a2m_orders WHERE trade_no = ?').get(tradeNo);
      return mapRow(row);
    },

    /**
     * Atomically transitions an order into PENDING_CONFIRM (generating and persisting the audit result once),
     * or returns the already-persisted result for idempotent retries / already-fulfilled orders.
     */
    async prepareFulfillment({ outTradeNo, tradeNo, expectedAmount, expectedResourceId, createResource }) {
      db.exec('BEGIN IMMEDIATE');
      try {
        const existingByTrade = db.prepare('SELECT * FROM a2m_orders WHERE trade_no = ?').get(tradeNo);
        if (existingByTrade && existingByTrade.out_trade_no !== outTradeNo) {
          db.exec('ROLLBACK');
          const err = new Error('trade_no 已被其他订单绑定，拒绝跨单复用');
          err.code = 'TRADE_NO_REUSED';
          throw err;
        }

        const row = db.prepare('SELECT * FROM a2m_orders WHERE out_trade_no = ?').get(outTradeNo);
        if (!row) {
          db.exec('ROLLBACK');
          const err = new Error('订单不存在');
          err.code = 'ORDER_NOT_FOUND';
          throw err;
        }
        if (!amountsEqual(row.amount, expectedAmount) || row.resource_id !== expectedResourceId) {
          db.exec('ROLLBACK');
          const err = new Error('金额或资源归属校验不匹配');
          err.code = 'ORDER_MISMATCH';
          throw err;
        }

        if (row.fulfill_status === 'FULFILLED' && row.service_result_json) {
          db.exec('COMMIT');
          return {
            state: 'FULFILLED',
            serviceResult: JSON.parse(row.service_result_json),
          };
        }

        if (row.fulfill_status === 'PENDING_CONFIRM' && row.service_result_json) {
          if (row.trade_no && row.trade_no !== tradeNo) {
            db.exec('ROLLBACK');
            const err = new Error('该订单已绑定其他 trade_no');
            err.code = 'TRADE_NO_CONFLICT';
            throw err;
          }
          db.exec('COMMIT');
          return {
            state: 'PENDING_CONFIRM',
            serviceResult: JSON.parse(row.service_result_json),
          };
        }

        // First-time fulfillment: must still be within pay_before window
        if (Date.parse(row.pay_before) <= Date.now()) {
          db.exec('ROLLBACK');
          const err = new Error('订单已超过支付截止时间');
          err.code = 'ORDER_EXPIRED';
          throw err;
        }

        const serviceResult = await createResource();
        const ts = nowIso();
        db.prepare(
          `UPDATE a2m_orders
           SET trade_no = ?,
               order_status = 'PAID',
               fulfill_status = 'PENDING_CONFIRM',
               service_result_json = ?,
               updated_at = ?
           WHERE out_trade_no = ?`
        ).run(tradeNo, JSON.stringify(serviceResult), ts, outTradeNo);

        db.exec('COMMIT');
        return {
          state: 'PENDING_CONFIRM',
          serviceResult,
        };
      } catch (err) {
        try {
          db.exec('ROLLBACK');
        } catch {}
        throw err;
      }
    },

    async markFulfilled(outTradeNo, tradeNo) {
      const ts = nowIso();
      db.prepare(
        `UPDATE a2m_orders
         SET fulfill_status = 'FULFILLED',
             order_status = 'PAID',
             trade_no = COALESCE(trade_no, ?),
             updated_at = ?
         WHERE out_trade_no = ?`
      ).run(tradeNo, ts, outTradeNo);
      return this.findByOutTradeNo(outTradeNo);
    },

    listRecent(limit = 20) {
      return db
        .prepare('SELECT * FROM a2m_orders ORDER BY created_at DESC LIMIT ?')
        .all(limit)
        .map(mapRow);
    },
  };
}
