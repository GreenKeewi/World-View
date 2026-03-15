export type { AppRouter } from "./routers"
export { appRouter } from "./routers"
export { createTRPCContext } from "./context"
export { createCallerFactory } from "./trpc"

import { appRouter } from "./routers"
import { createCallerFactory } from "./trpc"

export const createAppCaller = createCallerFactory(appRouter)
