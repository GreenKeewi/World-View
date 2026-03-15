import { desc, eq } from "drizzle-orm"

import { conflicts as conflictsTable } from "@world-view/db"

import { conflictBySlugInputSchema, conflictListInputSchema } from "../schemas/conflicts"
import { seedConflicts } from "../seed"
import { createTRPCRouter, publicProcedure } from "../trpc"

export const conflictsRouter = createTRPCRouter({
  list: publicProcedure.input(conflictListInputSchema).query(async ({ ctx, input }) => {
    if (!ctx.db) {
      return seedConflicts.slice(0, input.limit)
    }

    return ctx.db.query.conflicts.findMany({
      limit: input.limit,
      orderBy: [desc(conflictsTable.lastUpdated)],
    })
  }),

  bySlug: publicProcedure.input(conflictBySlugInputSchema).query(async ({ ctx, input }) => {
    if (!ctx.db) {
      return seedConflicts.find((item) => item.slug === input.slug) ?? null
    }

    const row = await ctx.db.query.conflicts.findFirst({
      where: eq(conflictsTable.slug, input.slug),
    })

    return row ?? null
  }),
})
