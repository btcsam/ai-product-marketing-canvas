import { randomUUID } from "crypto";
import { DEFAULT_WORKFLOW } from "./default-product-marketing-workflow";
import { getNodePosition } from "./layout";
import type { ProductProjectInput, WorkflowEdge, WorkflowNode } from "./types";

export function createProjectGraph(projectId: string, input: ProductProjectInput) {
  const createdAt = new Date().toISOString();
  const idByType = new Map<string, string>();

  const nodes: WorkflowNode[] = DEFAULT_WORKFLOW.map((definition) => {
    const id = randomUUID();
    idByType.set(definition.type, id);
    const isRoot = definition.type === "root_input";
    const rootOutput = {
      summary: `${input.productName}：${input.productDescription}`,
      product_name: input.productName,
      product_description: input.productDescription,
      target_platform: input.targetPlatform || "未指定",
      target_audience: input.targetAudience || "未指定",
      language: input.language || "中文",
      tone: input.tone || "专业、可信、适合转化"
    };

    return {
      id,
      projectId,
      type: definition.type,
      title: definition.title,
      description: definition.description,
      status: isRoot ? "success" : "idle",
      locked: isRoot,
      position: getNodePosition(definition),
      inputSnapshot: input,
      prompt: null,
      output: isRoot ? rootOutput : null,
      error: null,
      createdAt,
      updatedAt: createdAt
    };
  });

  const edges: WorkflowEdge[] = DEFAULT_WORKFLOW.flatMap((definition) => {
    const target = idByType.get(definition.type);
    if (!target) return [];
    return definition.dependencies.flatMap((dependency) => {
      const source = idByType.get(dependency);
      if (!source) return [];
      return [
        {
          id: randomUUID(),
          projectId,
          source,
          target,
          label: "依赖上下文",
          createdAt
        }
      ];
    });
  });

  return { nodes, edges };
}
