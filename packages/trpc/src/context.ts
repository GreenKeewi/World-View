import { db } from "@world-view/db"

export type TRPCContext = {
  db: typeof db
  role: "public" | "editor"
}

export async function createTRPCContext(opts?: { role?: "public" | "editor" }): Promise<TRPCContext> {
  return {
    db,
    role: opts?.role ?? "public",
  }
}
