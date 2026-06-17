import type { ReactNode } from "react";
import { toPrettyJson } from "@/lib/utils";

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function titleize(key: string) {
  const map: Record<string, string> = {
    summary: "摘要",
    matrix: "卖点矩阵",
    personas: "用户画像",
    scenarios: "使用场景",
    prompts: "提示词",
    posters: "海报",
    scripts: "脚本",
    slides: "PPT 页",
    modules: "详情页模块",
    faq: "FAQ",
    ad_groups: "广告组",
    compliance_notes: "合规提示",
    upstream_references: "引用上游"
  };
  return map[key] || key.replaceAll("_", " ");
}

function Primitive({ value }: { value: unknown }) {
  return <span className="text-sm leading-6 text-slate-700">{String(value)}</span>;
}

function PromptCard({ item }: { item: Record<string, unknown> }) {
  return (
    <div className="rounded-md border border-slate-200 bg-white p-3">
      <div className="mb-2 flex items-start justify-between gap-3">
        <div className="font-semibold text-slate-900">{String(item.name || item.title || "提示词")}</div>
        {item.aspect_ratio ? <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">{String(item.aspect_ratio)}</span> : null}
      </div>
      {item.headline ? <div className="text-sm font-medium text-blue-700">{String(item.headline)}</div> : null}
      {item.purpose ? <div className="text-xs text-canvas-muted">{String(item.purpose)}</div> : null}
      {item.prompt ? <div className="mt-2 rounded bg-slate-50 p-2 text-xs leading-5 text-slate-700">{String(item.prompt)}</div> : null}
      {item.negative_prompt ? <div className="mt-2 text-xs text-rose-700">负向：{String(item.negative_prompt)}</div> : null}
      {item.cta ? <div className="mt-2 text-xs text-emerald-700">CTA：{String(item.cta)}</div> : null}
    </div>
  );
}

function ScriptCard({ item }: { item: Record<string, unknown> }) {
  const scenes = Array.isArray(item.scenes) ? item.scenes : [];
  return (
    <div className="rounded-md border border-slate-200 bg-white p-3">
      <div className="flex items-center justify-between gap-3">
        <div className="font-semibold text-slate-900">{String(item.name || item.style || "脚本")}</div>
        {item.duration ? <span className="text-xs text-canvas-muted">{String(item.duration)}</span> : null}
      </div>
      {item.hook ? <div className="mt-2 text-sm text-blue-700">开场：{String(item.hook)}</div> : null}
      {item.script ? <p className="mt-2 text-sm leading-6 text-slate-700">{String(item.script)}</p> : null}
      {scenes.length ? (
        <div className="mt-3 overflow-hidden rounded border border-slate-200">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="p-2">时间</th>
                <th className="p-2">画面</th>
                <th className="p-2">口播</th>
                <th className="p-2">镜头</th>
              </tr>
            </thead>
            <tbody>
              {scenes.map((scene, index) => {
                const record = isRecord(scene) ? scene : {};
                return (
                  <tr key={index} className="border-t border-slate-100">
                    <td className="p-2 align-top text-canvas-muted">{String(record.time || "-")}</td>
                    <td className="p-2 align-top">{String(record.visual || "-")}</td>
                    <td className="p-2 align-top">{String(record.voiceover || record.subtitle || "-")}</td>
                    <td className="p-2 align-top">{String(record.camera || "-")}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : null}
      {item.cta ? <div className="mt-2 text-xs text-emerald-700">CTA：{String(item.cta)}</div> : null}
    </div>
  );
}

function SlideCard({ item }: { item: Record<string, unknown> }) {
  return (
    <div className="rounded-md border border-slate-200 bg-white p-3">
      <div className="text-xs font-semibold text-blue-700">第 {String(item.page || "-")} 页</div>
      <div className="mt-1 font-semibold text-slate-900">{String(item.title || "未命名页面")}</div>
      {item.subtitle ? <div className="text-xs text-canvas-muted">{String(item.subtitle)}</div> : null}
      {Array.isArray(item.bullets) ? (
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
          {item.bullets.map((bullet, index) => (
            <li key={index}>{String(bullet)}</li>
          ))}
        </ul>
      ) : null}
      {item.visual_suggestion ? <div className="mt-2 text-xs text-canvas-muted">视觉：{String(item.visual_suggestion)}</div> : null}
    </div>
  );
}

function ObjectCard({ item }: { item: Record<string, unknown> }) {
  if ("prompt" in item || "negative_prompt" in item) return <PromptCard item={item} />;
  if ("scenes" in item || "script" in item) return <ScriptCard item={item} />;
  if ("page" in item && "title" in item) return <SlideCard item={item} />;

  return (
    <div className="rounded-md border border-slate-200 bg-white p-3">
      <div className="grid gap-2">
        {Object.entries(item).map(([key, value]) => (
          <div key={key}>
            <div className="text-xs font-semibold text-slate-500">{titleize(key)}</div>
            <div className="mt-1">{renderValue(value)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function renderValue(value: unknown): ReactNode {
  if (value === null || value === undefined) return <span className="text-sm text-slate-400">暂无</span>;
  if (typeof value !== "object") return <Primitive value={value} />;
  if (Array.isArray(value)) {
    if (!value.length) return <span className="text-sm text-slate-400">暂无</span>;
    return (
      <div className="grid gap-2">
        {value.map((item, index) =>
          isRecord(item) ? (
            <ObjectCard key={index} item={item} />
          ) : (
            <div key={index} className="rounded bg-slate-50 px-3 py-2 text-sm leading-6 text-slate-700">
              {String(item)}
            </div>
          )
        )}
      </div>
    );
  }
  if (isRecord(value)) {
    return (
      <div className="grid gap-4">
        {value.summary ? (
          <div className="rounded-md bg-blue-50 p-3 text-sm leading-6 text-blue-900">
            <span className="font-semibold">摘要：</span>
            {String(value.summary)}
          </div>
        ) : null}
        {Object.entries(value)
          .filter(([key]) => key !== "summary")
          .map(([key, item]) => (
            <section key={key} className="grid gap-2">
              <h4 className="text-sm font-semibold text-slate-900">{titleize(key)}</h4>
              {renderValue(item)}
            </section>
          ))}
      </div>
    );
  }
  return <pre className="whitespace-pre-wrap text-xs">{toPrettyJson(value)}</pre>;
}

export function NodeOutputRenderer({ output }: { output: unknown }) {
  if (!output) {
    return <div className="rounded-md border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-canvas-muted">暂无输出</div>;
  }

  if (typeof output === "string") {
    return <pre className="whitespace-pre-wrap rounded-md bg-slate-50 p-3 text-sm leading-6 text-slate-700">{output}</pre>;
  }

  return <div className="grid gap-4">{renderValue(output)}</div>;
}
