import { NextResponse } from "next/server";
import { runNode } from "@/lib/workflow/run-node";

export const runtime = "nodejs";

export async function POST(_request: Request, context: { params: Promise<{ nodeId: string }> }) {
  try {
    const { nodeId } = await context.params;
    const node = await runNode(nodeId);
    return NextResponse.json({ node });
  } catch (error) {
    const message = error instanceof Error ? error.message : "运行节点失败";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
