import { desc } from "drizzle-orm"

import { newsItems } from "@world-view/db"

import { newsListInputSchema } from "../schemas/news"
import { seedNews } from "../seed"
import { createTRPCRouter, publicProcedure } from "../trpc"

export const newsRouter = createTRPCRouter({
  list: publicProcedure.input(newsListInputSchema).query(async ({ ctx, input }) => {
    if (!ctx.db) {
      return seedNews.slice(0, input.limit)
    }

    return ctx.db.query.newsItems.findMany({
      limit: input.limit,
      orderBy: [desc(newsItems.publishedAt)],
    })
  }),
})
