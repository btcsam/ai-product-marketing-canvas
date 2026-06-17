"use client";

import { memo } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import { Expand, Play, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { NODE_TYPE_LABELS } from "@/lib/workflow/default-product-marketing-workflow";
import type { WorkflowNode as WorkflowNodeModel } from "@/lib/workflow/types";
import { StatusBadge } from "./status-badge";

interface WorkflowNodeData {
  node: WorkflowNodeModel;
  selected: boolean;
  compact?: boolean;
  onRun: (nodeId: string) => void;
  onSelect: (nodeId: string) => void;
}

function getSummary(output: unknown) {
  if (!output) return "等待生成内容";
  if (typeof output === "string") return output.slice(0, 72);
  if (typeof output === "object" && "summary" in output && output.summary) {
    return String(output.summary).slice(0, 88);
  }
  return "已生成结构化内容";
}

function WorkflowNodeComponent({ data }: NodeProps) {
  const { node, selected, compact, onRun, onSelect } = data as unknown as WorkflowNodeData;

  return (
    <div
      className={cn(
        "rounded-md border bg-white shadow-sm transition",
        compact ? "w-[220px]" : "w-[260px]",
        selected ? "border-blue-500 ring-2 ring-blue-100" : "border-slate-200",
        node.status === "error" ? "border-rose-300" : ""
      )}
      onClick={() => onSelect(node.id)}
    >
      <Handle type="target" position={Position.Left} />
      <div className="grid gap-3 p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-slate-900">{node.title}</div>
            <div className="mt-0.5 text-xs text-canvas-muted">{NODE_TYPE_LABELS[node.type]}</div>
          </div>
          <StatusBadge status={node.status} locked={node.locked} />
        </div>
        <p className={cn("line-clamp-3 text-xs leading-5 text-slate-600", compact ? "min-h-[44px]" : "min-h-[60px]")}>
          {getSummary(node.output)}
        </p>
        {node.error ? <div className="rounded bg-rose-50 px-2 py-1 text-xs text-rose-700">{node.error}</div> : null}
        <div className="flex items-center justify-between border-t border-slate-100 pt-2">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onRun(node.id);
            }}
            disabled={node.locked || node.status === "running"}
            className="inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs font-medium text-blue-700 hover:bg-blue-50 disabled:cursor-not-allowed disabled:text-slate-400"
            title="重新生成"
          >
            {node.locked ? <Lock className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            重新生成
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onSelect(node.id);
            }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            title="展开"
          >
            <Expand className="h-4 w-4" />
          </button>
        </div>
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export const WorkflowNode = memo(WorkflowNodeComponent);
