import { z } from "zod"

export const newsItemSchema = z.object({
  id: z.number().int(),
  conflictId: z.number().int().nullable(),
  headline: z.string(),
  summary: z.string(),
  source: z.string(),
  url: z.string(),
  publishedAt: z.date(),
})

export const newsListInputSchema = z.object({
  limit: z.number().int().min(1).max(100).default(20),
})
