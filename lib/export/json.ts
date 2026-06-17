import type { ProjectBundle } from "@/lib/workflow/types";

export function renderProjectJson(bundle: ProjectBundle) {
  return {
    project: bundle.project,
    nodes: bundle.nodes,
    edges: bundle.edges,
    runs: bundle.runs,
    assets: bundle.assets
  };
}
