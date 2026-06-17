"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Box, Sparkles } from "lucide-react";

const examples = [
  {
    label: "尼龙锁带",
    productName: "尼龙锁带",
    productDescription: "工业和家用都能用，主打耐拉、牢固、便宜、规格齐全。",
    targetPlatform: "抖音 / 淘宝 / 1688",
    targetAudience: "家庭收纳用户、工厂采购、五金店老板",
    tone: "专业、可信、适合转化"
  },
  {
    label: "空气炸锅",
    productName: "空气炸锅",
    productDescription: "家用厨房小电器，主打少油烹饪、容量够用、操作简单、适合年轻家庭。",
    targetPlatform: "小红书 / 抖音 / 淘宝",
    targetAudience: "年轻家庭、独居人群、厨房新手",
    tone: "生活化、实用、温暖"
  },
  {
    label: "儿童保温杯",
    productName: "儿童保温杯",
    productDescription: "儿童上学用保温杯，强调安全材质、轻便、防漏、图案可爱。",
    targetPlatform: "淘宝 / 小红书 / 视频号",
    targetAudience: "宝妈宝爸、幼儿园和小学低年级家庭",
    tone: "安心、亲切、审慎"
  },
  {
    label: "B2B 工厂外贸公司",
    productName: "B2B 工厂外贸公司",
    productDescription: "面向海外采购商的制造型企业，提供 OEM/ODM、稳定交付和多规格定制。",
    targetPlatform: "独立站 / LinkedIn / B2B 外贸平台",
    targetAudience: "海外批发商、渠道商、采购经理",
    tone: "专业、清晰、国际化"
  }
];

export function ProductInputForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    productName: "尼龙锁带",
    productDescription: "工业和家用都能用，主打耐拉、牢固、便宜、规格齐全。",
    targetPlatform: "抖音 / 淘宝 / 1688",
    targetAudience: "家庭收纳用户、工厂采购、五金店老板",
    language: "中文",
    tone: "专业、可信、适合转化"
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "创建失败");
      router.push(`/projects/${payload.projectId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "创建失败");
    } finally {
      setSubmitting(false);
    }
  }

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-md border border-slate-200 bg-white p-5 shadow-soft sm:p-6">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="text-sm font-semibold text-slate-900">创建商品根节点</div>
          <div className="mt-1 text-xs text-canvas-muted">提交后自动生成默认营销工作流</div>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-slate-900 text-white">
          <Box className="h-5 w-5" />
        </div>
      </div>

      <div className="grid gap-1">
        <label className="text-sm font-semibold text-slate-800">商品名称</label>
        <input
          value={form.productName}
          onChange={(event) => updateField("productName", event.target.value)}
          className="h-11 rounded-md border border-slate-300 px-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          placeholder="例如：尼龙锁带"
        />
      </div>

      <div className="grid gap-1">
        <label className="text-sm font-semibold text-slate-800">商品描述</label>
        <textarea
          value={form.productDescription}
          onChange={(event) => updateField("productDescription", event.target.value)}
          className="min-h-28 rounded-md border border-slate-300 p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          placeholder="描述商品、业务、优势、规格、应用场景"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-1">
          <label className="text-sm font-semibold text-slate-800">目标平台</label>
          <input
            value={form.targetPlatform}
            onChange={(event) => updateField("targetPlatform", event.target.value)}
            className="h-11 rounded-md border border-slate-300 px-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="抖音 / 淘宝 / 小红书 / 1688"
          />
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-semibold text-slate-800">目标客户</label>
          <input
            value={form.targetAudience}
            onChange={(event) => updateField("targetAudience", event.target.value)}
            className="h-11 rounded-md border border-slate-300 px-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="采购商、宝妈、白领、渠道商"
          />
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-semibold text-slate-800">语言</label>
          <input
            value={form.language}
            onChange={(event) => updateField("language", event.target.value)}
            className="h-11 rounded-md border border-slate-300 px-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-semibold text-slate-800">风格</label>
          <input
            value={form.tone}
            onChange={(event) => updateField("tone", event.target.value)}
            className="h-11 rounded-md border border-slate-300 px-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {examples.map((example) => (
          <button
            type="button"
            key={example.label}
            onClick={() =>
              setForm((current) => ({
                ...current,
                productName: example.productName,
                productDescription: example.productDescription,
                targetPlatform: example.targetPlatform,
                targetAudience: example.targetAudience,
                tone: example.tone
              }))
            }
            className="rounded-full border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:border-blue-400 hover:text-blue-700"
          >
            {example.label}
          </button>
        ))}
      </div>

      {error ? <div className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</div> : null}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-blue-600 px-5 font-semibold text-white shadow-sm hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
      >
        <Sparkles className="h-4 w-4" />
        {submitting ? "正在创建画布" : "生成商品全案"}
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
