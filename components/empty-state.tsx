import { FileQuestion } from "lucide-react";

export function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="flex h-full min-h-[220px] flex-col items-center justify-center rounded-md border border-dashed border-slate-300 bg-white/70 p-8 text-center">
      <FileQuestion className="mb-3 h-8 w-8 text-slate-400" />
      <div className="text-sm font-semibold text-slate-800">{title}</div>
      {description ? <div className="mt-2 max-w-sm text-sm text-canvas-muted">{description}</div> : null}
    </div>
  );
}
