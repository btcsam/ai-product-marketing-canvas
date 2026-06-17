"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  type Edge,
  type Node,
  type NodeTypes,
  type OnNodeDrag
} from "@xyflow/react";
import type { WorkflowEdge, WorkflowNode as WorkflowNodeModel } from "@/lib/workflow/types";
import { WorkflowNode } from "./workflow-node";

const nodeTypes: NodeTypes = {
  workflowNode: WorkflowNode
};

export function WorkflowCanvas({
  nodes,
  edges,
  selectedNodeId,
  onSelectNode,
  onRunNode,
  onMoveNode
}: {
  nodes: WorkflowNodeModel[];
  edges: WorkflowEdge[];
  selectedNodeId: string | null;
  onSelectNode: (nodeId: string | null) => void;
  onRunNode: (nodeId: string) => void;
  onMoveNode: (nodeId: string, position: { x: number; y: number }) => void;
}) {
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    setIsCompact(window.innerWidth < 768);
  }, []);

  function getDisplayPosition(node: WorkflowNodeModel) {
    if (!isCompact) return node.position;
    return {
      x: Math.round(node.position.x * 0.65 - 30),
      y: Math.round((node.position.y - 4) * 0.55 + 30)
    };
  }

  const flowNodes: Node[] = useMemo(
    () =>
      nodes.map((node) => ({
        id: node.id,
        type: "workflowNode",
        position: getDisplayPosition(node),
        data: {
          node,
          compact: isCompact,
          selected: node.id === selectedNodeId,
          onRun: onRunNode,
          onSelect: onSelectNode
        },
        draggable: true
      })),
    [nodes, onRunNode, onSelectNode, selectedNodeId]
  );

  const flowEdges: Edge[] = useMemo(
    () =>
      edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        label: edge.label || undefined,
        type: "smoothstep",
        animated: nodes.find((node) => node.id === edge.target)?.status === "running",
        style: { stroke: "#94a3b8", strokeWidth: 1.5 }
      })),
    [edges, nodes]
  );

  const handleNodeDragStop: OnNodeDrag = (_event, node) => {
    onMoveNode(node.id, node.position);
  };

  return (
    <ReactFlow
      key={isCompact ? "compact" : "wide"}
      nodes={flowNodes}
      edges={flowEdges}
      nodeTypes={nodeTypes}
      onNodeClick={(_event, node) => onSelectNode(node.id)}
      onPaneClick={() => onSelectNode(null)}
      onNodeDragStop={handleNodeDragStop}
      minZoom={0.16}
      maxZoom={1.5}
      defaultEdgeOptions={{ type: "smoothstep" }}
    >
      <Background color="#d6dde7" gap={18} />
      <MiniMap zoomable pannable nodeColor="#dbeafe" maskColor="rgba(245, 246, 248, 0.72)" />
      <Controls position="bottom-left" />
    </ReactFlow>
  );
}
