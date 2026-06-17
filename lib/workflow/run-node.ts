import { prisma } from "@/lib/db/prisma";
import { toProjectRecord, toWorkflowEdge, toWorkflowNode } from "@/lib/db/mappers";
import { getAIProvider } from "@/lib/ai";
import { promptTemplates } from "@/lib/ai/schemas";
import { renderPrompt } from "@/lib/ai/prompt-renderer";
import { safeJsonStringify } from "@/lib/utils";
import type { WorkflowNode } from "./types";

export function assertNodeCanRun(node: Pick<WorkflowNode, "locked" | "title">) {
  if (node.locked) {
    throw new Error(`节点「${node.title}」已锁定，不能被重新生成。`);
  }
}

export async function runNode(nodeId: string) {
  const dbNode = await prisma.canvasNode.findUnique({
    where: { id: nodeId },
    include: { project: true }
  });

  if (!dbNode) {
    throw new Error("节点不存在。");
  }

  const node = toWorkflowNode(dbNode);
  assertNodeCanRun(node);

  const template = promptTemplates[node.type] || promptTemplates.custom;

  await prisma.canvasNode.update({
    where: { id: nodeId },
    data: { status: "running", error: null }
  });

  const edges = await prisma.canvasEdge.findMany({
    where: { projectId: node.projectId }
  });
  const parsedEdges = edges.map(toWorkflowEdge);
  const upstreamIds = parsedEdges.filter((edge) => edge.target === node.id).map((edge) => edge.source);
  const upstreamDbNodes = await prisma.canvasNode.findMany({
    where: {
      id: { in: upstreamIds }
    }
  });
  const upstreamNodes = upstreamDbNodes.map(toWorkflowNode);
  const project = toProjectRecord(dbNode.project);
  const inputSnapshot = {
    project,
    node: {
      id: node.id,
      title: node.title,
      type: node.type
    },
    upstreamNodes: upstreamNodes.map((upstreamNode) => ({
      id: upstreamNode.id,
      title: upstreamNode.title,
      type: upstreamNode.type,
      output: upstreamNode.output
    }))
  };

  const provider = getAIProvider();
  const generationInput = {
    nodeType: node.type,
    project,
    node,
    upstreamNodes,
    promptTemplate: template,
    language: project.language || "中文",
    tone: project.tone || "专业、可信、适合转化"
  };
  const prompt = renderPrompt(generationInput);
  const startedAt = new Date();

  try {
    const result = await provider.generateNodeOutput(generationInput);
    const outputText = safeJsonStringify(result.output);
    const finishedAt = new Date();

    const updatedNode = await prisma.canvasNode.update({
      where: { id: nodeId },
      data: {
        status: "success",
        prompt,
        output: outputText,
        inputSnapshot: safeJsonStringify(inputSnapshot),
        error: null
      }
    });

    await prisma.nodeRun.create({
      data: {
        projectId: node.projectId,
        nodeId,
        provider: result.provider,
        model: result.model,
        prompt,
        inputSnapshot: safeJsonStringify(inputSnapshot),
        output: outputText,
        status: "success",
        startedAt,
        finishedAt
      }
    });

    if (result.assets?.length) {
      await prisma.asset.createMany({
        data: result.assets.map((asset) => ({
          projectId: node.projectId,
          nodeId,
          kind: asset.kind,
          title: asset.title,
          content: asset.content,
          url: asset.url,
          metadata: safeJsonStringify(asset.metadata || {})
        }))
      });
    }

    return toWorkflowNode(updatedNode);
  } catch (error) {
    const message = error instanceof Error ? error.message : "AI 生成失败。";
    const finishedAt = new Date();

    const updatedNode = await prisma.canvasNode.update({
      where: { id: nodeId },
      data: {
        status: "error",
        prompt,
        inputSnapshot: safeJsonStringify(inputSnapshot),
        error: message
      }
    });

    await prisma.nodeRun.create({
      data: {
        projectId: node.projectId,
        nodeId,
        provider: provider.name,
        model: provider.model,
        prompt,
        inputSnapshot: safeJsonStringify(inputSnapshot),
        output: null,
        status: "error",
        error: message,
        startedAt,
        finishedAt
      }
    });

    throw new Error(message, { cause: updatedNode });
  }
}
