export const NODE_TYPES = [
  "root_input",
  "product_brief",
  "selling_points",
  "audience_personas",
  "use_cases",
  "copy_library",
  "image_prompt_pack",
  "poster_prompt_pack",
  "short_video_script",
  "avatar_script",
  "detail_page",
  "ppt_outline",
  "ad_materials",
  "faq_sales",
  "growth_report",
  "custom"
] as const;

export type NodeType = (typeof NODE_TYPES)[number];

export type NodeStatus = "idle" | "queued" | "running" | "success" | "error";

export interface ProductProjectInput {
  productName: string;
  productDescription: string;
  targetPlatform?: string;
  targetAudience?: string;
  language?: string;
  tone?: string;
}

export interface ProjectRecord extends ProductProjectInput {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface CanvasPosition {
  x: number;
  y: number;
}

export interface WorkflowNode {
  id: string;
  projectId: string;
  type: NodeType;
  title: string;
  description?: string | null;
  status: NodeStatus;
  locked: boolean;
  position: CanvasPosition;
  inputSnapshot?: unknown;
  prompt?: string | null;
  output?: unknown;
  error?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface WorkflowEdge {
  id: string;
  projectId: string;
  source: string;
  target: string;
  label?: string | null;
  createdAt: string;
}

export interface NodeRunRecord {
  id: string;
  projectId: string;
  nodeId: string;
  provider: string;
  model: string;
  prompt?: string | null;
  inputSnapshot?: unknown;
  output?: unknown;
  status: NodeStatus;
  error?: string | null;
  startedAt: string;
  finishedAt?: string | null;
}

export interface AssetRecord {
  id: string;
  projectId: string;
  nodeId?: string | null;
  kind: "text" | "image" | "prompt" | "markdown" | "ppt_outline" | "video_script";
  title: string;
  content: string;
  url?: string | null;
  metadata?: unknown;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectBundle {
  project: ProjectRecord;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  runs: NodeRunRecord[];
  assets: AssetRecord[];
}

export interface WorkflowNodeDefinition {
  type: NodeType;
  title: string;
  description: string;
  dependencies: NodeType[];
  column: number;
  row: number;
}
