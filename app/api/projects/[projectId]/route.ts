import { NextResponse } from "next/server";
import { getProjectBundle } from "@/lib/db/project-bundle";

export const runtime = "nodejs";

export async function GET(_request: Request, context: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await context.params;
  const bundle = await getProjectBundle(projectId);
  if (!bundle) {
    return NextResponse.json({ error: "项目不存在" }, { status: 404 });
  }
  return NextResponse.json(bundle);
}
