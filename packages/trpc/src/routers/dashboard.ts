import { count } from "drizzle-orm"

import { conflicts as conflictsTable } from "@world-view/db"

import { createTRPCRouter, publicProcedure } from "../trpc"

export const dashboardRouter = createTRPCRouter({
  snapshot: publicProcedure.query(async ({ ctx }) => {
    const totalConflicts = ctx.db
      ? ((await ctx.db.select({ value: count() }).from(conflictsTable))[0]?.value ?? 0)
      : 2

    return {
      stats: [
        { label: "Active Conflicts", value: String(totalConflicts) },
        { label: "Avg Severity", value: "7.4" },
        { label: "Brent Crude", value: "$86.42" },
        { label: "UN Sessions This Week", value: "11" },
        { label: "News Events 24h", value: "327" },
      ],
      activeConflicts: ["Russia-Ukraine War", "Israel-Hamas / Regional Spillover"],
    }
  }),
})
