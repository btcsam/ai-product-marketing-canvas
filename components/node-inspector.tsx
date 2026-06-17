"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Clipboard, Download, Edit3, Lock, Play, PlusCircle, Unlock } from "lucide-react";
import { toPrettyJson } from "@/lib/utils";
import { NODE_TYPE_LABELS } from "@/lib/workflow/default-product-marketing-workflow";
import type { NodeRunRecord, NodeType, WorkflowEdge, WorkflowNode } from "@/lib/workflow/types";
import { EmptyState } from "./empty-state";
import { NodeOutputRenderer } from "./node-output-renderer";
import { NodeRunHistory } from "./node-run-history";
import { NodeTypePicker } from "./node-type-picker";
import { StatusBadge } from "./status-badge";

export function NodeInspector({
  node,
  nodes,
  edges,
  runs,
  onRun,
  onPatch,
  onCreateChild
}: {
  node: WorkflowNode | null;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  runs: NodeRunRecord[];
  onRun: (nodeId: string) => void;
  onPatch: (nodeId: string, patch: Partial<WorkflowNode>) => void;
  onCreateChild: (parentNodeId: string, childType: NodeType, title?: string, runImmediately?: boolean) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [childType, setChildType] = useState<NodeType>("custom");
  const [childTitle, setChildTitle] = useState("");

  useEffect(() => {
    setEditing(false);
    setDraft(node?.output ? toPrettyJson(node.output) : "");
    setChildTitle("");
  }, [node?.id, node?.output]);

  const upstreamNodes = useMemo(() => {
    if (!node) return [];
    const upstreamIds = edges.filter((edge) => edge.target === node.id).map((edge) => edge.source);
    return nodes.filter((item) => upstreamIds.includes(item.id));
  }, [edges, node, nodes]);

  const nodeRuns = useMemo(() => {
    if (!node) return [];
    return runs.filter((run) => run.nodeId === node.id);
  }, [node, runs]);

  if (!node) {
    return (
      <aside className="h-full w-full shrink-0 border-t border-slate-200 bg-white p-4 lg:w-[390px] lg:border-l lg:border-t-0">
        <EmptyState title="未选择节点" description="点击画布上的节点后，可查看输出、运行记录和上游依赖。" />
      </aside>
    );
  }

  async function copyOutput() {
    await navigator.clipboard.writeText(node?.output ? toPrettyJson(node.output) : "");
  }

  function saveDraft() {
    if (!node) return;
    try {
      onPatch(node.id, { output: JSON.parse(draft) as WorkflowNode["output"] });
    } catch {
      onPatch(node.id, { output: draft });
    }
    setEditing(false);
  }

  function exportNode() {
    if (!node) return;
    const blob = new Blob([`# ${node.title}\n\n${node.output ? toPrettyJson(node.output) : ""}`], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${node.title}.md`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <aside className="flex max-h-[44vh] w-full shrink-0 flex-col border-t border-slate-200 bg-white lg:h-full lg:max-h-none lg:w-[420px] lg:border-l lg:border-t-0">
      <div className="border-b border-slate-200 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold text-slate-900">{node.title}</h2>
            <div className="mt-1 text-xs text-canvas-muted">{NODE_TYPE_LABELS[node.type]}</div>
          </div>
          <StatusBadge status={node.status} locked={node.locked} />
        </div>
        <p className="mt-3 text-sm leading-6 text-canvas-muted">{node.description}</p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-4">
        <section className="grid gap-2">
          <div className="text-sm font-semibold text-slate-900">上游依赖</div>
          {upstreamNodes.length ? (
            <div className="flex flex-wrap gap-2">
              {upstreamNodes.map((item) => (
                <span key={item.id} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                  {item.title}
                </span>
              ))}
            </div>
          ) : (
            <div className="rounded-md bg-slate-50 p-3 text-sm text-canvas-muted">无上游依赖</div>
          )}
        </section>

        <section className="mt-5 grid gap-2">
          <div className="flex items-center justify-between gap-2">
            <div className="text-sm font-semibold text-slate-900">Prompt 预览</div>
          </div>
          <pre className="max-h-40 overflow-auto rounded-md bg-slate-950 p-3 text-xs leading-5 text-slate-100">
            {node.prompt || "节点运行后会保存完整 Prompt。"}
          </pre>
        </section>

        <section className="mt-5 grid gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="text-sm font-semibold text-slate-900">输出内容</div>
            <button
              type="button"
              onClick={() => setEditing((value) => !value)}
              className="inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-600 hover:bg-slate-100"
            >
              <Edit3 className="h-3.5 w-3.5" />
              {editing ? "取消" : "编辑"}
            </button>
          </div>
          {editing ? (
            <div className="grid gap-2">
              <textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                className="min-h-72 rounded-md border border-slate-300 p-3 font-mono text-xs leading-5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
              <button
                type="button"
                onClick={saveDraft}
                className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-blue-600 px-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Check className="h-4 w-4" />
                保存输出
              </button>
            </div>
          ) : (
            <NodeOutputRenderer output={node.output} />
          )}
        </section>

        <section className="mt-5 grid gap-2">
          <div className="text-sm font-semibold text-slate-900">生成子节点</div>
          <NodeTypePicker value={childType} onChange={setChildType} />
          <input
            value={childTitle}
            onChange={(event) => setChildTitle(event.target.value)}
            className="h-10 rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="子节点标题，可选"
          />
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onCreateChild(node.id, childType, childTitle || undefined, false)}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-slate-300 text-sm font-medium text-slate-700 hover:border-blue-400 hover:text-blue-700"
            >
              <PlusCircle className="h-4 w-4" />
              新增
            </button>
            <button
              type="button"
              onClick={() => onCreateChild(node.id, childType, childTitle || undefined, true)}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-slate-900 text-sm font-medium text-white hover:bg-slate-800"
            >
              <Play className="h-4 w-4" />
              新增并运行
            </button>
          </div>
        </section>

        <section className="mt-5 grid gap-2">
          <div className="text-sm font-semibold text-slate-900">运行历史</div>
          <NodeRunHistory runs={nodeRuns} />
        </section>
      </div>

      <div className="grid grid-cols-2 gap-2 border-t border-slate-200 p-4">
        <button
          type="button"
          onClick={() => onRun(node.id)}
          disabled={node.locked || node.status === "running"}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-blue-600 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          <Play className="h-4 w-4" />
          重新生成
        </button>
        <button
          type="button"
          onClick={() => onPatch(node.id, { locked: !node.locked })}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-slate-300 text-sm font-medium text-slate-700 hover:border-blue-400 hover:text-blue-700"
        >
          {node.locked ? <Unlock className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
          {node.locked ? "解锁" : "锁定"}
        </button>
        <button
          type="button"
          onClick={copyOutput}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-slate-300 text-sm font-medium text-slate-700 hover:border-blue-400 hover:text-blue-700"
        >
          <Clipboard className="h-4 w-4" />
          复制输出
        </button>
        <button
          type="button"
          onClick={exportNode}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-slate-300 text-sm font-medium text-slate-700 hover:border-blue-400 hover:text-blue-700"
        >
          <Download className="h-4 w-4" />
          导出节点
        </button>
      </div>
    </aside>
  );
}
