# AI 商品营销画布 MVP

这是一个以商品为根节点的 AI 营销工作流画布。用户输入商品或业务描述后，系统会创建项目、生成默认节点图，并支持按依赖顺序运行各节点，产出商品知识卡、卖点矩阵、用户画像、文案库、图片提示词、短视频脚本、详情页文案、PPT 大纲、广告素材、FAQ 和推广全案。

## 技术栈

- Next.js App Router + TypeScript + React
- Tailwind CSS
- @xyflow/react 画布
- Zustand 前端状态
- Prisma + SQLite 本地数据
- Zod 校验
- OpenAI Node SDK 可选真实 AI
- Vitest 单元测试

## 安装与运行

```bash
npm install
npm run dev
```

默认开发地址：

```bash
http://localhost:3000
```

`npm run dev` 会先执行 `prisma db push`，自动创建本地 SQLite 表。

## 环境变量

项目默认提供 `.env`：

```bash
DATABASE_URL="file:./dev.db"
OPENAI_API_KEY=""
OPENAI_BASE_URL="https://apihub.agnes-ai.com"
OPENAI_MODEL="gpt-4o-mini"
AI_PROVIDER_NAME="agnes"
```

不配置 `OPENAI_API_KEY` 时会使用 Mock Provider，仍可完整演示所有节点。配置 `OPENAI_API_KEY` 后，节点运行会走 OpenAI-compatible Provider，API Key 只在服务端读取，不会暴露给客户端。

Agnes 文本接口可使用：

```bash
OPENAI_BASE_URL="https://apihub.agnes-ai.com"
OPENAI_MODEL="gpt-5.5-mini"
AI_PROVIDER_NAME="agnes"
```

## 常用命令

```bash
npm run dev
npm run build
npm run typecheck
npm run test
npm run db:push
```

## MVP 已完成能力

- 首页商品输入和示例商品
- 创建项目并生成默认 15 个节点的工作流画布
- 自动布局节点和连线
- React Flow 拖拽、缩放、小地图、节点选择
- 右侧 Inspector 查看节点详情、上游依赖、Prompt、输出、运行历史
- 单节点重新生成
- 一键按拓扑顺序运行全案
- 锁定节点，锁定后跳过或拒绝覆盖
- 手动编辑节点输出
- 从任意节点生成子节点
- Mock AI 覆盖全部核心节点
- 可选 OpenAI Provider
- 资产和运行记录保存
- Markdown / JSON 导出
- 基础单元测试

## 暂未实现但已预留

- 图片 Provider 真实出图和资产文件保存
- PPTX 高级排版导出
- 账号、权限、团队协作
- 实时协同编辑
- 广告账户投放
- 多 Agent 复杂编排
- 素材版权检测

## 数据说明

核心表：

- `Project`
- `CanvasNode`
- `CanvasEdge`
- `NodeRun`
- `Asset`
- `PromptTemplate`

Prompt 模板当前放在 `lib/ai/schemas.ts`，后续可以迁移到 `PromptTemplate` 表并做可视化管理。
