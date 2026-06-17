import { NextResponse } from "next/server";
import { getProjectBundle } from "@/lib/db/project-bundle";
import { renderProjectJson } from "@/lib/export/json";

export const runtime = "nodejs";

export async function GET(_request: Request, context: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await context.params;
  const bundle = await getProjectBundle(projectId);
  if (!bundle) {
    return NextResponse.json({ error: "项目不存在" }, { status: 404 });
  }

  return new NextResponse(JSON.stringify(renderProjectJson(bundle), null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="marketing-canvas-${projectId}.json"`
    }
  });
}
