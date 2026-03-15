import { ArrowRight, ArrowUpRight } from "lucide-react"
import Link from "next/link"

import { AlertTicker } from "@/components/dashboard/alert-ticker"
import { NewsItemTrigger } from "@/components/explanations/news-item-trigger"
import { OpenExplanationButton } from "@/components/explanations/open-explanation-button"
import {
  diplomacySnapshot,
  marketPulse,
  polymarketSnapshot,
} from "@/lib/mock-data"
import { getServerCaller } from "@/lib/trpc/server"
import { EscalationBadge, SectionLabel, SeverityBar } from "@world-view/ui"

export default async function DashboardPage() {
  const caller = await getServerCaller()
  const [conflicts, newsItems, dashboardSnapshot] = await Promise.all([
    caller.conflicts.list({ limit: 20 }),
    caller.news.list({ limit: 5 }),
    caller.dashboard.snapshot(),
  ])

  return (
    <div className="space-y-3">
      <AlertTicker items={conflicts.map((c) => c.name)} />

      <section className="grid grid-cols-5 gap-3">
        {dashboardSnapshot.stats.map((stat) => (
          <div
            key={stat.label}
            className="border border-[#1e1e1e] bg-[#111111] p-3"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#666] uppercase">
                {stat.label}
              </p>
              <OpenExplanationButton
                topicId="help-overview"
                label={`Explain ${stat.label}`}
              />
            </div>
            <p className="mt-1 font-mono text-xl text-[#f0f0f0]">
              {stat.value}
            </p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-10 gap-3">
        <article className="col-span-4 border border-[#1e1e1e] bg-[#111111] p-3">
          <SectionLabel label="CONFLICT MATRIX" />
          <div className="space-y-2">
            {conflicts.map((conflict) => (
              <div key={conflict.id} className="flex items-center gap-2">
                <Link
                  href={`/conflicts/${conflict.slug}`}
                  className="flex flex-1 items-center gap-2 border border-transparent p-2 transition hover:cursor-pointer hover:border-[#1e1e1e] hover:bg-[#1a1a1a]"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] text-[#f0f0f0]">
                      {conflict.name}
                    </p>
                    <p className="font-mono text-[11px] text-[#777]">
                      {conflict.region}
                    </p>
                  </div>
                  <EscalationBadge value={conflict.escalation} />
                  <SeverityBar severity={conflict.severity} />
                  <span className="flex items-center gap-1 font-mono text-[11px] text-[#888]">
                    +0.0
                    <ArrowRight className="size-3" />
                  </span>
                </Link>
                <OpenExplanationButton
                  customTopic={{
                    id: `conflict-matrix-${conflict.id}`,
                    title: conflict.name,
                    summary: `${conflict.name} is currently in ${conflict.phase.toLowerCase()} phase with a ${conflict.escalation.toLowerCase()} escalation state and severity ${conflict.severity.toFixed(1)}.`,
                    details: [
                      `Region: ${conflict.region}`,
                      `Parties: ${conflict.parties}`,
                      `Last updated: ${new Date(conflict.lastUpdated).toLocaleString()}`,
                    ],
                    related: [
                      "escalation-index",
                      "severity-score",
                      "scenario-analysis",
                    ],
                  }}
                  label={`Explain ${conflict.name}`}
                />
              </div>
            ))}
          </div>
        </article>

        <article className="col-span-3 border border-[#1e1e1e] bg-[#111111] p-3">
          <SectionLabel label="LIVE NEWS PREVIEW" />
          <div className="space-y-2">
            {newsItems.map((item) => (
              <NewsItemTrigger
                key={item.id}
                item={item}
                className="border border-transparent p-2 hover:border-[#1e1e1e]"
              />
            ))}
          </div>
        </article>

        <article className="col-span-3 border border-[#1e1e1e] bg-[#111111] p-3">
          <SectionLabel label="DIPLOMACY SNAPSHOT" />
          <div className="space-y-2">
            {diplomacySnapshot.map((item) => (
              <div key={item.id} className="flex items-start gap-2">
                <Link
                  href="/diplomacy"
                  className="block flex-1 border border-transparent p-2 hover:bg-[#1a1a1a]"
                >
                  <p className="text-[13px] text-[#f0f0f0]">{item.title}</p>
                  <p className="mt-1 font-mono text-[11px] text-[#888]">
                    {item.detail}
                  </p>
                </Link>
                <OpenExplanationButton
                  customTopic={{
                    id: `diplomacy-snapshot-${item.id}`,
                    title: item.title,
                    summary: item.detail,
                    details: [`Status: ${item.outcome}`],
                    related: [
                      "diplomacy-track",
                      "scenario-analysis",
                      "news-summary",
                    ],
                  }}
                  label={`Explain ${item.title}`}
                />
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="grid grid-cols-2 gap-3">
        <article className="border border-[#1e1e1e] bg-[#111111] p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <SectionLabel label="MARKET PULSE" className="mb-0" />
            <OpenExplanationButton
              topicId="market-pulse"
              label="Explain market pulse"
            />
          </div>
          <div className="mb-3 flex flex-wrap gap-2 font-mono text-[12px] text-[#bbb]">
            {marketPulse.map((m) => (
              <span
                key={m.ticker}
                className="inline-flex items-center gap-1 border border-[#1e1e1e] bg-[#161616] px-2 py-1"
              >
                <span className="hover:text-[#f0f0f0]">
                  {m.ticker} {m.value}{" "}
                  <span className="text-[#d97706]">{m.delta}</span>
                </span>
                <OpenExplanationButton
                  customTopic={{
                    id: `market-chip-${m.ticker}`,
                    title: `${m.ticker} market move`,
                    summary: `${m.ticker} is currently at ${m.value} (${m.delta}) in the conflict-sensitive basket.`,
                    related: [
                      "market-pulse",
                      "severity-score",
                      "scenario-analysis",
                    ],
                  }}
                  label={`Explain ${m.ticker}`}
                  className="h-4 w-4"
                />
              </span>
            ))}
          </div>
          <p className="font-mono text-[11px] text-[#d97706]">
            Conflict-alert linkage elevated in freight, energy, and defense
            baskets.
          </p>
        </article>

        <article className="border border-[#1e1e1e] bg-[#111111] p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <SectionLabel label="PREDICTION MARKET" className="mb-0" />
            <OpenExplanationButton
              topicId="prediction-market"
              label="Explain prediction market"
            />
          </div>
          <div className="space-y-2">
            {polymarketSnapshot.map((item) => (
              <div key={item.id} className="flex items-start gap-2">
                <Link
                  href="/predictions"
                  className="flex flex-1 items-start justify-between gap-2 border border-transparent p-2 hover:bg-[#1a1a1a]"
                >
                  <div>
                    <p className="text-[13px] text-[#f0f0f0]">
                      {item.question}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#666]">
                      Last checked {item.checked}
                    </p>
                  </div>
                  <span className="font-mono text-[#3b82f6]">{item.odds}</span>
                </Link>
                <OpenExplanationButton
                  customTopic={{
                    id: `prediction-${item.id}`,
                    title: item.question,
                    summary: `Current implied probability: ${item.odds}. Last checked ${item.checked}.`,
                    related: [
                      "prediction-market",
                      "news-summary",
                      "scenario-analysis",
                    ],
                  }}
                  label={`Explain prediction ${item.id}`}
                />
              </div>
            ))}
          </div>
          <Link
            href="/predictions"
            className="mt-2 inline-flex items-center gap-1 text-[12px] text-[#888] hover:underline"
          >
            Open full board <ArrowUpRight className="size-3" />
          </Link>
        </article>
      </section>
    </div>
  )
}
