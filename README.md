# MoonPickle Guard 402（PAYATHON 2026 Machine Pay 参赛作品）

**专为 AI Agent 打造的按次计费模型安全审计 API（HTTP 402 Machine Pay × 纯 MoonBit 1.0 零 Python 沙箱）**

当自主智能体（Cursor / Claude Code / OpenClaw / HuggingFace 自动化代理）准备下载并加载第三方 `.pkl / .pt / .pth / .ckpt` 模型权重时，只需调用本服务的 `POST /api/v1/a2m/audit`，即可按次支付 **¥0.50** 完成 10 大 CWE-502 反序列化投毒检测并取得结构化中文取证报告与 **SARIF 2.1.0**。

---

## 严格遵循支付宝 Machine Pay（HTTP 402）接口契约

1. **无凭证返回 HTTP 402**：持久化创建 `PENDING_PAYMENT` 订单，按字典序对 `amount` / `currency` / `goods_name` / `out_trade_no` / `pay_before` / `resource_id` / `seller_id` / `service_id` 生成 RSA2（`RSA-SHA256`）`seller_signature`，写入 Base64URL 编码的 `Payment-Needed` 响应头。
2. **携带 `Payment-Proof` 严格验付**：调用 `alipay.aipay.agent.payment.verify`，强制核验 `active=true`、`trade_no`、`out_trade_no`、十进制 `amount`（生产环境严禁缺省回退）、`resource_id`、`pay_before` 有效期与跨单 `trade_no` 唯一性约束。
3. **SQLite 事务原子履约 + 确认**：原子生成并落盘审计结果（`PENDING_CONFIRM`），调用 `alipay.aipay.agent.fulfillment.confirm` 成功后再置为 `FULFILLED` 并返回 HTTP 200 + `Payment-Validation` 响应头；若确认暂失败返回 HTTP 502，同凭证重试幂等恢复不重复扣费。
4. **独立部署隔离**：仅实现 Machine Pay HTTP 402 协议，不混入网页收单或 `notify_url`。

---

## 支付宝 AI 付控制台「注册新服务」填报参数

- **服务类型**：`API`
- **服务名称**：`MoonPickle Guard 模型安全审计`
- **服务单价**：`0.50` 元/次
- **服务描述**：`针对 PyTorch (.pt/.pth) 与 Python Pickle (.pkl) 权重文件的零 Python 沙箱 CWE-502 安全审计 API，返回风险判定、中文攻击链取证与 SARIF 2.1.0 合规报告。适用于 AI Agent 在自动下载加载外部模型前的安全门禁场景。`
- **请求示例**：
```json
{
  "sampleId": "rce_os_system",
  "policy": "pytorch"
}
```

---

## 本地测试与启动

```bash
npm install
npm test
npm start
# 打开 http://127.0.0.1:3466 使用交互式 HTTP 402 协议探测台
```


---

## 配套支付宝 SkillPay 技能包（已上线销售中）

- **模型安检官·AI模型零执行安全审计（买断 ¥4.99）**：`https://skillpay.alipay.com/shelf/product?productId=P0806000215804787&merchantId=2088932932937573`
