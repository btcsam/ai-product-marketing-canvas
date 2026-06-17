"use client";

import { create } from "zustand";
import type { AssetRecord, NodeRunRecord, ProjectBundle, ProjectRecord, WorkflowEdge, WorkflowNode } from "@/lib/workflow/types";

interface CanvasStore {
  project: ProjectRecord | null;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  runs: NodeRunRecord[];
  assets: AssetRecord[];
  selectedNodeId: string | null;
  loading: boolean;
  error: string | null;
  setBundle: (bundle: ProjectBundle) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  selectNode: (nodeId: string | null) => void;
  updateNode: (node: WorkflowNode) => void;
  addNode: (node: WorkflowNode) => void;
}

export const useCanvasStore = create<CanvasStore>((set) => ({
  project: null,
  nodes: [],
  edges: [],
  runs: [],
  assets: [],
  selectedNodeId: null,
  loading: false,
  error: null,
  setBundle: (bundle) =>
    set((state) => ({
      project: bundle.project,
      nodes: bundle.nodes,
      edges: bundle.edges,
      runs: bundle.runs,
      assets: bundle.assets,
      selectedNodeId: state.selectedNodeId && bundle.nodes.some((node) => node.id === state.selectedNodeId)
        ? state.selectedNodeId
        : bundle.nodes[0]?.id || null,
      error: null
    })),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  selectNode: (nodeId) => set({ selectedNodeId: nodeId }),
  updateNode: (node) =>
    set((state) => ({
      nodes: state.nodes.map((item) => (item.id === node.id ? node : item))
    })),
  addNode: (node) =>
    set((state) => ({
      nodes: [...state.nodes, node],
      selectedNodeId: node.id
    }))
}));
