import { describe, expect, it } from "vitest";
import { renderPrompt } from "@/lib/ai/prompt-renderer";
import { promptTemplates } from "@/lib/ai/schemas";
import type { ProjectRecord, WorkflowNode } from "@/lib/workflow/types";

describe("prompt renderer", () => {
  it("能把 project、node、upstreamNodes 合成为 Prompt", () => {
    const project: ProjectRecord = {
      id: "p1",
      name: "尼龙锁带营销全案",
      productName: "尼龙锁带",
      productDescription: "工业和家用都能用",
      targetPlatform: "抖音",
      targetAudience: "工厂采购",
      language: "中文",
      tone: "专业",
      createdAt: "",
      updatedAt: ""
    };
    const node: WorkflowNode = {
      id: "n1",
      projectId: "p1",
      type: "selling_points",
      title: "卖点矩阵",
      description: "",
      status: "idle",
      locked: false,
      position: { x: 0, y: 0 },
      createdAt: "",
      updatedAt: ""
    };
    const upstreamNode: WorkflowNode = {
      ...node,
      id: "n0",
      type: "product_brief",
      title: "商品知识卡",
      output: { summary: "一拉即锁" }
    };

    const prompt = renderPrompt({
      nodeType: "selling_points",
      project,
      node,
      upstreamNodes: [upstreamNode],
      promptTemplate: promptTemplates.selling_points,
      language: "中文",
      tone: "专业"
    });

    expect(prompt).toContain("尼龙锁带");
    expect(prompt).toContain("卖点矩阵");
    expect(prompt).toContain("一拉即锁");
    expect(prompt).toContain("只返回合法 JSON");
  });
});
