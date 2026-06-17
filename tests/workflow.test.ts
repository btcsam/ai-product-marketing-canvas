import { describe, expect, it } from "vitest";
import { createProjectGraph } from "@/lib/workflow/create-project-graph";
import { topologicalSort } from "@/lib/workflow/topological-sort";
import { assertNodeCanRun } from "@/lib/workflow/run-node";
import type { ProjectBundle, ProjectRecord, WorkflowEdge, WorkflowNode } from "@/lib/workflow/types";
import { renderProjectMarkdown } from "@/lib/export/markdown";

const projectInput = {
  productName: "尼龙锁带",
  productDescription: "工业和家用都能用，主打耐拉、牢固、便宜、规格齐全。",
  targetPlatform: "抖音 / 淘宝 / 1688",
  targetAudience: "家庭收纳用户、工厂采购",
  language: "中文",
  tone: "专业、可信、适合转化"
};

function projectRecord(): ProjectRecord {
  return {
    id: "project_1",
    name: "尼龙锁带营销全案",
    ...projectInput,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

describe("workflow graph", () => {
  it("createProjectGraph 能生成默认节点和边", () => {
    const graph = createProjectGraph("project_1", projectInput);
    expect(graph.nodes.length).toBeGreaterThanOrEqual(14);
    expect(graph.edges.length).toBeGreaterThan(0);
    expect(graph.nodes.some((node) => node.type === "root_input" && node.locked)).toBe(true);
  });

  it("topologicalSort 能正确排序", () => {
    const graph = createProjectGraph("project_1", projectInput);
    const sorted = topologicalSort(graph.nodes, graph.edges);
    expect(sorted[0].type).toBe("root_input");
    expect(sorted.findIndex((node) => node.type === "product_brief")).toBeLessThan(
      sorted.findIndex((node) => node.type === "selling_points")
    );
  });

  it("topologicalSort 能检测循环依赖", () => {
    const nodeA: WorkflowNode = {
      id: "a",
      projectId: "p",
      type: "custom",
      title: "A",
      status: "idle",
      locked: false,
      position: { x: 0, y: 0 },
      createdAt: "",
      updatedAt: ""
    };
    const nodeB: WorkflowNode = { ...nodeA, id: "b", title: "B", position: { x: 1, y: 0 } };
    const edges: WorkflowEdge[] = [
      { id: "e1", projectId: "p", source: "a", target: "b", createdAt: "" },
      { id: "e2", projectId: "p", source: "b", target: "a", createdAt: "" }
    ];
    expect(() => topologicalSort([nodeA, nodeB], edges)).toThrow("循环依赖");
  });

  it("locked 节点不能被重新生成", () => {
    expect(() => assertNodeCanRun({ title: "商品输入", locked: true })).toThrow("已锁定");
  });

  it("Markdown export 能输出包含所有节点标题的内容", () => {
    const graph = createProjectGraph("project_1", projectInput);
    const nodes = graph.nodes.map((node) => ({
      ...node,
      status: "success" as const,
      output: node.output || { summary: `${node.title} 示例输出` }
    }));
    const bundle: ProjectBundle = {
      project: projectRecord(),
      nodes,
      edges: graph.edges,
      runs: [],
      assets: []
    };
    const markdown = renderProjectMarkdown(bundle);
    for (const node of nodes.filter((item) => item.type !== "root_input")) {
      expect(markdown).toContain(node.title);
    }
  });
});
