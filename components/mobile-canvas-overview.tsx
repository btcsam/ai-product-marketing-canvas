import { Lock, Sparkles } from "lucide-react";
import { NODE_TYPE_LABELS } from "@/lib/workflow/default-product-marketing-workflow";
import type { WorkflowEdge, WorkflowNode } from "@/lib/workflow/types";

const CARD_WIDTH = 168;
const CARD_HEIGHT = 68;
const CANVAS_WIDTH = 920;
const CANVAS_HEIGHT = 430;

function compactPosition(node: WorkflowNode) {
  return {
    x: Math.round(node.position.x * 0.42 + 16),
    y: Math.round((node.position.y - 4) * 0.52 + 34)
  };
}

export function MobileCanvasOverview({ nodes, edges }: { nodes: WorkflowNode[]; edges: WorkflowEdge[] }) {
  const nodeById = new Map(nodes.map((node) => [node.id, node]));

  return (
    <div className="lg:hidden">
      <div className="border-b border-slate-200 bg-white px-4 py-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <Sparkles className="h-4 w-4 text-blue-600" />
          工作流画布
        </div>
        <div className="mt-1 text-xs text-canvas-muted">左右滑动查看完整节点网络，点击下方 Inspector 查看当前节点。</div>
      </div>
      <div className="overflow-x-auto bg-canvas-bg">
        <div
          className="relative"
          style={{
            width: CANVAS_WIDTH,
            height: CANVAS_HEIGHT,
            backgroundImage:
              "linear-gradient(#e5ebf2 1px, transparent 1px), linear-gradient(90deg, #e5ebf2 1px, transparent 1px)",
            backgroundSize: "22px 22px"
          }}
        >
          <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
            {edges.map((edge) => {
              const source = nodeById.get(edge.source);
              const target = nodeById.get(edge.target);
              if (!source || !target) return null;
              const sourcePosition = compactPosition(source);
              const targetPosition = compactPosition(target);
              const startX = sourcePosition.x + CARD_WIDTH;
              const startY = sourcePosition.y + CARD_HEIGHT / 2;
              const endX = targetPosition.x;
              const endY = targetPosition.y + CARD_HEIGHT / 2;
              const midX = (startX + endX) / 2;
              return (
                <path
                  key={edge.id}
                  d={`M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="1.6"
                />
              );
            })}
          </svg>

          {nodes.map((node) => {
            const position = compactPosition(node);
            return (
              <div
                key={node.id}
                className="absolute rounded-md border border-slate-200 bg-white p-2 shadow-sm"
                style={{
                  left: position.x,
                  top: position.y,
                  width: CARD_WIDTH,
                  minHeight: CARD_HEIGHT
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold text-slate-900">{node.title}</div>
                    <div className="mt-0.5 truncate text-[11px] text-canvas-muted">{NODE_TYPE_LABELS[node.type]}</div>
                  </div>
                  {node.locked ? <Lock className="h-3.5 w-3.5 shrink-0 text-slate-400" /> : null}
                </div>
                <div className="mt-2 flex items-center gap-1">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      node.status === "success"
                        ? "bg-emerald-500"
                        : node.status === "error"
                          ? "bg-rose-500"
                          : node.status === "running"
                            ? "bg-blue-500"
                            : "bg-slate-300"
                    }`}
                  />
                  <span className="text-[11px] text-slate-500">{node.status === "success" ? "已完成" : "待生成"}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
