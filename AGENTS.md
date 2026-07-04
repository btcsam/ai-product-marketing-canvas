# AGENTS.md — AI 商品营销画布

本文件是给 AI 编码代理（OpenAI Codex CLI、Claude Code 等）的项目说明。Codex 原生读取此文件；Claude Code 也会将其作为上下文。

## 项目是什么

以商品为根节点的 AI 营销工作流画布。用户输入商品描述后，系统创建项目、生成默认 15 个节点的依赖图，按拓扑顺序运行各节点，产出商品知识卡、卖点矩阵、用户画像、文案库、图片提示词、短视频脚本、详情页、PPT 大纲、广告素材、FAQ 和推广全案。

## 技术栈与目录

- Next.js 15 App Router + React 19 + TypeScript，Tailwind CSS
- `@xyflow/react` 画布，Zustand 状态（`lib/store/canvas-store.ts`）
- Prisma + SQLite（`prisma/`，`lib/db/`）
- 核心业务逻辑都在 `lib/` 下：
  - `lib/workflow/` — 节点类型、默认工作流、拓扑排序、运行逻辑
  - `lib/ai/` — Prompt 模板（`schemas.ts`）、Mock Provider、OpenAI 兼容 Provider
  - `lib/export/` — Markdown / JSON 导出
- API 路由在 `app/api/`，测试在 `tests/`（Vitest）

## 常用命令

```bash
npm run dev        # 先 prisma db push 再启动 next dev
npm run typecheck  # tsc --noEmit，改完代码必须跑
npm run test       # vitest run，改完代码必须跑
npm run build      # prisma generate && next build
```

## 硬性约束

1. 所有面向用户的文案、节点标题、Prompt 模板均使用**中文**。
2. AI 输出必须是结构化 JSON，schema 定义在 `lib/ai/schemas.ts` 的 `outputSchema`；改 schema 时同步更新 `lib/ai/mock-provider.ts` 的 Mock 数据，保证不配 API Key 也能完整演示。
3. `OPENAI_API_KEY` 只在服务端读取，任何改动不得把密钥暴露到客户端代码。
4. Prompt 模板中的合规规则（`schemas.ts` 里的 `safetyRules`）不得删除：不编造认证/销量/背书，避免绝对化用词。
5. 新增节点类型必须同时更新：`lib/workflow/types.ts` 的 `NodeType`、`default-product-marketing-workflow.ts` 的 LABELS/DESCRIPTIONS/DEFAULT_WORKFLOW、`lib/ai/schemas.ts`、`lib/ai/mock-provider.ts`，并补测试。详见 skill `add-canvas-node`。
6. 提交前 `npm run typecheck && npm run test` 必须通过。

## Skills

可复用工作流放在 `.codex/skills/`（SKILL.md 开放标准，Codex / Claude Code 通用）。在 Mac 上运行 `bash scripts/sync-skills.sh` 可同步到 `~/.codex/skills` 和 `.claude/skills`。
