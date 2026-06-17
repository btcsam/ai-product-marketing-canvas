import { BadgeCheck, FileText, Image, Megaphone, PlaySquare, Sparkles, Users } from "lucide-react";

const previewNodes = [
  {
    title: "商品输入",
    subtitle: "Root Node",
    className: "left-[50%] top-4 -translate-x-1/2 border-blue-300 bg-blue-50 text-blue-950",
    icon: Sparkles
  },
  {
    title: "商品知识卡",
    subtitle: "Brief",
    className: "left-4 top-[102px] border-emerald-300 bg-emerald-50 text-emerald-950",
    icon: FileText
  },
  {
    title: "卖点矩阵",
    subtitle: "Selling Points",
    className: "right-4 top-[102px] border-amber-300 bg-amber-50 text-amber-950",
    icon: BadgeCheck
  },
  {
    title: "用户画像",
    subtitle: "Personas",
    className: "left-4 bottom-20 border-slate-300 bg-white text-slate-900",
    icon: Users
  },
  {
    title: "图文提示词",
    subtitle: "Image Prompts",
    className: "right-4 bottom-20 border-cyan-300 bg-cyan-50 text-cyan-950",
    icon: Image
  },
  {
    title: "短视频脚本",
    subtitle: "Video Script",
    className: "left-[50%] bottom-4 -translate-x-1/2 border-rose-300 bg-rose-50 text-rose-950",
    icon: PlaySquare
  }
];

export function HomeCanvasPreview() {
  return (
    <section className="relative min-h-[420px] overflow-hidden rounded-md border border-slate-200 bg-white shadow-soft">
      <div className="absolute inset-0 bg-[linear-gradient(#e8edf4_1px,transparent_1px),linear-gradient(90deg,#e8edf4_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-blue-700">商品营销画布预览</div>
          <div className="mt-1 text-sm font-semibold text-slate-900">以商品为根节点自动扩展资产</div>
        </div>
        <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-600">Mock AI</span>
      </div>

      <div className="absolute left-1/2 top-[76px] h-[74px] w-px -translate-x-1/2 bg-blue-300" />
      <div className="absolute left-[26%] top-[150px] h-px w-[48%] bg-slate-300" />
      <div className="absolute left-[24%] top-[150px] h-[96px] w-px bg-slate-300" />
      <div className="absolute right-[24%] top-[150px] h-[96px] w-px bg-slate-300" />
      <div className="absolute left-[26%] bottom-[142px] h-px w-[48%] bg-slate-300" />
      <div className="absolute left-1/2 bottom-[78px] h-[66px] w-px -translate-x-1/2 bg-rose-300" />

      {previewNodes.map((node) => {
        const Icon = node.icon;
        return (
          <div
            key={node.title}
            className={`absolute grid w-[150px] gap-1 rounded-md border px-3 py-2 shadow-sm ${node.className}`}
          >
            <div className="flex items-center gap-2">
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate text-sm font-semibold">{node.title}</span>
            </div>
            <div className="text-xs opacity-70">{node.subtitle}</div>
          </div>
        );
      })}

      <div className="absolute bottom-[128px] left-1/2 flex w-[min(86%,360px)] -translate-x-1/2 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm">
        <Megaphone className="h-3.5 w-3.5 text-blue-600" />
        文案 / 图片提示词 / 视频脚本 / 详情页
      </div>
    </section>
  );
}
