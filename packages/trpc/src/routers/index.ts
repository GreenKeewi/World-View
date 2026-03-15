import { createTRPCRouter } from "../trpc"
import { conflictsRouter } from "./conflicts"
import { dashboardRouter } from "./dashboard"
import { newsRouter } from "./news"

export const appRouter = createTRPCRouter({
  conflicts: conflictsRouter,
  dashboard: dashboardRouter,
  news: newsRouter,
})

export type AppRouter = typeof appRouter
