import { getProjectBundle } from "@/lib/db/project-bundle";
import { runNode } from "./run-node";
import { topologicalSort } from "./topological-sort";

export async function runProject(projectId: string) {
  const bundle = await getProjectBundle(projectId);
  if (!bundle) {
    throw new Error("项目不存在。");
  }

  const sortedNodes = topologicalSort(bundle.nodes, bundle.edges);
  const results: Array<{ nodeId: string; status: string; error?: string }> = [];

  for (const node of sortedNodes) {
    if (node.type === "root_input" || node.locked) {
      results.push({ nodeId: node.id, status: node.locked ? "skipped_locked" : "skipped_root" });
      continue;
    }

    try {
      const updatedNode = await runNode(node.id);
      results.push({ nodeId: node.id, status: updatedNode.status });
    } catch (error) {
      results.push({
        nodeId: node.id,
        status: "error",
        error: error instanceof Error ? error.message : "运行失败"
      });
    }
  }

  return results;
}
