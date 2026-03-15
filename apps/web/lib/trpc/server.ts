import { createAppCaller, createTRPCContext } from "@world-view/trpc"

export async function getServerCaller() {
  const ctx = await createTRPCContext()
  return createAppCaller(ctx)
}
