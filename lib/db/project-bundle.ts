import { prisma } from "./prisma";
import { toAssetRecord, toNodeRunRecord, toProjectRecord, toWorkflowEdge, toWorkflowNode } from "./mappers";
import type { ProjectBundle } from "@/lib/workflow/types";

export async function getProjectBundle(projectId: string): Promise<ProjectBundle | null> {
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: {
      nodes: {
        orderBy: [{ positionX: "asc" }, { positionY: "asc" }]
      },
      edges: true,
      runs: {
        orderBy: { startedAt: "desc" }
      },
      assets: {
        orderBy: { createdAt: "desc" }
      }
    }
  });

  if (!project) return null;

  return {
    project: toProjectRecord(project),
    nodes: project.nodes.map(toWorkflowNode),
    edges: project.edges.map(toWorkflowEdge),
    runs: project.runs.map(toNodeRunRecord),
    assets: project.assets.map(toAssetRecord)
  };
}
