import * as moonpickle from '../engine/moonpickle.mjs';

const RULE_CATALOG = {
  MPK001: {
    name: '高危操作系统 / 代码执行全局调用',
    cwe: 'CWE-502 / CWE-78',
    severity: 'CRITICAL',
    attackChain:
      '攻击者在 Pickle 字节码中通过 GLOBAL / STACK_GLOBAL 引入 os.system、posix.system、nt.system、subprocess、eval、exec 等高危可调用对象，并借助 REDUCE / NEWOBJ 在 torch.load() 或 pickle.loads() 反序列化瞬间直接执行任意系统命令或反弹 Shell。',
    remediation:
      '立即拦截该模型文件，禁止在任何宿主机/GPU 服务器直接 torch.load()。建议改用 Safetensors 格式，或仅在无网只读隔离容器内进行人工取证。',
  },
  MPK002: {
    name: '动态反射 / 可调用 Gadget 链',
    cwe: 'CWE-502 / CWE-470',
    severity: 'CRITICAL',
    attackChain:
      '利用 builtins.__import__、importlib.import_module、operator.attrgetter、getattr 等反射原语在运行期动态绕过静态黑名单，二次加载隐藏的危险模块。',
    remediation:
      '拒绝加载含动态反射链的 Checkpoint，要求上游模型提供方重新导出为纯张量权重（.safetensors）。',
  },
  MPK003: {
    name: '网络外联 / 文件系统读写全局调用',
    cwe: 'CWE-502 / CWE-918',
    severity: 'HIGH',
    attackChain:
      '字节码调用 urllib、requests、socket、http.client、pathlib 或文件读写接口，可能在加载模型时静默窃取本地 API Key / 环境变量或下载二阶段恶意载荷。',
    remediation:
      '禁止该模型进入联网训练或推理节点，排查是否存在凭据外泄风险。',
  },
  MPK004: {
    name: '栈丢弃隐匿副作用载荷（POP / POP_MARK 抹除痕迹）',
    cwe: 'CWE-502',
    severity: 'CRITICAL',
    attackChain:
      '极具欺骗性的高级投毒手法：恶意代码执行完毕后立即使用 POP / POP_MARK 将返回值从栈中丢弃，最终只返回一个看似完全正常的模型字典/权重，绕过常规事后结果检查。',
    remediation:
      '该行为高度指向蓄意后门投毒（常见于伪装开源模型），务必彻底隔离并审查同源全部权重文件。',
  },
  MPK005: {
    name: '动态混淆 STACK_GLOBAL 构造',
    cwe: 'CWE-502',
    severity: 'HIGH',
    attackChain:
      '通过非字面量或动态栈操作拼接 STACK_GLOBAL 模块名与函数名，企图规避基于明文字符串匹配的传统静态扫描器。',
    remediation:
      '拒绝加载动态构造全局符号的字节码流，要求重新导出标准无混淆权重。',
  },
  MPK006: {
    name: '越界外部全局导入（超出安全策略白名单）',
    cwe: 'CWE-502',
    severity: 'MEDIUM',
    attackChain:
      '字节码引用了当前安全策略（StrictData / PyTorchSafe / NumPySafe）白名单之外的模块与函数，可能触发非预期副作用或自定义类构造器漏洞。',
    remediation:
      '人工核查被调用模块是否为可信框架组件；如无必要，切换到更严格的 weights_only=True 或 Safetensors 管道。',
  },
  MPK007: {
    name: '非标准 EXT 扩展注册表滥用（EXT1/2/4）',
    cwe: 'CWE-502',
    severity: 'HIGH',
    attackChain:
      '使用 EXT1/EXT2/EXT4 操作码引用 copyreg._inverted_registry 外部注册对象，可能被用于绕过基于符号名的常规检测。',
    remediation:
      '检查部署环境是否注册了自定义 copyreg 扩展，生产加载链默认禁用 EXT 操作码。',
  },
  MPK008: {
    name: '可疑 BUILD / __setstate__ 状态覆写',
    cwe: 'CWE-502',
    severity: 'HIGH',
    attackChain:
      '通过 BUILD 操作码向目标对象注入属性字典或触发 __setstate__ 回调，可能覆写关键对象方法并在后续调用时触发任意代码执行。',
    remediation:
      '核查目标类及其 __setstate__ 实现，建议改用纯张量格式规避对象状态注入。',
  },
  MPK009: {
    name: '多流拼接 / 尾部 Polyglot 隐藏载荷',
    cwe: 'CWE-502 / CWE-436',
    severity: 'HIGH',
    attackChain:
      '单个文件在第一个 STOP 操作码之后仍拼接了第二段乃至多段 Pickle 流。部分扫描器只检查第一段安全流便放行，而循环加载逻辑会继续执行隐藏的后续恶意流。',
    remediation:
      '拒绝多流拼接文件，规范模型归档应只包含单一干净流。',
  },
  MPK010: {
    name: 'PyTorch ZIP 归档结构异常 / 持久化 ID 风险',
    cwe: 'CWE-436 / CWE-22',
    severity: 'CRITICAL',
    attackChain:
      '检测到 PyTorch .pt ZIP 归档中存在同名 data.pkl 遮蔽（解析器差异攻击）、前置 Polyglot 字节、../ 路径穿越项或非标准持久化 ID 引用，专门用于绕过安全扫描器与 PyTorch 加载器之间的解析差异。',
    remediation:
      '立即拦截该归档！此类结构几乎不可能由正常 torch.save() 生成，属于典型的 AI 供应链对抗样本。',
  },
};

export function bufferToHex(buffer) {
  return Buffer.from(buffer).toString('hex');
}

export function analyzePayloadBuffer(buffer, { filename = 'upload.pkl', policy = 'pytorch' } = {}) {
  const safePolicy = ['strict', 'pytorch', 'numpy'].includes(policy) ? policy : 'pytorch';
  const hex = bufferToHex(buffer);

  const rawReportStr = moonpickle.moonpickle_scan_hex(hex, safePolicy);
  const report = JSON.parse(rawReportStr);
  if (report.error) {
    throw new Error(`MoonPickle 引擎解析失败: ${report.error}`);
  }

  let disasmText = '';
  if (report.is_archive) {
    disasmText =
      '; [PyTorch ZIP Archive Container]\n' +
      `; 已自动解包并审计 ZIP 内部 ${report.streams_scanned || 1} 个数据流（共 ${report.instruction_count || 0} 条字节码指令）\n` +
      '; 命中的外部符号:\n' +
      ((report.globals_found || []).map((g) => `;   - ${g}`).join('\n') || ';   (无)');
  } else {
    try {
      disasmText = moonpickle.moonpickle_disassemble_hex(hex);
    } catch {
      disasmText = '(字节码反汇编不可用)';
    }
  }

  const findings = Array.isArray(report.findings) ? report.findings : [];
  const enrichedFindings = findings.map((f, idx) => {
    const code = f.rule_id || f.ruleId || f.id || 'MPK003';
    const meta = RULE_CATALOG[code] || {
      name: '安全策略告警',
      cwe: 'CWE-502',
      severity: f.severity || 'MEDIUM',
      attackChain: f.message || '检测到潜在不安全的反序列化行为。',
      remediation: '建议人工核查该字节码并优先迁移至 Safetensors。',
    };
    return {
      index: idx + 1,
      ruleId: code,
      title: meta.name,
      cwe: meta.cwe,
      severity: (f.severity || meta.severity || 'MEDIUM').toUpperCase(),
      offset: f.offset ?? f.byte_offset ?? 0,
      message: f.message || f.detail || meta.name,
      attackChain: meta.attackChain,
      remediation: meta.remediation,
    };
  });

  const verdict = String(report.verdict || 'SAFE').toUpperCase();
  const riskScore = Number(report.risk_score ?? report.riskScore ?? 0);

  const executiveSummary =
    verdict === 'MALICIOUS'
      ? `高危拦截：在「${filename}」中检出 ${enrichedFindings.length} 项高危 CWE-502 反序列化风险（综合风险分 ${riskScore}/100）。严禁在宿主机直接执行 torch.load() / pickle.loads()！`
      : verdict === 'SUSPICIOUS'
        ? `可疑预警：「${filename}」包含 ${enrichedFindings.length} 项超出当前策略白名单的调用或结构异常（风险分 ${riskScore}/100），建议解锁完整中文取证报告核对字节码后决定是否放行。`
        : `体检通过：「${filename}」在「${safePolicy}」策略下未发现恶意可调用链或高危结构异常（风险分 ${riskScore}/100），属于安全数据/合规权重结构。`;

  const forensics = {
    engine: 'MoonPickle v0.1.0 (Pure MoonBit 1.0 -> JS/Wasm Zero-Python Sandbox)',
    filename,
    policy: safePolicy,
    verdict,
    riskScore,
    executiveSummary,
    enrichedFindings,
    recommendations:
      verdict === 'SAFE'
        ? [
            '在生产加载链路中继续开启 PyTorch `weights_only=True` 防护。',
            '推荐将团队内部流转的权重统一转换为 `.safetensors` 格式归档。',
            '可在 CI/CD 中导入本报告的 SARIF 2.1.0 文件，实现模型入库自动门禁。',
          ]
        : [
            '立刻阻断该文件进入训练/推理集群，严禁在具有外网或敏感凭据的机器上加载。',
            '下载完整 SARIF 2.1.0 报告接入 GitHub Code Scanning / 内部安全工单留证。',
            '核查模型下载源与 SHA-256 校验值，联系发布者核实是否遭遇供应链投毒。',
          ],
  };

  const sarif = buildSarifReport({ filename, verdict, riskScore, enrichedFindings });

  return {
    report,
    disasmText,
    verdict,
    riskScore,
    forensics,
    sarif,
  };
}

function mapSarifLevel(sev) {
  if (sev === 'CRITICAL' || sev === 'HIGH') return 'error';
  if (sev === 'MEDIUM') return 'warning';
  return 'note';
}

function buildSarifReport({ filename, enrichedFindings }) {
  const uniqueRules = new Map();
  for (const f of enrichedFindings) {
    if (!uniqueRules.has(f.ruleId)) {
      uniqueRules.set(f.ruleId, {
        id: f.ruleId,
        name: f.title,
        shortDescription: { text: f.title },
        fullDescription: { text: f.attackChain },
        help: { text: f.remediation },
        properties: { tags: ['security', 'CWE-502', 'ai-supply-chain'] },
      });
    }
  }

  return {
    $schema: 'https://json.schemastore.org/sarif-2.1.0.json',
    version: '2.1.0',
    runs: [
      {
        tool: {
          driver: {
            name: 'ModelGuard AI (MoonPickle Engine)',
            version: '1.0.0',
            informationUri: 'https://github.com/qinshoudada666-svg/moonpickle',
            rules: [...uniqueRules.values()],
          },
        },
        results: enrichedFindings.map((f) => ({
          ruleId: f.ruleId,
          level: mapSarifLevel(f.severity),
          message: { text: `[${f.cwe}] ${f.title}: ${f.message}` },
          locations: [
            {
              physicalLocation: {
                artifactLocation: { uri: filename },
                region: { byteOffset: Number(f.offset) || 0, byteLength: 1 },
              },
            },
          ],
        })),
      },
    ],
  };
}
