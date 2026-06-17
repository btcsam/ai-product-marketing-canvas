import { NextResponse } from "next/server";
import { runProject } from "@/lib/workflow/run-project";
import { getProjectBundle } from "@/lib/db/project-bundle";

export const runtime = "nodejs";

export async function POST(_request: Request, context: { params: Promise<{ projectId: string }> }) {
  try {
    const { projectId } = await context.params;
    const results = await runProject(projectId);
    const bundle = await getProjectBundle(projectId);
    return NextResponse.json({ results, bundle });
  } catch (error) {
    const message = error instanceof Error ? error.message : "运行项目失败";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
