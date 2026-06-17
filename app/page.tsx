import { HomeCanvasPreview } from "@/components/home-canvas-preview";
import { ProductInputForm } from "@/components/product-input-form";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-canvas-bg">
      <div className="mx-auto grid min-h-screen w-full max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:content-center lg:gap-8 lg:py-10">
        <div className="grid content-start gap-5">
          <div className="grid gap-3">
            <div className="text-sm font-semibold text-blue-700">AI 商品营销工作流画布</div>
            <h1 className="max-w-3xl text-3xl font-bold tracking-normal text-canvas-ink sm:text-4xl lg:text-5xl">
              从一个商品生成一张营销资产画布
            </h1>
            <p className="max-w-2xl text-base leading-7 text-canvas-muted">
              输入商品信息后，系统会以商品为根节点，自动扩展知识卡、卖点、画像、文案、图片提示词、短视频脚本、详情页和推广报告。
            </p>
          </div>
          <HomeCanvasPreview />
        </div>

        <div className="grid content-start gap-3">
          <div className="rounded-md border border-blue-100 bg-blue-50 px-4 py-3 text-sm leading-6 text-blue-900">
            创建后会进入可缩放、可拖拽、可逐节点生成的 AI 工作流画布。
          </div>
          <ProductInputForm />
        </div>
      </div>
    </main>
  );
}
