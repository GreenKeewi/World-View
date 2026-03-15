import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"

import * as schema from "./schema"

const connectionString = process.env.NEON_DATABASE_URL

const shouldUseDatabase = Boolean(connectionString)

const sql = shouldUseDatabase
  ? postgres(connectionString as string, {
      max: 1,
      prepare: false,
      ssl: "require",
    })
  : null

export const db = shouldUseDatabase && sql ? drizzle(sql, { schema }) : null

export function hasDatabase() {
  return db !== null
}
