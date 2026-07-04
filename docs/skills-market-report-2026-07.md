# Skill 市场调研与 Codex 训练策略（2026-07）

给 ir@idntech.io 的第一期报告。目标：搞清楚市面上哪些 agent skill 真正有价值、怎么迁移到 OpenAI Codex CLI、以及本仓库的 skill 库如何持续演进。

## 一、大盘：SKILL.md 已成跨工具开放标准

2025 年底 Anthropic 开源了 Agent Skills 格式（一个目录 + SKILL.md + 可选脚本/参考文件），随后被 OpenAI Codex CLI、Cursor、Gemini CLI 等主流工具采纳。这意味着：

- **一份 skill，到处能用**。Claude Code 生态里的优质 skill 基本可以直接放进 Codex 的 `~/.codex/skills`（全局）或仓库 `.codex/skills`（项目级）。
- Codex 额外支持 `openai.yaml` 扩展（UI 元数据、MCP 工具依赖），非必需。
- `AGENTS.md` 是 Codex 的原生项目说明文件（仓库根目录或 `~/.codex/AGENTS.md` 全局），Claude Code 也会读取。

## 二、市面上真正值得装的 skill（按价值分层）

### 第一层：行为与流程类（性价比最高，零依赖）

| Skill | 作用 | 结论 |
|---|---|---|
| Superpowers（40.9K stars） | 完整开发工作流：头脑风暴→设计规格→实现计划→审查 | 理念值得吸收，全量装偏重；本库的 `plan-before-code` 是其精简版 |
| Karpathy 行为守则（144K stars，2026-01 爆火） | 治 AI 代码通病：过度防御、编造 API、虚报完成 | 必备；本库的 `no-slop` 是其本地化适配 |

这一层不依赖任何外部服务，对每一次编码都生效，是"训练 Codex"的核心。

### 第二层：能力扩展类（按需装）

| Skill | 作用 | 适用性 |
|---|---|---|
| Supermemory | 跨会话记忆层，三大记忆基准第一 | 项目多、上下文经常丢时装 |
| agent-browser（Vercel Labs） | 面向 agent 的无头浏览器自动化 | 要做 E2E 验证或抓竞品页面时装 |
| Firecrawl | 网页抓取/搜索/爬取 | 营销场景有用：抓电商页面、竞品文案做参考 |

### 第三层：项目专属类（自己写，价值最高）

市场上装不到的，才是护城河。本仓库首个专属 skill：`add-canvas-node`——把"新增一种营销节点类型要同步改 5 处"的隐性知识固化下来，Codex/Claude 以后加节点不会漏改 mock 数据或忘补测试。

**经验法则：装 3-5 个精挑的，胜过装 50 个。** 每个 skill 的 description 都会占用模型的注意力预算，太多反而互相稀释。

## 三、Codex CLI 价值最大化清单

1. **项目根目录放 `AGENTS.md`**（已完成）：技术栈、命令、硬性约束。这是对 Codex 影响最大的单个文件。
2. **`~/.codex/AGENTS.md` 放个人全局偏好**：如"回复用中文"、"提交信息格式"。
3. **skill 放 `~/.codex/skills`**：运行 `bash scripts/sync-skills.sh` 自动同步本库 skill。
4. **善用 description 触发**：skill 不是文档，description 写清楚"什么时候用"，模型才会在对的时机调用。
5. **定期修剪**：一个月没被触发过的 skill 删掉。

## 四、本 skill 库现状

```
.codex/skills/
├── plan-before-code/   # 流程：先规划后编码
├── no-slop/            # 行为：反 AI 味守则
└── add-canvas-node/    # 项目专属：新增画布节点全流程
```

同步方式（在 MacBook 上）：

```bash
git pull
bash scripts/sync-skills.sh
```

## 五、下期候选（待验证后引入）

- 针对本项目的 `prompt-tuning` skill：如何评估和迭代 `lib/ai/schemas.ts` 里的营销 Prompt 模板质量。
- Firecrawl 类抓取能力：为"卖点矩阵"节点引入竞品页面参考。
- 发布/部署 checklist skill（配合 `scripts/` 里的部署脚本）。

## 来源

- [Agent Skills – OpenAI Codex 官方文档](https://developers.openai.com/codex/skills)
- [Custom instructions with AGENTS.md – OpenAI 官方文档](https://developers.openai.com/codex/guides/agents-md)
- [VoltAgent/awesome-agent-skills（1000+ 跨工具 skill 精选）](https://github.com/VoltAgent/awesome-agent-skills)
- [Top Claude Code Skills 2026 – Composio](https://composio.dev/content/top-claude-skills)
- [Best Claude Code Skills – Firecrawl Blog](https://www.firecrawl.dev/blog/best-claude-code-skills)
- [SKILL.md 开放标准解读 – Agensi](https://www.agensi.io/learn/agent-skills-open-standard)
- [Codex CLI Skills 安装指南 – Agensi](https://www.agensi.io/learn/how-to-install-skills-in-codex-cli)
