import OpenAI from "openai";
import { renderPrompt, parseModelJson } from "./prompt-renderer";
import type { AIProvider, NodeGenerationInput, NodeGenerationResult } from "./types";

export class OpenAIProvider implements AIProvider {
  name: string;
  model: string;
  private client: OpenAI;

  constructor() {
    const baseURL = process.env.OPENAI_BASE_URL?.trim() || undefined;
    this.name = process.env.AI_PROVIDER_NAME?.trim() || (baseURL?.includes("agnes") ? "agnes" : "openai");
    this.model =
      process.env.OPENAI_MODEL?.trim() ||
      process.env.AI_TEXT_MODEL?.trim() ||
      (this.name === "agnes" ? "gpt-5.5-mini" : "gpt-4o-mini");
    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || process.env.AI_TEXT_API_KEY || process.env.AI_IMAGE_API_KEY,
      baseURL
    });
  }

  async generateNodeOutput(input: NodeGenerationInput): Promise<NodeGenerationResult> {
    const prompt = renderPrompt(input);
    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      {
        role: "system",
        content: input.promptTemplate.systemPrompt
      },
      {
        role: "user",
        content: prompt
      }
    ];
    const completion = await this.createCompletionWithJsonFallback(messages);

    const rawText = completion.choices[0]?.message?.content || "{}";
    const output = parseModelJson(rawText);

    return {
      output,
      rawText,
      model: this.model,
      provider: this.name,
      usage: completion.usage ? { ...completion.usage } : undefined,
      assets: [
        {
          kind: input.nodeType === "image_prompt_pack" || input.nodeType === "poster_prompt_pack" ? "prompt" : "text",
          title: input.node.title,
          content: JSON.stringify(output, null, 2),
          metadata: { nodeType: input.nodeType }
        }
      ]
    };
  }

  private async createCompletionWithJsonFallback(messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[]) {
    const baseRequest = {
      model: this.model,
      temperature: 0.5,
      messages
    };

    try {
      return await this.client.chat.completions.create({
        ...baseRequest,
        response_format: { type: "json_object" }
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      if (!message.toLowerCase().includes("response_format")) {
        throw error;
      }
      return this.client.chat.completions.create(baseRequest);
    }
  }
}
