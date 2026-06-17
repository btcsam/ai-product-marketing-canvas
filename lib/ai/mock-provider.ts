import { toPrettyJson } from "@/lib/utils";
import type { NodeType } from "@/lib/workflow/types";
import type { AIProvider, NodeGenerationInput, NodeGenerationResult } from "./types";

function refs(input: NodeGenerationInput) {
  return input.upstreamNodes.map((node) => `${node.title}(${node.type})`);
}

function product(input: NodeGenerationInput) {
  return input.project.productName || "示例商品";
}

function description(input: NodeGenerationInput) {
  return input.project.productDescription || "用户暂未填写详细描述";
}

function nylonFeatureSet(input: NodeGenerationInput) {
  const name = product(input);
  const isNylon = `${name} ${description(input)}`.includes("尼龙") || `${name} ${description(input)}`.includes("锁带");
  if (!isNylon) {
    return {
      category: "商品营销 / 多场景商品",
      oneLiner: `围绕「${name}」打造可复用的内容、视觉和销售转化资产。`,
      features: ["核心卖点清晰", "适配多渠道内容", "可拆分为图文、视频和销售话术", "适合快速测试不同人群"],
      useCases: ["电商主图", "短视频带货", "社媒种草", "销售提案", "客服答疑"],
      personas: ["电商运营", "内容团队", "渠道销售", "采购决策人"]
    };
  }

  return {
    category: "五金耗材 / 工业耗材 / 家居收纳",
    oneLiner: "一款适合电线整理、包装固定、仓库分类和家居收纳的一拉即锁式尼龙扎带。",
    features: ["一拉即锁", "牢固不易松脱", "规格丰富", "成本低", "工业和家用多场景适用"],
    useCases: ["电线理线", "工具固定", "包装捆扎", "仓库分类", "园艺固定", "家庭收纳"],
    personas: ["电工", "装修工人", "工厂采购", "仓库管理员", "家庭收纳用户", "五金店老板", "外贸采购商"]
  };
}

function outputFor(type: NodeType, input: NodeGenerationInput) {
  const name = product(input);
  const profile = nylonFeatureSet(input);
  const upstream_references = refs(input);

  const baseImagePrompt = `${name}, clean commercial product photography, realistic details, clear material texture, no fake certificates, no exaggerated claims`;

  switch (type) {
    case "root_input":
      return {
        summary: `${name}：${description(input)}`,
        product_name: name,
        product_description: description(input),
        target_platform: input.project.targetPlatform || "未指定",
        target_audience: input.project.targetAudience || "未指定"
      };
    case "product_brief":
      return {
        summary: `${name}定位为${profile.category}，主打耐用、易用、低成本和多场景消耗。`,
        product_name: name,
        category: profile.category,
        one_liner: profile.oneLiner,
        core_features: profile.features,
        possible_specs: ["长度、宽度、颜色、包装数量需根据实际规格确认", "可区分家用小包装与工厂批量装", "如涉及阻燃、耐温等参数需以厂家检测数据为准"],
        main_use_cases: profile.useCases,
        target_platform_assumptions: [input.project.targetPlatform || "抖音 / 淘宝 / 小红书 / B2B 外贸均可测试"],
        selling_context: "适合用“乱到整齐”“一拉固定”“小东西解决大麻烦”的前后对比来表达价值。",
        missing_information: ["实际材质等级", "具体尺寸表", "包装规格", "是否有检测报告或认证"],
        assumptions: ["以下内容为营销角度建议，不代表检测结论。"],
        upstream_references
      };
    case "selling_points":
      return {
        summary: `${name}卖点可围绕简单、牢固、省时、便宜、规格齐全和批量采购展开。`,
        matrix: [
          { type: "功能卖点", point: "一穿一拉即可锁紧", proof_or_reason: "降低整理和固定动作复杂度", best_channels: ["短视频", "详情页"], copy_angle: "手边一根，乱线立刻归位" },
          { type: "场景卖点", point: "电线、工具、包装、园艺都能用", proof_or_reason: "典型高频固定场景多", best_channels: ["小红书", "淘宝"], copy_angle: "一包覆盖家里和工位的整理需求" },
          { type: "效率卖点", point: "比绳子更快，比胶带更整洁", proof_or_reason: "固定动作更短，清理残胶负担更低", best_channels: ["抖音", "视频号"], copy_angle: "整理这件事，快一点就更愿意做" },
          { type: "价格卖点", point: "低成本高消耗，适合多备", proof_or_reason: "小件耗材复购属性明显", best_channels: ["拼多多", "批发页"], copy_angle: "家用、仓库、工厂建议分场景备货" },
          { type: "专业卖点", point: "规格齐全便于匹配不同固定需求", proof_or_reason: "不同长度宽度对应不同捆扎强度，需按实际参数确认", best_channels: ["B2B", "详情页"], copy_angle: "从小线束到大包装都有对应规格" },
          { type: "对比卖点", point: "比普通绳结更统一整洁", proof_or_reason: "视觉上更规整，便于仓储和展示", best_channels: ["主图", "海报"], copy_angle: "同样是固定，整齐感差很多" },
          { type: "情绪卖点", point: "把凌乱变可控", proof_or_reason: "收纳和整理带来即时反馈", best_channels: ["小红书", "私域"], copy_angle: "看见桌面变清爽的那一刻" },
          { type: "B 端采购卖点", point: "耗材属性强，适合批量采购和规格化补货", proof_or_reason: "仓库、工厂、门店常见消耗品", best_channels: ["1688", "外贸询盘"], copy_angle: "常用规格稳定备货，减少临时采购" },
          { type: "C 端使用卖点", point: "家庭理线、收纳、临时固定都顺手", proof_or_reason: "用户教育成本低", best_channels: ["淘宝", "抖音"], copy_angle: "不是工具箱才需要，抽屉里也该有一包" }
        ],
        top_5_selling_points: ["一拉即锁", "多场景适用", "规格齐全", "低成本高消耗", "比绳子胶带更整洁"],
        risk_notes: ["耐拉、耐温、阻燃等性能必须以实际参数和检测资料为准。"],
        upstream_references
      };
    case "audience_personas":
      return {
        summary: `${name}同时覆盖 B 端采购、工人技师、仓储管理和家庭收纳用户。`,
        personas: profile.personas.map((role, index) => ({
          name: role,
          role,
          pain_points: index < 3 ? ["需要快速固定", "规格不匹配会返工", "耗材断货影响效率"] : ["家里线材杂乱", "希望低成本改善收纳", "不想买复杂工具"],
          buying_triggers: ["看到前后对比效果", "需要批量补货", "遇到整理或固定问题"],
          objections: ["是否够牢", "规格怎么选", "买多了是否用得上"],
          decision_factors: ["规格", "价格", "包装数量", "材质参数", "发货稳定性"],
          preferred_channels: index < 3 ? ["1688", "B2B 外贸", "视频号"] : ["淘宝", "抖音", "小红书"],
          recommended_message: index < 3 ? "按常用规格备货，减少临时采购和现场返工。" : "电线、桌面、柜子和工具都能顺手整理。"
        })),
        b2b_segments: ["工厂采购", "仓储物流", "五金店批发", "外贸采购商"],
        b2c_segments: ["家庭收纳", "桌面理线", "园艺固定", "装修辅助"],
        upstream_references
      };
    case "use_cases":
      return {
        summary: `${name}最适合用“凌乱前后对比”和“多场景连续切换”展示价值。`,
        scenarios: [
          { scene: "桌下电线整理", user: "家庭收纳用户", problem: "插排和线材缠在一起", solution: "用几根锁带按线束分组固定", visual_direction: "桌下凌乱线材到整齐线束的前后对比", copy_angle: "一穿一拉，桌下清爽很多" },
          { scene: "工厂线束固定", user: "电工 / 工厂采购", problem: "现场线束需要快速固定", solution: "按长度和宽度选择对应规格", visual_direction: "工位、线槽、工具箱的专业场景", copy_angle: "常用耗材，规格齐全更省心" },
          { scene: "包装临时捆扎", user: "仓库管理员", problem: "零散物料需要快速归类", solution: "用锁带固定并配标签管理", visual_direction: "货架、箱包、批量包装", copy_angle: "小耗材提升仓库整洁度" },
          { scene: "园艺支撑", user: "家庭园艺用户", problem: "枝条和支架需要临时固定", solution: "轻拉固定，注意不要勒伤植物", visual_direction: "阳台绿植、支架和柔和光线", copy_angle: "阳台整理也用得上" }
        ],
        upstream_references
      };
    case "copy_library":
      return {
        summary: `${name}文案应强调“解决凌乱、快速固定、多场景常备”，并避免夸大性能。`,
        short_hooks: [
          "电线乱成一团？一根锁带就能分组。",
          "桌面清爽，从整理线材开始。",
          "家用、仓库、工厂都能用的小耗材。",
          "比绳子快，比胶带整洁。",
          "工具箱里建议常备的一包小东西。",
          "一穿一拉，固定更省事。",
          "包装、理线、收纳，顺手就能用。",
          "小件耗材，关键时刻很顶用。",
          "规格选对，固定更省心。",
          "从乱到整齐，只差几根锁带。"
        ],
        product_titles: ["尼龙锁带家用电线整理扎带", "工业仓库包装固定尼龙扎带", "多规格自锁式尼龙锁带", "家用收纳理线固定锁带", "工厂批量采购尼龙扎带", "园艺包装工具固定扎带", "黑白可选尼龙锁带套装", "五金耗材自锁扎带"],
        ecommerce_titles: ["尼龙锁带自锁式扎带家用理线固定多规格", "工业仓库包装捆扎带电线整理五金耗材", "家用收纳扎带桌面电线整理工具固定常备"],
        social_posts: ["以前桌下电线像打结，现在按设备分组，一眼就清楚。", "这类小耗材不用天天想起，但一需要就很救急。", "搬家、装修、仓库整理都能用，建议按规格分开放。"],
        ad_copies: ["一穿一拉，电线、工具、包装都能快速固定。", "常用规格建议多备，家用和工厂场景都方便。", "低成本整理耗材，让凌乱线材和物料更有秩序。", "从桌面理线到仓库分类，一包扎带覆盖多个场景。", "批量采购请按实际尺寸和拉力需求选择规格。"],
        private_domain_messages: ["这款适合日常理线和包装固定，规格建议按使用场景选。", "如果是工厂或仓库使用，可以先确认常用长度和包装数量。"],
        cta_options: ["按规格咨询", "领取常用规格表", "查看多场景用法", "加入采购清单"],
        compliance_notes: ["避免使用“永久不坏”“最牢”等绝对化表达。"],
        upstream_references
      };
    case "image_prompt_pack":
      return {
        summary: `${name}图片提示词优先覆盖白底、主图、细节、使用场景、对比、参数、套装和视频首帧。`,
        prompts: [
          { name: "白底商品图", purpose: "电商主图基础款", prompt: `${baseImagePrompt}, neatly arranged cable ties on pure white background, soft studio lighting, sharp focus`, negative_prompt: "fake logo, certificate, exaggerated text, messy background", aspect_ratio: "1:1", style: "真实电商摄影", notes: ["不展示无法确认的认证"] },
          { name: "主图", purpose: "首屏吸引点击", prompt: `${baseImagePrompt}, bundle pack with several sizes, clean shadow, subtle blue accents, e-commerce hero image`, negative_prompt: "overclaim text, low resolution", aspect_ratio: "1:1", style: "真实电商摄影", notes: ["可留出中文标题区域"] },
          { name: "细节图", purpose: "展示锁扣结构和材质纹理", prompt: `${baseImagePrompt}, macro close-up of self-locking head and serrated strap texture`, negative_prompt: "broken strap, unsafe scene", aspect_ratio: "4:3", style: "微距产品摄影", notes: ["参数以实际规格为准"] },
          { name: "使用场景图", purpose: "表现桌下理线", prompt: `${baseImagePrompt}, cable management under a clean desk, before-after composition, realistic home office`, negative_prompt: "dangerous wiring, sparks", aspect_ratio: "4:3", style: "生活方式摄影", notes: ["避免危险电气画面"] },
          { name: "对比图", purpose: "表现绳子胶带与锁带差异", prompt: `${baseImagePrompt}, side-by-side comparison: messy tape bundle vs clean cable tie bundle`, negative_prompt: "brand logos, absolute ranking text", aspect_ratio: "16:9", style: "信息图摄影", notes: ["只做视觉对比，不做检测结论"] },
          { name: "参数展示图", purpose: "承载规格选择", prompt: `${baseImagePrompt}, organized size chart layout, different lengths and widths, clean typography placeholders`, negative_prompt: "fake test data", aspect_ratio: "4:3", style: "电商信息图", notes: ["具体数字需后期填真实数据"] },
          { name: "套装图", purpose: "展示多规格包装", prompt: `${baseImagePrompt}, assorted cable tie packs, transparent storage box, practical tool shelf`, negative_prompt: "fake certification badges", aspect_ratio: "1:1", style: "套装产品摄影", notes: ["可用于组合装"] },
          { name: "视频首帧图", purpose: "短视频开场", prompt: `${baseImagePrompt}, tangled cables transforming into neat cable bundles, dynamic split-screen composition`, negative_prompt: "unsafe electric scene, extreme claims", aspect_ratio: "9:16", style: "短视频封面摄影", notes: ["保留标题区"] }
        ],
        upstream_references
      };
    case "poster_prompt_pack":
      return {
        summary: `${name}海报应突出一拉固定、多场景常备和规格齐全，文字留给后期编辑。`,
        posters: [
          { title: "电商促销海报", headline: "一穿一拉，固定更省事", subheadline: "电线、包装、工具多场景可用", layout: "上方大标题，中间产品，底部场景图标", prompt: `${baseImagePrompt}, e-commerce sale poster layout, clean white and blue palette, product centered`, negative_prompt: "fake badges, excessive claims", aspect_ratio: "3:4", cta: "查看规格" },
          { title: "小红书封面", headline: "桌下电线终于清爽了", subheadline: "几根锁带就能分组整理", layout: "前后对比大图，左乱右整", prompt: `${baseImagePrompt}, xiaohongshu cover, cozy home office cable management before and after`, negative_prompt: "dangerous wiring", aspect_ratio: "3:4", cta: "收藏清单" },
          { title: "抖音短视频封面", headline: "乱线 15 秒整理", subheadline: "一拉即锁，简单直观", layout: "大手部动作特写加结果对比", prompt: `${baseImagePrompt}, vertical short video cover, hand pulling cable tie, dynamic motion`, negative_prompt: "blurred product", aspect_ratio: "9:16", cta: "看用法" },
          { title: "B 端招商海报", headline: "常用耗材，稳定备货", subheadline: "规格齐全，适合批量采购", layout: "工厂仓库背景，规格列表区域", prompt: `${baseImagePrompt}, industrial warehouse procurement poster, organized shelves, professional lighting`, negative_prompt: "fake certificates", aspect_ratio: "3:4", cta: "询价拿样" },
          { title: "工厂源头海报", headline: "锁带耗材按需选规格", subheadline: "尺寸、包装、参数建议以实际资料为准", layout: "产品阵列加参数占位", prompt: `${baseImagePrompt}, factory source poster, product array, clean parameter placeholders`, negative_prompt: "unverified claims", aspect_ratio: "4:5", cta: "获取规格表" }
        ],
        upstream_references
      };
    case "short_video_script":
      return {
        summary: `${name}短视频可围绕痛点开场、快速演示、多场景切换和规格提醒。`,
        scripts: [
          {
            name: "15 秒带货版",
            duration: "15s",
            hook: "电线乱成一团怎么办？",
            scenes: [
              { time: "0-3s", visual: "桌下电线缠绕特写", voiceover: "电线乱成一团，找一根线都费劲？", subtitle: "电线乱成一团怎么办？", camera: "快速推近" },
              { time: "4-8s", visual: "拿出一根尼龙锁带，一穿一拉", voiceover: "拿一根尼龙锁带，一穿一拉就能分组固定。", subtitle: "一穿一拉，快速固定", camera: "手部特写" },
              { time: "9-15s", visual: "桌面、电线、工具、包装连续切换", voiceover: "家用、工厂、仓库都能用，建议一次多备几包。", subtitle: "多场景常备小耗材", camera: "场景快切" }
            ],
            cta: "按规格选购",
            editing_notes: ["保留前后对比", "不要展示危险用电画面"]
          },
          {
            name: "30 秒痛点解决版",
            duration: "30s",
            hook: "别再用胶带硬缠线了。",
            scenes: [
              { time: "0-5s", visual: "胶带残胶和凌乱线材", voiceover: "胶带容易留胶，绳子打结又慢。", subtitle: "固定也可以更整洁", camera: "俯拍" },
              { time: "6-15s", visual: "不同规格锁带对应不同线束", voiceover: "按线束大小选规格，一拉就锁紧。", subtitle: "规格按实际需求选择", camera: "横移展示" },
              { time: "16-25s", visual: "仓库、工位、家庭三场景", voiceover: "包装固定、工具收纳、桌下理线都能用。", subtitle: "家用工厂都适合", camera: "三连切" },
              { time: "26-30s", visual: "产品套装主图", voiceover: "常用耗材，建议多场景备一包。", subtitle: "常备更省心", camera: "定格主图" }
            ],
            cta: "查看常用规格",
            editing_notes: ["文案避免绝对化"]
          },
          {
            name: "60 秒测评版",
            duration: "60s",
            hook: "一包锁带到底能解决哪些小麻烦？",
            scenes: [
              { time: "0-10s", visual: "列出 4 个真实使用问题", voiceover: "理线、打包、工具固定、园艺支撑，都可能用到它。", subtitle: "四个高频场景", camera: "多格画面" },
              { time: "11-35s", visual: "逐个场景实拍演示", voiceover: "重点看规格是否匹配，固定后是否方便整理。", subtitle: "规格匹配更重要", camera: "稳定中景" },
              { time: "36-50s", visual: "不同尺寸和包装展示", voiceover: "长度、宽度、数量建议按实际用途选。", subtitle: "参数以实际规格为准", camera: "平铺俯拍" },
              { time: "51-60s", visual: "整齐结果合集", voiceover: "小耗材不贵，但用对了很省事。", subtitle: "小耗材，大便利", camera: "蒙太奇" }
            ],
            cta: "咨询规格",
            editing_notes: ["测评不虚构拉力数据"]
          },
          {
            name: "痛点解决版",
            duration: "25s",
            hook: "仓库物料一乱，找货时间就上去了。",
            scenes: [{ time: "0-25s", visual: "仓库分类固定流程", voiceover: "用锁带分组固定，再配标签管理，整理和复盘都更清楚。", subtitle: "固定 + 标签，更好管理", camera: "流程跟拍" }],
            cta: "获取批量采购报价",
            editing_notes: ["适合 B 端投放"]
          },
          {
            name: "工厂源头版",
            duration: "20s",
            hook: "常用耗材，采购更看重稳定和规格。",
            scenes: [{ time: "0-20s", visual: "多规格产品和包装出货", voiceover: "尼龙锁带按常用场景选规格，建议以实际参数表为准。", subtitle: "常用规格，按需采购", camera: "产品陈列" }],
            cta: "领取规格表",
            editing_notes: ["不虚构工厂资质"]
          },
          {
            name: "UGC 种草版",
            duration: "18s",
            hook: "我家抽屉里一定会放一包这个。",
            scenes: [{ time: "0-18s", visual: "家庭用户整理抽屉和数据线", voiceover: "平时不起眼，但收纳、理线、临时固定都能用。", subtitle: "家里常备不吃亏", camera: "生活化手持" }],
            cta: "加入收纳清单",
            editing_notes: ["口吻自然"]
          }
        ],
        upstream_references
      };
    case "avatar_script":
      return {
        summary: `${name}数字人口播适合用专业讲解和场景推荐组合，强调规格需按实际需求确认。`,
        scripts: ["专业讲解型", "老板推荐版", "工厂源头版", "居家实用版", "B 端采购版", "直播带货版"].map((style) => ({
          style,
          persona: style.includes("居家") ? "生活收纳博主" : style.includes("B 端") ? "采购顾问" : "女主播",
          script: `这款${name}适合电线整理、包装固定、仓库分类和家居收纳。一穿一拉即可固定，常用规格建议按实际使用场景选择。如果是批量采购，请先确认长度、宽度、包装数量和参数资料。`,
          caption_chunks: ["一穿一拉", "多场景固定", "规格按需选择", "参数以实际资料为准"],
          gesture_suggestions: ["展示产品", "指向场景图", "做拉紧动作", "指向规格表"],
          tone: input.tone,
          speed: "normal"
        })),
        upstream_references
      };
    case "detail_page":
      return {
        summary: `${name}详情页建议按“核心卖点-场景-规格-步骤-采购理由-FAQ”组织。`,
        modules: [
          { module_name: "首屏核心卖点", headline: "一穿一拉，固定更省事", body: "适合电线整理、包装捆扎、工具固定和仓库分类等常见场景。", visual_suggestion: "产品主图 + 多场景小图标", conversion_goal: "快速说明用途" },
          { module_name: "多场景使用", headline: "家用、工厂、仓库都能用", body: "从桌下理线到物料分类，锁带属于高频小耗材。", visual_suggestion: "四宫格场景图", conversion_goal: "扩大需求感" },
          { module_name: "材质 / 工艺 / 规格", headline: "规格按实际需求选择", body: "长度、宽度、颜色、包装数量和性能参数建议以厂家资料为准。", visual_suggestion: "规格表占位", conversion_goal: "降低选购疑虑" },
          { module_name: "使用步骤", headline: "穿入、拉紧、固定", body: "将尾部穿过锁扣，按需要拉紧即可。", visual_suggestion: "三步操作图", conversion_goal: "降低使用门槛" },
          { module_name: "对比模块", headline: "固定更整洁", body: "相较绳结和胶带，锁带在理线和临时固定场景更整齐。", visual_suggestion: "前后对比图", conversion_goal: "强化视觉价值" },
          { module_name: "采购理由", headline: "常用耗材，建议按场景备货", body: "工厂、仓库、五金门店可按常用规格分层补货。", visual_suggestion: "批量包装图", conversion_goal: "推动批量咨询" },
          { module_name: "售后说明", headline: "按真实参数选购更稳妥", body: "如需特殊环境使用，请确认耐温、拉力、阻燃等真实数据。", visual_suggestion: "客服咨询入口", conversion_goal: "引导人工确认" },
          { module_name: "FAQ", headline: "常见问题集中说明", body: "围绕规格、包装、发货和场景选择回答。", visual_suggestion: "问答模块", conversion_goal: "减少客服压力" }
        ],
        faq: ["Q：怎么选规格？A：按固定物体直径、承重和使用环境选择，建议以规格表为准。", "Q：能否户外使用？A：需确认材质等级和耐候参数。", "Q：适合批量采购吗？A：适合，但建议先确认常用规格。"],
        parameter_table_suggestions: ["长度", "宽度", "颜色", "包装数量", "适用场景", "参数备注"],
        compliance_notes: ["不要承诺未验证的拉力、耐温或阻燃性能。"],
        upstream_references
      };
    case "ppt_outline":
      return {
        summary: `${name}PPT 可用于销售提案、渠道招商或采购沟通。`,
        deck_title: `${name}商品营销与渠道销售提案`,
        slides: ["封面", "产品简介", "市场痛点", "核心卖点", "应用场景", "规格参数", "目标客户", "竞争优势", "销售渠道", "合作方式", "案例 / 使用展示", "联系方式"].map((title, index) => ({
          page: index + 1,
          title,
          subtitle: index === 0 ? "小耗材，多场景固定解决方案" : "围绕真实使用场景展开说明",
          bullets: ["突出场景价值", "参数以实际资料为准", "便于销售人员直接讲解"],
          speaker_notes: `第 ${index + 1} 页重点说明${title}，避免使用未经验证的数据。`,
          visual_suggestion: index === 0 ? "产品主图与场景组合" : "对应模块的信息图或场景图"
        })),
        upstream_references
      };
    case "ad_materials":
      return {
        summary: `${name}广告素材建议按平台区分人群和创意角度，同时保留规格确认入口。`,
        ad_groups: ["抖音", "小红书", "视频号", "淘宝 / 天猫", "拼多多", "Amazon / 跨境备用", "B2B 外贸备用"].map((platform) => ({
          platform,
          audience: platform.includes("B2B") || platform.includes("Amazon") ? "采购商 / 批发商" : "家庭收纳与工具耗材用户",
          angle: platform.includes("小红书") ? "收纳前后对比" : platform.includes("B2B") ? "规格齐全与批量备货" : "一拉固定的直观演示",
          headlines: ["一穿一拉，固定更省事", "电线包装工具都能用", "常用规格按需选择"],
          primary_texts: ["这类小耗材建议按场景常备，具体规格以实际参数为准。", "从桌下理线到仓库分类，多场景都能用。"],
          image_prompt: `${baseImagePrompt}, ${platform} ad creative, clean layout`,
          video_prompt: "痛点开场 + 手部演示 + 多场景切换 + 规格咨询 CTA",
          cta: platform.includes("B2B") ? "询价拿样" : "查看规格"
        })),
        ab_test_ideas: ["前后对比图 vs 规格套装图", "家用场景 vs 工厂场景", "15 秒演示 vs 30 秒讲解"],
        keyword_ideas: ["尼龙锁带", "扎带", "电线整理", "包装固定", "五金耗材", "cable ties"],
        upstream_references
      };
    case "faq_sales":
      return {
        summary: `${name}客服话术重点解决规格选择、牢固性、批量采购、发货和使用场景疑虑。`,
        pre_sales_faq: ["怎么选规格？建议按固定物体直径和使用场景选择，可先看规格表。", "家用能用吗？可以用于理线、收纳、临时固定等常见场景。", "工厂能批量买吗？可以按常用规格沟通包装数量和交付需求。"],
        after_sales_faq: ["收到后先核对规格和数量，如有问题请保留包装反馈。", "特殊环境使用前建议确认耐温、耐候等实际参数。"],
        objection_handling: ["担心不够牢：建议选择匹配宽度和长度的规格，特殊承重请以参数为准。", "不知道买多少：家用可先小包装，多场景或批量使用建议按消耗周期备货。"],
        price_negotiation: ["如果是批量采购，可以提供目标规格、数量和包装要求，我们按需求核价。"],
        b2b_inquiry_replies: ["您好，请问需要的长度、宽度、颜色、包装数量和预计采购量是多少？我们可以按规格给您整理报价。"],
        follow_up_messages: ["昨天给您发的规格建议是否合适？如果使用场景有变化，我可以帮您重新匹配规格。"],
        upstream_references
      };
    case "growth_report":
      return {
        summary: `${name}全案策略：用商品知识卡统一认知，用卖点和画像拆内容，用图片、短视频、详情页和广告素材跑渠道测试。`,
        positioning: "低成本、多场景、易上手的固定整理耗材。",
        core_strategy: "先用前后对比和手部演示建立认知，再用规格表、批量采购话术和多平台素材推动转化。",
        target_audience: ["家庭收纳用户", "电工装修人群", "仓储和工厂采购", "五金门店", "外贸采购商"],
        content_strategy: ["短视频演示一穿一拉", "详情页强化规格选择", "小红书做整理前后对比", "B2B 物料突出批量和参数确认"],
        channel_strategy: ["抖音测试痛点演示", "淘宝天猫承接搜索转化", "小红书沉淀收纳场景", "1688/B2B 承接采购询盘"],
        "30_day_plan": ["完成主图与详情页", "发布 6 条短视频脚本", "测试 3 组广告角度", "建立规格咨询话术"],
        "90_day_plan": ["沉淀高转化场景素材", "扩展多规格组合装", "搭建 B2B 询盘 SOP", "复盘平台关键词和素材转化"],
        asset_checklist: ["商品知识卡", "卖点矩阵", "用户画像", "图片提示词", "海报提示词", "短视频脚本", "详情页文案", "广告素材", "FAQ 话术"],
        risks: ["参数不完整会影响专业可信度", "不能虚构认证和测试报告", "极限词可能带来合规风险"],
        next_actions: ["补齐真实规格表", "拍摄主图和细节图", "选择 2 个平台先跑素材测试", "把高频问答同步给客服"],
        upstream_references
      };
    case "custom":
    default:
      return {
        summary: `基于上游内容生成「${input.node.title}」的可编辑营销资产。`,
        title: input.node.title,
        sections: [
          { heading: "核心思路", content: `围绕${name}的上游节点输出继续展开，保持场景真实和参数审慎。` },
          { heading: "可执行内容", content: "建议先小范围测试，再根据平台反馈改写。具体性能与规格请以实际资料为准。" }
        ],
        upstream_references
      };
  }
}

function assetKind(type: NodeType): "text" | "prompt" | "ppt_outline" | "video_script" {
  if (type === "image_prompt_pack" || type === "poster_prompt_pack") return "prompt";
  if (type === "ppt_outline") return "ppt_outline";
  if (type === "short_video_script" || type === "avatar_script") return "video_script";
  return "text";
}

export class MockProvider implements AIProvider {
  name = "mock";
  model = "mock-product-marketing-v1";

  async generateNodeOutput(input: NodeGenerationInput): Promise<NodeGenerationResult> {
    const output = outputFor(input.nodeType, input);
    const rawText = toPrettyJson(output);

    return {
      output,
      rawText,
      model: this.model,
      provider: this.name,
      usage: { mode: "local-demo" },
      assets: [
        {
          kind: assetKind(input.nodeType),
          title: input.node.title,
          content: rawText,
          metadata: { nodeType: input.nodeType, mock: true }
        }
      ]
    };
  }
}
