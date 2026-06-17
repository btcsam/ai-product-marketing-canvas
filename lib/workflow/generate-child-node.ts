import { randomUUID } from "crypto";
import { prisma } from "@/lib/db/prisma";
import { toWorkflowNode } from "@/lib/db/mappers";
import { NODE_TYPE_DESCRIPTIONS, NODE_TYPE_LABELS } from "./default-product-marketing-workflow";
import { getChildNodePosition } from "./layout";
import { runNode } from "./run-node";
import type { NodeType } from "./types";

export async function generateChildNode(parentNodeId: string, childType: NodeType, title?: string, runImmediately = false) {
  const parent = await prisma.canvasNode.findUnique({
    where: { id: parentNodeId }
  });

  if (!parent) {
    throw new Error("父节点不存在。");
  }

  const siblingCount = await prisma.canvasEdge.count({
    where: {
      projectId: parent.projectId,
      sourceNodeId: parentNodeId
    }
  });

  const position = getChildNodePosition(
    {
      x: parent.positionX,
      y: parent.positionY
    },
    siblingCount
  );

  const now = new Date();
  const node = await prisma.canvasNode.create({
    data: {
      projectId: parent.projectId,
      type: childType,
      title: title || NODE_TYPE_LABELS[childType],
      description: NODE_TYPE_DESCRIPTIONS[childType],
      status: "idle",
      locked: false,
      positionX: position.x,
      positionY: position.y,
      inputSnapshot: parent.output
    }
  });

  await prisma.canvasEdge.create({
    data: {
      id: randomUUID(),
      projectId: parent.projectId,
      sourceNodeId: parentNodeId,
      targetNodeId: node.id,
      label: "生成子节点",
      createdAt: now
    }
  });

  if (runImmediately) {
    return runNode(node.id);
  }

  return toWorkflowNode(node);
}
