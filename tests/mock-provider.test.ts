import { describe, expect, it } from "vitest";
import { MockProvider } from "@/lib/ai/mock-provider";
import { promptTemplates } from "@/lib/ai/schemas";
import { NODE_TYPES, type NodeType, type ProjectRecord, type WorkflowNode } from "@/lib/workflow/types";

const project: ProjectRecord = {
  id: "project_1",
  name: "尼龙锁带营销全案",
  productName: "尼龙锁带",
  productDescription: "工业和家用都能用，主打耐拉、牢固、便宜、规格齐全。",
  targetPlatform: "抖音 / 淘宝 / 1688",
  targetAudience: "家庭收纳用户、工厂采购",
  language: "中文",
  tone: "专业、可信、适合转化",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

function node(type: NodeType): WorkflowNode {
  return {
    id: type,
    projectId: project.id,
    type,
    title: promptTemplates[type].name,
    description: "",
    status: "idle",
    locked: false,
    position: { x: 0, y: 0 },
    createdAt: "",
    updatedAt: ""
  };
}

describe("MockProvider", () => {
  it("能对每种核心节点类型返回 output", async () => {
    const provider = new MockProvider();
    const coreTypes = NODE_TYPES.filter((type) => type !== "custom");
    for (const type of coreTypes) {
      const result = await provider.generateNodeOutput({
        nodeType: type,
        project,
        node: node(type),
        upstreamNodes: [node("root_input")],
        promptTemplate: promptTemplates[type],
        language: "中文",
        tone: "专业、可信、适合转化"
      });
      expect(result.provider).toBe("mock");
      expect(result.output).toHaveProperty("summary");
    }
  });
});
