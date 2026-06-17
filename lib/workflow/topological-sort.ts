import type { WorkflowEdge, WorkflowNode } from "./types";

export function topologicalSort(nodes: WorkflowNode[], edges: WorkflowEdge[]) {
  const nodeById = new Map(nodes.map((node) => [node.id, node]));
  const incoming = new Map(nodes.map((node) => [node.id, 0]));
  const outgoing = new Map(nodes.map((node) => [node.id, [] as string[]]));

  for (const edge of edges) {
    if (!nodeById.has(edge.source) || !nodeById.has(edge.target)) continue;
    incoming.set(edge.target, (incoming.get(edge.target) || 0) + 1);
    outgoing.get(edge.source)?.push(edge.target);
  }

  const queue = nodes
    .filter((node) => (incoming.get(node.id) || 0) === 0)
    .sort((a, b) => a.position.x - b.position.x || a.position.y - b.position.y);
  const sorted: WorkflowNode[] = [];

  while (queue.length > 0) {
    const node = queue.shift();
    if (!node) continue;
    sorted.push(node);

    for (const targetId of outgoing.get(node.id) || []) {
      incoming.set(targetId, (incoming.get(targetId) || 0) - 1);
      if ((incoming.get(targetId) || 0) === 0) {
        const target = nodeById.get(targetId);
        if (target) {
          queue.push(target);
          queue.sort((a, b) => a.position.x - b.position.x || a.position.y - b.position.y);
        }
      }
    }
  }

  if (sorted.length !== nodes.length) {
    throw new Error("工作流存在循环依赖，无法按顺序运行。");
  }

  return sorted;
}
