import { initTRPC, TRPCError } from "@trpc/server"

import type { TRPCContext } from "./context"

const t = initTRPC.context<TRPCContext>().create()

export const createTRPCRouter = t.router
export const publicProcedure = t.procedure
export const createCallerFactory = t.createCallerFactory

export const editorProcedure = t.procedure.use(async ({ ctx, next }) => {
  if (ctx.role !== "editor") {
    throw new TRPCError({ code: "UNAUTHORIZED", message: "Editor role required" })
  }

  return next()
})
