"use client";

import { GitBranch, LayoutTemplate, PlusCircle, Target } from "lucide-react";
import { CHILD_NODE_TYPES, DEFAULT_WORKFLOW, NODE_TYPE_LABELS } from "@/lib/workflow/default-product-marketing-workflow";
import type { NodeType, ProjectRecord } from "@/lib/workflow/types";

export function ProjectSidebar({
  project,
  selectedNodeId,
  onAddNode
}: {
  project: ProjectRecord;
  selectedNodeId: string | null;
  onAddNode: (type: NodeType) => void;
}) {
  return (
    <aside className="flex h-full w-72 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="grid gap-4 border-b border-slate-200 p-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Target className="h-4 w-4 text-blue-600" />
            当前项目
          </div>
          <div className="grid gap-2 rounded-md bg-slate-50 p-3 text-sm">
            <div>
              <div className="text-xs text-canvas-muted">商品</div>
              <div className="font-medium text-slate-800">{project.productName}</div>
            </div>
            <div>
              <div className="text-xs text-canvas-muted">平台</div>
              <div className="text-slate-700">{project.targetPlatform || "未指定"}</div>
            </div>
            <div>
              <div className="text-xs text-canvas-muted">客户</div>
              <div className="text-slate-700">{project.targetAudience || "未指定"}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-4">
        <section className="grid gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <LayoutTemplate className="h-4 w-4 text-blue-600" />
            工作流模板
          </div>
          <div className="grid gap-1">
            {DEFAULT_WORKFLOW.map((item) => (
              <div key={item.type} className="flex items-center justify-between rounded-md px-2 py-1.5 text-xs text-slate-600 hover:bg-slate-50">
                <span>{item.title}</span>
                <span className="text-slate-400">列 {item.column + 1}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 grid gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <GitBranch className="h-4 w-4 text-blue-600" />
            节点类型库
          </div>
          <div className="grid gap-2">
            {CHILD_NODE_TYPES.map((type) => (
              <button
                type="button"
                key={type}
                disabled={!selectedNodeId}
                onClick={() => onAddNode(type)}
                className="flex items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-left text-sm text-slate-700 hover:border-blue-400 hover:text-blue-700 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                title={selectedNodeId ? "从当前节点生成子节点" : "请先选择一个父节点"}
              >
                <span>{NODE_TYPE_LABELS[type]}</span>
                <PlusCircle className="h-4 w-4" />
              </button>
            ))}
          </div>
        </section>
      </div>
    </aside>
  );
}
