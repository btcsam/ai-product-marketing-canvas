import type { NodeType, WorkflowNodeDefinition } from "./types";

export const NODE_TYPE_LABELS: Record<NodeType, string> = {
  root_input: "商品输入",
  product_brief: "商品知识卡",
  selling_points: "卖点矩阵",
  audience_personas: "用户画像",
  use_cases: "使用场景",
  copy_library: "爆款文案库",
  image_prompt_pack: "商品图提示词",
  poster_prompt_pack: "海报提示词",
  short_video_script: "短视频脚本",
  avatar_script: "数字人口播稿",
  detail_page: "商品详情页文案",
  ppt_outline: "PPT 大纲",
  ad_materials: "广告投放素材",
  faq_sales: "客服 FAQ / 成交话术",
  growth_report: "商品推广全案报告",
  custom: "自定义节点"
};

export const NODE_TYPE_DESCRIPTIONS: Record<NodeType, string> = {
  root_input: "用户提交的商品、业务和投放背景，是画布根节点。",
  product_brief: "整理商品档案、品类、核心特征、缺失信息和合理假设。",
  selling_points: "把商品能力转译为多维卖点、证明理由和渠道角度。",
  audience_personas: "识别 B 端与 C 端人群、痛点、触发点和异议。",
  use_cases: "沉淀可用于内容、图片和销售话术的真实使用场景。",
  copy_library: "生成短钩子、商品标题、广告文案、私域话术和 CTA。",
  image_prompt_pack: "生成商品主图、细节图、场景图、对比图等图片提示词。",
  poster_prompt_pack: "生成电商、社媒、招商、工厂源头等海报提示词。",
  short_video_script: "生成多种时长和角度的短视频脚本与分镜。",
  avatar_script: "生成数字人口播稿、字幕切片和动作建议。",
  detail_page: "生成商品详情页模块、FAQ、参数表建议和合规提示。",
  ppt_outline: "生成销售提案或招商介绍的 10-12 页 PPT 大纲。",
  ad_materials: "生成多平台广告组、人群角度、素材提示词和 A/B 测试。",
  faq_sales: "生成售前售后 FAQ、异议处理、议价和跟进话术。",
  growth_report: "整合所有节点，形成 30/90 天推广策略和资产清单。",
  custom: "用户从任意节点继续扩展的自定义营销资产。"
};

export const DEFAULT_WORKFLOW: WorkflowNodeDefinition[] = [
  {
    type: "root_input",
    title: "商品输入",
    description: NODE_TYPE_DESCRIPTIONS.root_input,
    dependencies: [],
    column: 0,
    row: 0
  },
  {
    type: "product_brief",
    title: "商品知识卡",
    description: NODE_TYPE_DESCRIPTIONS.product_brief,
    dependencies: ["root_input"],
    column: 1,
    row: 0
  },
  {
    type: "selling_points",
    title: "卖点矩阵",
    description: NODE_TYPE_DESCRIPTIONS.selling_points,
    dependencies: ["product_brief"],
    column: 2,
    row: -1
  },
  {
    type: "audience_personas",
    title: "用户画像",
    description: NODE_TYPE_DESCRIPTIONS.audience_personas,
    dependencies: ["selling_points"],
    column: 2,
    row: 0
  },
  {
    type: "use_cases",
    title: "使用场景",
    description: NODE_TYPE_DESCRIPTIONS.use_cases,
    dependencies: ["audience_personas"],
    column: 2,
    row: 1
  },
  {
    type: "copy_library",
    title: "爆款文案库",
    description: NODE_TYPE_DESCRIPTIONS.copy_library,
    dependencies: ["product_brief", "selling_points", "audience_personas", "use_cases"],
    column: 3,
    row: -2
  },
  {
    type: "image_prompt_pack",
    title: "商品图提示词",
    description: NODE_TYPE_DESCRIPTIONS.image_prompt_pack,
    dependencies: ["product_brief", "selling_points", "use_cases"],
    column: 3,
    row: -1
  },
  {
    type: "poster_prompt_pack",
    title: "海报提示词",
    description: NODE_TYPE_DESCRIPTIONS.poster_prompt_pack,
    dependencies: ["product_brief", "selling_points", "copy_library", "image_prompt_pack"],
    column: 3,
    row: 0
  },
  {
    type: "short_video_script",
    title: "短视频脚本",
    description: NODE_TYPE_DESCRIPTIONS.short_video_script,
    dependencies: ["product_brief", "selling_points", "audience_personas", "use_cases", "copy_library"],
    column: 4,
    row: -2
  },
  {
    type: "avatar_script",
    title: "数字人口播稿",
    description: NODE_TYPE_DESCRIPTIONS.avatar_script,
    dependencies: ["product_brief", "selling_points", "audience_personas", "short_video_script"],
    column: 4,
    row: -1
  },
  {
    type: "detail_page",
    title: "商品详情页文案",
    description: NODE_TYPE_DESCRIPTIONS.detail_page,
    dependencies: ["product_brief", "selling_points", "audience_personas", "use_cases", "image_prompt_pack"],
    column: 4,
    row: 0
  },
  {
    type: "ppt_outline",
    title: "PPT 大纲",
    description: NODE_TYPE_DESCRIPTIONS.ppt_outline,
    dependencies: ["product_brief", "selling_points", "audience_personas", "use_cases", "detail_page"],
    column: 5,
    row: -2
  },
  {
    type: "ad_materials",
    title: "广告投放素材",
    description: NODE_TYPE_DESCRIPTIONS.ad_materials,
    dependencies: ["product_brief", "selling_points", "audience_personas", "copy_library", "image_prompt_pack"],
    column: 5,
    row: -1
  },
  {
    type: "faq_sales",
    title: "客服 FAQ / 成交话术",
    description: NODE_TYPE_DESCRIPTIONS.faq_sales,
    dependencies: ["product_brief", "selling_points", "audience_personas", "detail_page"],
    column: 5,
    row: 0
  },
  {
    type: "growth_report",
    title: "商品推广全案报告",
    description: NODE_TYPE_DESCRIPTIONS.growth_report,
    dependencies: [
      "product_brief",
      "selling_points",
      "audience_personas",
      "use_cases",
      "copy_library",
      "image_prompt_pack",
      "poster_prompt_pack",
      "short_video_script",
      "avatar_script",
      "detail_page",
      "ppt_outline",
      "ad_materials",
      "faq_sales"
    ],
    column: 5,
    row: 1
  }
];

export const CHILD_NODE_TYPES: NodeType[] = [
  "copy_library",
  "image_prompt_pack",
  "poster_prompt_pack",
  "short_video_script",
  "avatar_script",
  "detail_page",
  "ppt_outline",
  "ad_materials",
  "faq_sales",
  "growth_report",
  "custom"
];
