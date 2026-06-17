import { NODE_TYPE_LABELS } from "@/lib/workflow/default-product-marketing-workflow";
import { topologicalSort } from "@/lib/workflow/topological-sort";
import type { ProjectBundle } from "@/lib/workflow/types";

function valueToMarkdown(value: unknown, depth = 0): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        const rendered = valueToMarkdown(item, depth + 1).trim();
        return rendered.includes("\n") ? `- ${rendered.replace(/\n/g, "\n  ")}` : `- ${rendered}`;
      })
      .join("\n");
  }
  if (typeof value === "object") {
    return Object.entries(value as Record<string, unknown>)
      .map(([key, item]) => {
        if (key === "summary") return `**摘要：** ${valueToMarkdown(item, depth + 1)}`;
        const rendered = valueToMarkdown(item, depth + 1);
        if (!rendered) return "";
        return `**${key}**\n${rendered}`;
      })
      .filter(Boolean)
      .join("\n\n");
  }
  return String(value);
}

export function renderProjectMarkdown(bundle: ProjectBundle) {
  const sortedNodes = topologicalSort(bundle.nodes, bundle.edges);
  const failedNodes = bundle.nodes.filter((node) => node.status === "error");
  const models = Array.from(new Set(bundle.runs.map((run) => `${run.provider}/${run.model}`))).filter(Boolean);

  const sections = sortedNodes
    .filter((node) => node.type !== "root_input")
    .map((node, index) => {
      const label = NODE_TYPE_LABELS[node.type] || node.title;
      const output = valueToMarkdown(node.output);
      return `## ${index + 1}. ${label}\n\n${output || "_暂无输出_"}\n`;
    })
    .join("\n");

  return [
    `# 商品营销全案：${bundle.project.name}`,
    "",
    `- 商品：${bundle.project.productName}`,
    `- 目标平台：${bundle.project.targetPlatform || "未指定"}`,
    `- 目标客户：${bundle.project.targetAudience || "未指定"}`,
    `- 语言与风格：${bundle.project.language} / ${bundle.project.tone}`,
    "",
    sections,
    "## 附录：节点运行信息",
    "",
    `- 生成时间：${new Date().toISOString()}`,
    `- 节点数量：${bundle.nodes.length}`,
    `- 使用模型：${models.join(", ") || "尚未运行"}`,
    `- 失败节点：${failedNodes.map((node) => node.title).join(", ") || "无"}`
  ].join("\n");
}
