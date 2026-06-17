"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AppHeader } from "@/components/app-header";
import { LoadingState } from "@/components/loading-state";
import { NodeInspector } from "@/components/node-inspector";
import { ProjectSidebar } from "@/components/project-sidebar";
import { WorkflowCanvas } from "@/components/workflow-canvas";
import { MobileCanvasOverview } from "@/components/mobile-canvas-overview";
import { useCanvasStore } from "@/lib/store/canvas-store";
import type { NodeType, ProjectBundle, WorkflowNode } from "@/lib/workflow/types";

async function fetchJson<T>(input: RequestInfo | URL, init?: RequestInit): Promise<T> {
  const response = await fetch(input, init);
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.error || "请求失败");
  return payload as T;
}

export function ProjectWorkspace({ projectId, initialBundle }: { projectId: string; initialBundle?: ProjectBundle | null }) {
  const {
    project,
    nodes,
    edges,
    runs,
    selectedNodeId,
    loading,
    error,
    setBundle,
    setLoading,
    setError,
    selectNode,
    updateNode
  } = useCanvasStore();
  const [runningAll, setRunningAll] = useState(false);
  const displayProject = project ?? initialBundle?.project ?? null;
  const displayNodes = nodes.length ? nodes : initialBundle?.nodes ?? [];
  const displayEdges = edges.length ? edges : initialBundle?.edges ?? [];
  const displayRuns = runs.length ? runs : initialBundle?.runs ?? [];
  const displaySelectedNodeId = selectedNodeId ?? displayNodes[0]?.id ?? null;

  const selectedNode = useMemo(
    () => displayNodes.find((node) => node.id === displaySelectedNodeId) || null,
    [displayNodes, displaySelectedNodeId]
  );

  const loadProject = useCallback(async () => {
    setLoading(true);
    try {
      const bundle = await fetchJson<ProjectBundle>(`/api/projects/${projectId}`);
      setBundle(bundle);
    } catch (err) {
      setError(err instanceof Error ? err.message : "加载项目失败");
    } finally {
      setLoading(false);
    }
  }, [projectId, setBundle, setError, setLoading]);

  useEffect(() => {
    if (initialBundle) {
      setBundle(initialBundle);
    }
    void loadProject();
  }, [initialBundle, loadProject, setBundle]);

  const runNode = useCallback(
    async (nodeId: string) => {
      const current = nodes.find((node) => node.id === nodeId);
      if (current) updateNode({ ...current, status: "running", error: null });
      try {
        const payload = await fetchJson<{ node: WorkflowNode }>(`/api/nodes/${nodeId}/run`, {
          method: "POST"
        });
        updateNode(payload.node);
        await loadProject();
      } catch (err) {
        setError(err instanceof Error ? err.message : "运行节点失败");
        await loadProject();
      }
    },
    [loadProject, nodes, setError, updateNode]
  );

  const runAll = useCallback(async () => {
    setRunningAll(true);
    setError(null);
    try {
      const payload = await fetchJson<{ bundle: ProjectBundle }>(`/api/projects/${projectId}/run`, {
        method: "POST"
      });
      if (payload.bundle) setBundle(payload.bundle);
    } catch (err) {
      setError(err instanceof Error ? err.message : "运行全案失败");
      await loadProject();
    } finally {
      setRunningAll(false);
    }
  }, [loadProject, projectId, setBundle, setError]);

  const patchNode = useCallback(
    async (nodeId: string, patch: Partial<WorkflowNode>) => {
      const current = nodes.find((node) => node.id === nodeId);
      if (current) {
        updateNode({ ...current, ...patch, updatedAt: new Date().toISOString() });
      }
      try {
        const payload = await fetchJson<{ node: WorkflowNode }>(`/api/nodes/${nodeId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(patch)
        });
        updateNode(payload.node);
      } catch (err) {
        setError(err instanceof Error ? err.message : "更新节点失败");
        await loadProject();
      }
    },
    [loadProject, nodes, setError, updateNode]
  );

  const moveNode = useCallback(
    (nodeId: string, position: { x: number; y: number }) => {
      const current = nodes.find((node) => node.id === nodeId);
      if (current) updateNode({ ...current, position });
      void patchNode(nodeId, { position });
    },
    [nodes, patchNode, updateNode]
  );

  const createChild = useCallback(
    async (parentNodeId: string, childType: NodeType, title?: string, runImmediately?: boolean) => {
      try {
        await fetchJson<{ node: WorkflowNode }>(`/api/nodes/${parentNodeId}/children`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ childType, title, runImmediately })
        });
        await loadProject();
      } catch (err) {
        setError(err instanceof Error ? err.message : "生成子节点失败");
      }
    },
    [loadProject, setError]
  );

  if (loading && !displayProject) {
    return <LoadingState label="正在载入画布" />;
  }

  if (!displayProject) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-canvas-bg p-6">
      <div className="rounded-md border border-rose-200 bg-white p-6 text-rose-700">{error || "项目加载失败"}</div>
      </main>
    );
  }

  return (
    <main className="flex h-screen flex-col bg-canvas-bg">
      <AppHeader project={displayProject} onRunAll={runAll} running={runningAll} />
      {error ? (
        <div className="border-b border-rose-200 bg-rose-50 px-4 py-2 text-sm text-rose-700">{error}</div>
      ) : null}
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <div className="hidden lg:block">
          <ProjectSidebar
            project={displayProject}
            selectedNodeId={displaySelectedNodeId}
            onAddNode={(type) => displaySelectedNodeId && createChild(displaySelectedNodeId, type)}
          />
        </div>
        <section className="min-h-[460px] min-w-0 flex-1 lg:min-h-0">
          <MobileCanvasOverview nodes={displayNodes} edges={displayEdges} />
          <div className="hidden h-full lg:block">
            <WorkflowCanvas
              nodes={displayNodes}
              edges={displayEdges}
              selectedNodeId={displaySelectedNodeId}
              onSelectNode={selectNode}
              onRunNode={runNode}
              onMoveNode={moveNode}
            />
          </div>
        </section>
        <NodeInspector
          node={selectedNode}
          nodes={displayNodes}
          edges={displayEdges}
          runs={displayRuns}
          onRun={runNode}
          onPatch={patchNode}
          onCreateChild={createChild}
        />
      </div>
    </main>
  );
}
