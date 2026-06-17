import { formatDateTime } from "@/lib/utils";
import type { NodeRunRecord } from "@/lib/workflow/types";
import { StatusBadge } from "./status-badge";

export function NodeRunHistory({ runs }: { runs: NodeRunRecord[] }) {
  if (!runs.length) {
    return <div className="rounded-md bg-slate-50 p-3 text-sm text-canvas-muted">暂无运行记录</div>;
  }

  return (
    <div className="grid gap-2">
      {runs.slice(0, 8).map((run) => (
        <div key={run.id} className="rounded-md border border-slate-200 bg-white p-3">
          <div className="flex items-center justify-between gap-3">
            <StatusBadge status={run.status} />
            <span className="text-xs text-canvas-muted">{formatDateTime(run.finishedAt || run.startedAt)}</span>
          </div>
          <div className="mt-2 text-xs text-canvas-muted">
            {run.provider} / {run.model}
          </div>
          {run.error ? <div className="mt-2 text-xs text-rose-700">{run.error}</div> : null}
        </div>
      ))}
    </div>
  );
}
