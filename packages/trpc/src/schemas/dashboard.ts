import { z } from "zod"

export const statCardSchema = z.object({
  label: z.string(),
  value: z.string(),
})

export const dashboardSnapshotSchema = z.object({
  stats: z.array(statCardSchema),
  activeConflicts: z.array(z.string()),
})
