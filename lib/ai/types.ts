import type { NodeType, ProjectRecord, WorkflowNode } from "@/lib/workflow/types";

export interface PromptTemplate {
  key: string;
  nodeType: NodeType;
  name: string;
  systemPrompt: string;
  userPromptTemplate: string;
  outputSchema: unknown;
}

export interface NodeGenerationInput {
  nodeType: NodeType;
  project: ProjectRecord;
  node: WorkflowNode;
  upstreamNodes: WorkflowNode[];
  promptTemplate: PromptTemplate;
  language: string;
  tone: string;
}

export interface NodeGenerationResult {
  output: unknown;
  rawText: string;
  model: string;
  provider: string;
  usage?: Record<string, unknown>;
  assets?: Array<{
    kind: "text" | "image" | "prompt" | "markdown" | "ppt_outline" | "video_script";
    title: string;
    content: string;
    url?: string;
    metadata?: unknown;
  }>;
}

export interface ImageGenerationResult {
  url?: string;
  path?: string;
  metadata?: Record<string, unknown>;
}

export interface AIProvider {
  name: string;
  model: string;
  generateNodeOutput(input: NodeGenerationInput): Promise<NodeGenerationResult>;
  generateImage?(input: {
    prompt: string;
    aspectRatio?: string;
    title?: string;
  }): Promise<ImageGenerationResult>;
}
