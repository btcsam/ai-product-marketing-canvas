"use client";

import { Download, FileJson, FileText } from "lucide-react";

export function ExportButtons({ projectId }: { projectId: string }) {
  function download(path: string) {
    window.open(path, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => download(`/api/projects/${projectId}/export/markdown`)}
        className="inline-flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:border-blue-400 hover:text-blue-700"
        title="导出 Markdown"
      >
        <FileText className="h-4 w-4" />
        Markdown
      </button>
      <button
        type="button"
        onClick={() => download(`/api/projects/${projectId}/export/json`)}
        className="inline-flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:border-blue-400 hover:text-blue-700"
        title="导出 JSON"
      >
        <FileJson className="h-4 w-4" />
        JSON
      </button>
      <Download className="hidden h-4 w-4 text-slate-400 lg:block" />
    </div>
  );
}
