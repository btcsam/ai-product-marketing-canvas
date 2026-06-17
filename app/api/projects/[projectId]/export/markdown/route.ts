import { NextResponse } from "next/server";
import { getProjectBundle } from "@/lib/db/project-bundle";
import { renderProjectMarkdown } from "@/lib/export/markdown";

export const runtime = "nodejs";

export async function GET(_request: Request, context: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await context.params;
  const bundle = await getProjectBundle(projectId);
  if (!bundle) {
    return NextResponse.json({ error: "项目不存在" }, { status: 404 });
  }

  return new NextResponse(renderProjectMarkdown(bundle), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `attachment; filename="marketing-plan-${projectId}.md"`
    }
  });
}
