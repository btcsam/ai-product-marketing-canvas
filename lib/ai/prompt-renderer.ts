import { toPrettyJson } from "@/lib/utils";
import type { NodeGenerationInput } from "./types";

export function renderPrompt(input: NodeGenerationInput) {
  const upstreamContext = input.upstreamNodes.map((node) => ({
    id: node.id,
    title: node.title,
    type: node.type,
    status: node.status,
    output: node.output ?? null
  }));

  return [
    "【系统规则】",
    input.promptTemplate.systemPrompt,
    "",
    "【项目信息】",
    toPrettyJson({
      name: input.project.name,
      productName: input.project.productName,
      productDescription: input.project.productDescription,
      targetPlatform: input.project.targetPlatform || "未指定",
      targetAudience: input.project.targetAudience || "未指定",
      language: input.language,
      tone: input.tone
    }),
    "",
    "【当前节点】",
    toPrettyJson({
      id: input.node.id,
      title: input.node.title,
      type: input.node.type,
      description: input.node.description
    }),
    "",
    "【上游上下文】",
    toPrettyJson(upstreamContext),
    "",
    "【任务】",
    input.promptTemplate.userPromptTemplate,
    "",
    "【输出 JSON Schema 参考】",
    toPrettyJson(input.promptTemplate.outputSchema),
    "",
    "请只返回合法 JSON。"
  ].join("\n");
}

export function parseModelJson(rawText: string) {
  const trimmed = rawText.trim().replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```$/i, "");
  try {
    return JSON.parse(trimmed);
  } catch {
    const firstBrace = trimmed.indexOf("{");
    const lastBrace = trimmed.lastIndexOf("}");
    if (firstBrace >= 0 && lastBrace > firstBrace) {
      try {
        return JSON.parse(trimmed.slice(firstBrace, lastBrace + 1));
      } catch {
        return { summary: trimmed.slice(0, 180), rawText: trimmed };
      }
    }
    return { summary: trimmed.slice(0, 180), rawText: trimmed };
  }
}
