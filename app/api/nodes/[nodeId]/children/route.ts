import { NextRequest, NextResponse } from "next/server";
import { createChildNodeSchema } from "@/lib/validators";
import { generateChildNode } from "@/lib/workflow/generate-child-node";

export const runtime = "nodejs";

export async function POST(request: NextRequest, context: { params: Promise<{ nodeId: string }> }) {
  try {
    const { nodeId } = await context.params;
    const body = await request.json();
    const input = createChildNodeSchema.parse(body);
    const node = await generateChildNode(nodeId, input.childType, input.title, input.runImmediately);
    return NextResponse.json({ node });
  } catch (error) {
    const message = error instanceof Error ? error.message : "生成子节点失败";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
