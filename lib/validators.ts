import { z } from "zod";
import { NODE_TYPES } from "./workflow/types";

export const createProjectSchema = z.object({
  productName: z.string().min(1, "请输入商品名称").max(120),
  productDescription: z.string().min(1, "请输入商品描述").max(2000),
  targetPlatform: z.string().max(120).optional().default(""),
  targetAudience: z.string().max(200).optional().default(""),
  language: z.string().max(40).optional().default("中文"),
  tone: z.string().max(120).optional().default("专业、可信、适合转化")
});

export const updateNodeSchema = z.object({
  title: z.string().min(1).max(120).optional(),
  description: z.string().max(500).nullable().optional(),
  output: z.unknown().optional(),
  locked: z.boolean().optional(),
  position: z
    .object({
      x: z.number(),
      y: z.number()
    })
    .optional()
});

export const createChildNodeSchema = z.object({
  childType: z.enum(NODE_TYPES),
  title: z.string().min(1).max(120).optional(),
  runImmediately: z.boolean().optional().default(false)
});
