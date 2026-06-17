import type { ElementType } from "react";
import { CheckCircle2, Clock3, Loader2, Lock, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NodeStatus } from "@/lib/workflow/types";

const statusMap: Record<NodeStatus, { label: string; className: string; icon: ElementType }> = {
  idle: { label: "待运行", className: "bg-slate-100 text-slate-600", icon: Clock3 },
  queued: { label: "排队中", className: "bg-amber-100 text-amber-700", icon: Clock3 },
  running: { label: "生成中", className: "bg-blue-100 text-blue-700", icon: Loader2 },
  success: { label: "已完成", className: "bg-emerald-100 text-emerald-700", icon: CheckCircle2 },
  error: { label: "失败", className: "bg-rose-100 text-rose-700", icon: XCircle }
};

export function StatusBadge({ status, locked }: { status: NodeStatus; locked?: boolean }) {
  const item = statusMap[status];
  const Icon = locked ? Lock : item.icon;

  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium", item.className)}>
      <Icon className={cn("h-3.5 w-3.5", status === "running" && !locked ? "animate-spin" : "")} />
      {locked ? "已锁定" : item.label}
    </span>
  );
}
