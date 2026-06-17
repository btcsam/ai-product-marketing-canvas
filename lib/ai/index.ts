import { MockProvider } from "./mock-provider";
import { OpenAIProvider } from "./openai-provider";
import type { AIProvider } from "./types";

export function getAIProvider(): AIProvider {
  if (process.env.OPENAI_API_KEY?.trim() || process.env.AI_TEXT_API_KEY?.trim() || process.env.AI_IMAGE_API_KEY?.trim()) {
    return new OpenAIProvider();
  }
  return new MockProvider();
}
