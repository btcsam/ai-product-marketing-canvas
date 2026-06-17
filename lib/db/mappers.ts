import type { Asset, CanvasEdge, CanvasNode, NodeRun, Project } from "@prisma/client";
import { safeJsonParse } from "@/lib/utils";
import type { AssetRecord, NodeRunRecord, ProjectRecord, WorkflowEdge, WorkflowNode } from "@/lib/workflow/types";

export function toProjectRecord(project: Project): ProjectRecord {
  return {
    id: project.id,
    name: project.name,
    productName: project.productName,
    productDescription: project.productDescription,
    targetPlatform: project.targetPlatform || "",
    targetAudience: project.targetAudience || "",
    language: project.language,
    tone: project.tone,
    createdAt: project.createdAt.toISOString(),
    updatedAt: project.updatedAt.toISOString()
  };
}

export function toWorkflowNode(node: CanvasNode): WorkflowNode {
  return {
    id: node.id,
    projectId: node.projectId,
    type: node.type as WorkflowNode["type"],
    title: node.title,
    description: node.description,
    status: node.status as WorkflowNode["status"],
    locked: node.locked,
    position: {
      x: node.positionX,
      y: node.positionY
    },
    inputSnapshot: safeJsonParse(node.inputSnapshot, node.inputSnapshot),
    prompt: node.prompt,
    output: safeJsonParse(node.output, node.output),
    error: node.error,
    createdAt: node.createdAt.toISOString(),
    updatedAt: node.updatedAt.toISOString()
  };
}

export function toWorkflowEdge(edge: CanvasEdge): WorkflowEdge {
  return {
    id: edge.id,
    projectId: edge.projectId,
    source: edge.sourceNodeId,
    target: edge.targetNodeId,
    label: edge.label,
    createdAt: edge.createdAt.toISOString()
  };
}

export function toNodeRunRecord(run: NodeRun): NodeRunRecord {
  return {
    id: run.id,
    projectId: run.projectId,
    nodeId: run.nodeId,
    provider: run.provider,
    model: run.model,
    prompt: run.prompt,
    inputSnapshot: safeJsonParse(run.inputSnapshot, run.inputSnapshot),
    output: safeJsonParse(run.output, run.output),
    status: run.status as NodeRunRecord["status"],
    error: run.error,
    startedAt: run.startedAt.toISOString(),
    finishedAt: run.finishedAt?.toISOString() || null
  };
}

export function toAssetRecord(asset: Asset): AssetRecord {
  return {
    id: asset.id,
    projectId: asset.projectId,
    nodeId: asset.nodeId,
    kind: asset.kind as AssetRecord["kind"],
    title: asset.title,
    content: asset.content,
    url: asset.url,
    metadata: safeJsonParse(asset.metadata, null),
    createdAt: asset.createdAt.toISOString(),
    updatedAt: asset.updatedAt.toISOString()
  };
}
