---
name: add-canvas-node
description: 在 AI 商品营销画布中新增一种节点类型（如"直播话术"、"小红书笔记"）的完整步骤。当任务是新增/修改画布节点、Prompt 模板或节点输出结构时使用。
---

# 新增画布节点类型

本项目新增一个节点类型需要同步改 5 处，漏任何一处都会导致 typecheck 失败或 Mock 演示缺数据。按顺序做：

## 步骤

1. **`lib/workflow/types.ts`**：在 `NodeType` 联合类型中加入新类型名（snake_case，如 `livestream_script`）。

2. **`lib/workflow/default-product-marketing-workflow.ts`**：
   - `NODE_TYPE_LABELS` 加中文标签；
   - `NODE_TYPE_DESCRIPTIONS` 加一句话中文描述；
   - 如需出现在默认画布中，在 `DEFAULT_WORKFLOW` 数组加节点定义（`dependencies` 填上游节点类型，`column`/`row` 决定布局位置，参考相邻节点取值）。

3. **`lib/ai/schemas.ts`**：在 `promptTemplates` 中加对应 `PromptTemplate`：
   - `systemPrompt` 必须复用 `safetyRules`；
   - `userPromptTemplate` 用中文写清楚基于哪些上游信息生成什么；
   - `outputSchema` 必须包含 `summary: "string"`（硬性要求），其余字段按产出内容设计。

4. **`lib/ai/mock-provider.ts`**：为新节点补一份真实感的中文 Mock 输出，字段与 `outputSchema` 一一对应。不配 API Key 时全流程演示依赖它。

5. **测试**：在 `tests/workflow.test.ts` 或相邻测试文件补断言（至少覆盖：新类型在 LABELS/DESCRIPTIONS/promptTemplates 中都存在；若加入了 DEFAULT_WORKFLOW，拓扑排序仍无环）。

## 验证

```bash
npm run typecheck && npm run test
```

再 `npm run dev` 创建一个项目，确认新节点出现在画布、能运行出 Mock 结果、Inspector 中 Prompt 和输出显示正常。

## 注意

- 导出功能（`lib/export/markdown.ts`）对未知类型有通用兜底，一般不用改；若新节点需要特殊排版再动它。
- 不要在 `outputSchema` 里编造认证、销量类字段，合规规则见 AGENTS.md。
