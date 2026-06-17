import type { NodeType } from "@/lib/workflow/types";
import type { PromptTemplate } from "./types";

const safetyRules = [
  "输出语言默认中文，除非项目语言另有说明。",
  "只输出 JSON，不要使用 Markdown 代码块。",
  "不要编造认证、检测报告、专利、销量、客户案例、品牌背书。",
  "涉及商品性能和参数时使用保守表达，例如“建议根据实际规格确认”。",
  "避免绝对化极限词和虚假承诺。",
  "信息不足时可以合理假设，但必须在 assumptions 或 compliance_notes 中列明。",
  "每个节点必须包含 summary 字段，并说明引用了哪些上游信息。"
].join("\n");

export const promptTemplates: Record<NodeType, PromptTemplate> = {
  root_input: {
    key: "root_input",
    nodeType: "root_input",
    name: "商品输入",
    systemPrompt: safetyRules,
    userPromptTemplate: "将用户商品输入整理为根节点 JSON。",
    outputSchema: {
      summary: "string",
      product_name: "string",
      product_description: "string"
    }
  },
  product_brief: {
    key: "product_brief",
    nodeType: "product_brief",
    name: "商品知识卡",
    systemPrompt: safetyRules,
    userPromptTemplate: "把用户输入的商品信息整理成结构化商品档案，作为所有后续节点的源头。",
    outputSchema: {
      summary: "string",
      product_name: "string",
      category: "string",
      one_liner: "string",
      core_features: ["string"],
      possible_specs: ["string"],
      main_use_cases: ["string"],
      target_platform_assumptions: ["string"],
      selling_context: "string",
      missing_information: ["string"],
      assumptions: ["string"],
      upstream_references: ["string"]
    }
  },
  selling_points: {
    key: "selling_points",
    nodeType: "selling_points",
    name: "卖点矩阵",
    systemPrompt: safetyRules,
    userPromptTemplate: "基于商品知识卡生成多维卖点矩阵，覆盖功能、场景、效率、价格、专业、对比、情绪、B 端采购和 C 端使用卖点。",
    outputSchema: {
      summary: "string",
      matrix: [
        {
          type: "string",
          point: "string",
          proof_or_reason: "string",
          best_channels: ["string"],
          copy_angle: "string"
        }
      ],
      top_5_selling_points: ["string"],
      risk_notes: ["string"],
      upstream_references: ["string"]
    }
  },
  audience_personas: {
    key: "audience_personas",
    nodeType: "audience_personas",
    name: "用户画像",
    systemPrompt: safetyRules,
    userPromptTemplate: "基于商品知识卡和卖点矩阵识别 B 端与 C 端用户画像、痛点、购买触发点和异议。",
    outputSchema: {
      summary: "string",
      personas: [
        {
          name: "string",
          role: "string",
          pain_points: ["string"],
          buying_triggers: ["string"],
          objections: ["string"],
          decision_factors: ["string"],
          preferred_channels: ["string"],
          recommended_message: "string"
        }
      ],
      b2b_segments: ["string"],
      b2c_segments: ["string"],
      upstream_references: ["string"]
    }
  },
  use_cases: {
    key: "use_cases",
    nodeType: "use_cases",
    name: "使用场景",
    systemPrompt: safetyRules,
    userPromptTemplate: "生成能支撑营销内容、图片提示词和销售话术的真实使用场景。",
    outputSchema: {
      summary: "string",
      scenarios: [
        {
          scene: "string",
          user: "string",
          problem: "string",
          solution: "string",
          visual_direction: "string",
          copy_angle: "string"
        }
      ],
      upstream_references: ["string"]
    }
  },
  copy_library: {
    key: "copy_library",
    nodeType: "copy_library",
    name: "爆款文案库",
    systemPrompt: safetyRules,
    userPromptTemplate: "生成短钩子、商品标题、电商标题、社媒文案、广告文案、私域消息和 CTA，区分 B 端与 C 端。",
    outputSchema: {
      summary: "string",
      short_hooks: ["string"],
      product_titles: ["string"],
      ecommerce_titles: ["string"],
      social_posts: ["string"],
      ad_copies: ["string"],
      private_domain_messages: ["string"],
      cta_options: ["string"],
      compliance_notes: ["string"],
      upstream_references: ["string"]
    }
  },
  image_prompt_pack: {
    key: "image_prompt_pack",
    nodeType: "image_prompt_pack",
    name: "商品图提示词",
    systemPrompt: safetyRules,
    userPromptTemplate: "生成商品图、主图、细节图、场景图、对比图、参数图、套装图、视频首帧图的高质量图片提示词。",
    outputSchema: {
      summary: "string",
      prompts: [
        {
          name: "string",
          purpose: "string",
          prompt: "string",
          negative_prompt: "string",
          aspect_ratio: "string",
          style: "string",
          notes: ["string"]
        }
      ],
      upstream_references: ["string"]
    }
  },
  poster_prompt_pack: {
    key: "poster_prompt_pack",
    nodeType: "poster_prompt_pack",
    name: "海报提示词",
    systemPrompt: safetyRules,
    userPromptTemplate: "生成电商促销、小红书封面、短视频封面、B 端招商、工厂源头等海报提示词。",
    outputSchema: {
      summary: "string",
      posters: [
        {
          title: "string",
          headline: "string",
          subheadline: "string",
          layout: "string",
          prompt: "string",
          negative_prompt: "string",
          aspect_ratio: "string",
          cta: "string"
        }
      ],
      upstream_references: ["string"]
    }
  },
  short_video_script: {
    key: "short_video_script",
    nodeType: "short_video_script",
    name: "短视频脚本",
    systemPrompt: safetyRules,
    userPromptTemplate: "生成 15 秒、30 秒、60 秒测评、痛点解决、工厂源头、UGC 种草等短视频脚本。",
    outputSchema: {
      summary: "string",
      scripts: [
        {
          name: "string",
          duration: "string",
          hook: "string",
          scenes: [
            {
              time: "string",
              visual: "string",
              voiceover: "string",
              subtitle: "string",
              camera: "string"
            }
          ],
          cta: "string",
          editing_notes: ["string"]
        }
      ],
      upstream_references: ["string"]
    }
  },
  avatar_script: {
    key: "avatar_script",
    nodeType: "avatar_script",
    name: "数字人口播稿",
    systemPrompt: safetyRules,
    userPromptTemplate: "生成专业讲解、老板推荐、工厂源头、居家实用、B 端采购、直播带货等数字人口播稿。",
    outputSchema: {
      summary: "string",
      scripts: [
        {
          style: "string",
          persona: "string",
          script: "string",
          caption_chunks: ["string"],
          gesture_suggestions: ["string"],
          tone: "string",
          speed: "string"
        }
      ],
      upstream_references: ["string"]
    }
  },
  detail_page: {
    key: "detail_page",
    nodeType: "detail_page",
    name: "商品详情页文案",
    systemPrompt: safetyRules,
    userPromptTemplate: "生成详情页模块，包括首屏卖点、多场景、材质工艺规格、使用步骤、对比、采购理由、售后说明和 FAQ。",
    outputSchema: {
      summary: "string",
      modules: [
        {
          module_name: "string",
          headline: "string",
          body: "string",
          visual_suggestion: "string",
          conversion_goal: "string"
        }
      ],
      faq: ["string"],
      parameter_table_suggestions: ["string"],
      compliance_notes: ["string"],
      upstream_references: ["string"]
    }
  },
  ppt_outline: {
    key: "ppt_outline",
    nodeType: "ppt_outline",
    name: "PPT 大纲",
    systemPrompt: safetyRules,
    userPromptTemplate: "生成 10-12 页销售提案或招商 PPT 大纲，覆盖产品、痛点、卖点、场景、参数、客户、渠道和合作方式。",
    outputSchema: {
      summary: "string",
      deck_title: "string",
      slides: [
        {
          page: "number",
          title: "string",
          subtitle: "string",
          bullets: ["string"],
          speaker_notes: "string",
          visual_suggestion: "string"
        }
      ],
      upstream_references: ["string"]
    }
  },
  ad_materials: {
    key: "ad_materials",
    nodeType: "ad_materials",
    name: "广告投放素材",
    systemPrompt: safetyRules,
    userPromptTemplate: "生成抖音、小红书、视频号、淘宝天猫、拼多多、Amazon、B2B 外贸等平台广告组素材。",
    outputSchema: {
      summary: "string",
      ad_groups: [
        {
          platform: "string",
          audience: "string",
          angle: "string",
          headlines: ["string"],
          primary_texts: ["string"],
          image_prompt: "string",
          video_prompt: "string",
          cta: "string"
        }
      ],
      ab_test_ideas: ["string"],
      keyword_ideas: ["string"],
      upstream_references: ["string"]
    }
  },
  faq_sales: {
    key: "faq_sales",
    nodeType: "faq_sales",
    name: "客服 FAQ / 成交话术",
    systemPrompt: safetyRules,
    userPromptTemplate: "生成售前 FAQ、售后 FAQ、异议处理、议价、B2B 询盘回复和跟进消息。",
    outputSchema: {
      summary: "string",
      pre_sales_faq: ["string"],
      after_sales_faq: ["string"],
      objection_handling: ["string"],
      price_negotiation: ["string"],
      b2b_inquiry_replies: ["string"],
      follow_up_messages: ["string"],
      upstream_references: ["string"]
    }
  },
  growth_report: {
    key: "growth_report",
    nodeType: "growth_report",
    name: "商品推广全案报告",
    systemPrompt: safetyRules,
    userPromptTemplate: "整合所有上游节点，输出商品定位、核心策略、目标人群、内容策略、渠道策略、30/90 天计划和资产清单。",
    outputSchema: {
      summary: "string",
      positioning: "string",
      core_strategy: "string",
      target_audience: ["string"],
      content_strategy: ["string"],
      channel_strategy: ["string"],
      "30_day_plan": ["string"],
      "90_day_plan": ["string"],
      asset_checklist: ["string"],
      risks: ["string"],
      next_actions: ["string"],
      upstream_references: ["string"]
    }
  },
  custom: {
    key: "custom",
    nodeType: "custom",
    name: "自定义节点",
    systemPrompt: safetyRules,
    userPromptTemplate: "基于父节点输出继续生成一个可执行的营销资产，保持结构化和可编辑。",
    outputSchema: {
      summary: "string",
      title: "string",
      sections: [{ heading: "string", content: "string" }],
      upstream_references: ["string"]
    }
  }
};
