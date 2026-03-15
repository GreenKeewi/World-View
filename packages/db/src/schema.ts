import { relations } from "drizzle-orm"
import {
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
  doublePrecision,
} from "drizzle-orm/pg-core"

export const conflicts = pgTable("conflicts", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 256 }).notNull(),
  slug: varchar("slug", { length: 256 }).notNull().unique(),
  parties: text("parties").notNull(),
  region: varchar("region", { length: 120 }).notNull(),
  phase: varchar("phase", { length: 120 }).notNull(),
  escalation: varchar("escalation", { length: 40 }).notNull(),
  severity: doublePrecision("severity").notNull(),
  casualties: integer("casualties").notNull().default(0),
  lastUpdated: timestamp("last_updated", { withTimezone: true }).notNull().defaultNow(),
})

export const newsItems = pgTable("news_items", {
  id: serial("id").primaryKey(),
  conflictId: integer("conflict_id").references(() => conflicts.id),
  headline: text("headline").notNull(),
  summary: text("summary").notNull(),
  source: varchar("source", { length: 120 }).notNull(),
  url: text("url").notNull(),
  publishedAt: timestamp("published_at", { withTimezone: true }).notNull().defaultNow(),
})

export const marketAssets = pgTable("market_assets", {
  id: serial("id").primaryKey(),
  conflictId: integer("conflict_id").references(() => conflicts.id),
  ticker: varchar("ticker", { length: 30 }).notNull(),
  name: varchar("name", { length: 120 }).notNull(),
  reason: text("reason").notNull(),
  type: varchar("type", { length: 50 }).notNull(),
})

export const predictions = pgTable("predictions", {
  id: serial("id").primaryKey(),
  conflictId: integer("conflict_id").references(() => conflicts.id),
  question: text("question").notNull(),
  odds: doublePrecision("odds").notNull(),
  source: varchar("source", { length: 120 }).notNull(),
  confidence: doublePrecision("confidence").notNull(),
  outcome: varchar("outcome", { length: 60 }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
})

export const unSessions = pgTable("un_sessions", {
  id: serial("id").primaryKey(),
  conflictId: integer("conflict_id").references(() => conflicts.id),
  resolutionNum: varchar("resolution_num", { length: 30 }).notNull(),
  topic: text("topic").notNull(),
  votesFor: integer("votes_for").notNull(),
  votesAgainst: integer("votes_against").notNull(),
  status: varchar("status", { length: 50 }).notNull(),
  summary: text("summary").notNull(),
})

export const dipMeetings = pgTable("dip_meetings", {
  id: serial("id").primaryKey(),
  conflictId: integer("conflict_id").references(() => conflicts.id),
  title: varchar("title", { length: 200 }).notNull(),
  date: timestamp("date", { withTimezone: true }).notNull(),
  location: varchar("location", { length: 150 }).notNull(),
  parties: text("parties").notNull(),
  outcome: varchar("outcome", { length: 60 }).notNull(),
  summary: text("summary").notNull(),
})

export const sanctions = pgTable("sanctions", {
  id: serial("id").primaryKey(),
  country: varchar("country", { length: 120 }).notNull(),
  sanctionedBy: text("sanctioned_by").notNull(),
  restrictions: text("restrictions").notNull(),
  affectedSectors: text("affected_sectors").notNull(),
})

export const conflictsRelations = relations(conflicts, ({ many }) => ({
  newsItems: many(newsItems),
  marketAssets: many(marketAssets),
  predictions: many(predictions),
  unSessions: many(unSessions),
  dipMeetings: many(dipMeetings),
}))

export const newsItemsRelations = relations(newsItems, ({ one }) => ({
  conflict: one(conflicts, {
    fields: [newsItems.conflictId],
    references: [conflicts.id],
  }),
}))

export const marketAssetsRelations = relations(marketAssets, ({ one }) => ({
  conflict: one(conflicts, {
    fields: [marketAssets.conflictId],
    references: [conflicts.id],
  }),
}))

export const predictionsRelations = relations(predictions, ({ one }) => ({
  conflict: one(conflicts, {
    fields: [predictions.conflictId],
    references: [conflicts.id],
  }),
}))

export const unSessionsRelations = relations(unSessions, ({ one }) => ({
  conflict: one(conflicts, {
    fields: [unSessions.conflictId],
    references: [conflicts.id],
  }),
}))

export const dipMeetingsRelations = relations(dipMeetings, ({ one }) => ({
  conflict: one(conflicts, {
    fields: [dipMeetings.conflictId],
    references: [conflicts.id],
  }),
}))

export type Conflict = typeof conflicts.$inferSelect
export type NewsItem = typeof newsItems.$inferSelect
export type MarketAsset = typeof marketAssets.$inferSelect
export type Prediction = typeof predictions.$inferSelect
export type UnSession = typeof unSessions.$inferSelect
export type DipMeeting = typeof dipMeetings.$inferSelect
export type Sanction = typeof sanctions.$inferSelect
