import { z } from "zod"

export const escalationSchema = z.enum(["hot", "escalating", "stable", "ceasefire"])

export const conflictSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  slug: z.string(),
  parties: z.string(),
  region: z.string(),
  phase: z.string(),
  escalation: escalationSchema,
  severity: z.number(),
  casualties: z.number().int(),
  lastUpdated: z.date(),
})

export const conflictListInputSchema = z.object({
  limit: z.number().int().min(1).max(100).default(50),
})

export const conflictBySlugInputSchema = z.object({
  slug: z.string().min(1),
})
