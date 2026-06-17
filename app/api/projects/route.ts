import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { createProjectGraph } from "@/lib/workflow/create-project-graph";
import { createProjectSchema } from "@/lib/validators";
import { safeJsonStringify } from "@/lib/utils";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const input = createProjectSchema.parse(body);

    const project = await prisma.$transaction(async (tx) => {
      const createdProject = await tx.project.create({
        data: {
          id: randomUUID(),
          name: `${input.productName}营销全案`,
          productName: input.productName,
          productDescription: input.productDescription,
          targetPlatform: input.targetPlatform,
          targetAudience: input.targetAudience,
          language: input.language,
          tone: input.tone
        }
      });

      const graph = createProjectGraph(createdProject.id, input);

      await tx.canvasNode.createMany({
        data: graph.nodes.map((node) => ({
          id: node.id,
          projectId: node.projectId,
          type: node.type,
          title: node.title,
          description: node.description,
          status: node.status,
          locked: node.locked,
          positionX: node.position.x,
          positionY: node.position.y,
          inputSnapshot: safeJsonStringify(node.inputSnapshot),
          prompt: node.prompt,
          output: node.output ? safeJsonStringify(node.output) : null,
          error: node.error
        }))
      });

      await tx.canvasEdge.createMany({
        data: graph.edges.map((edge) => ({
          id: edge.id,
          projectId: edge.projectId,
          sourceNodeId: edge.source,
          targetNodeId: edge.target,
          label: edge.label
        }))
      });

      return createdProject;
    });

    return NextResponse.json({ projectId: project.id });
  } catch (error) {
    const message = error instanceof Error ? error.message : "创建项目失败";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
