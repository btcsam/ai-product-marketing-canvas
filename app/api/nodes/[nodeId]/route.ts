import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { toWorkflowNode } from "@/lib/db/mappers";
import { updateNodeSchema } from "@/lib/validators";
import { safeJsonStringify } from "@/lib/utils";

export const runtime = "nodejs";

export async function PATCH(request: NextRequest, context: { params: Promise<{ nodeId: string }> }) {
  try {
    const { nodeId } = await context.params;
    const body = await request.json();
    const input = updateNodeSchema.parse(body);

    const updatedNode = await prisma.canvasNode.update({
      where: { id: nodeId },
      data: {
        ...(input.title !== undefined ? { title: input.title } : {}),
        ...(input.description !== undefined ? { description: input.description } : {}),
        ...(input.output !== undefined ? { output: safeJsonStringify(input.output), status: "success" } : {}),
        ...(input.locked !== undefined ? { locked: input.locked } : {}),
        ...(input.position ? { positionX: input.position.x, positionY: input.position.y } : {})
      }
    });

    return NextResponse.json({ node: toWorkflowNode(updatedNode) });
  } catch (error) {
    const message = error instanceof Error ? error.message : "更新节点失败";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
