import { ProjectWorkspace } from "@/components/project-workspace";
import { getProjectBundle } from "@/lib/db/project-bundle";

export const dynamic = "force-dynamic";

export default async function ProjectPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const bundle = await getProjectBundle(projectId);
  return <ProjectWorkspace projectId={projectId} initialBundle={bundle} />;
}
