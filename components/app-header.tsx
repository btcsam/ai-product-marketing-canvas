"use client";

import Link from "next/link";
import { ArrowLeft, PlayCircle, Save } from "lucide-react";
import type { ProjectRecord } from "@/lib/workflow/types";
import { ExportButtons } from "./export-buttons";

export function AppHeader({
  project,
  onRunAll,
  running
}: {
  project: ProjectRecord;
  onRunAll: () => void;
  running?: boolean;
}) {
  return (
    <header className="flex shrink-0 flex-col gap-3 border-b border-slate-200 bg-white px-4 py-3 lg:h-16 lg:flex-row lg:items-center lg:justify-between lg:py-0">
      <div className="flex min-w-0 items-center gap-3">
        <Link
          href="/"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 text-slate-600 hover:border-blue-400 hover:text-blue-700"
          title="返回首页"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold text-canvas-ink">{project.name}</h1>
          <div className="mt-0.5 inline-flex items-center gap-1 text-xs text-canvas-muted">
            <Save className="h-3.5 w-3.5" />
            保存状态：本地 SQLite 已保存
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onRunAll}
          disabled={running}
          className="inline-flex h-9 items-center gap-2 rounded-md bg-blue-600 px-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          <PlayCircle className="h-4 w-4" />
          {running ? "运行中" : "一键运行全案"}
        </button>
        <ExportButtons projectId={project.id} />
      </div>
    </header>
  );
}
