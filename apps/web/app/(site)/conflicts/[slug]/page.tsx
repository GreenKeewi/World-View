import { notFound } from "next/navigation"

import { CustomTopicTrigger } from "@/components/explanations/custom-topic-trigger"
import { NewsItemTrigger } from "@/components/explanations/news-item-trigger"
import { OpenExplanationButton } from "@/components/explanations/open-explanation-button"
import { getServerCaller } from "@/lib/trpc/server"
import { EscalationBadge, SectionLabel, SeverityBar } from "@world-view/ui"

type ConflictDetailPageProps = {
  params: Promise<{ slug: string }>
}

export default async function ConflictDetailPage({
  params,
}: ConflictDetailPageProps) {
  const { slug } = await params
  const caller = await getServerCaller()
  const [conflict, newsPreview] = await Promise.all([
    caller.conflicts.bySlug({ slug }),
    caller.news.list({ limit: 6 }),
  ])

  if (!conflict) {
    notFound()
  }

  return (
    <section className="grid grid-cols-10 gap-3">
      <article className="col-span-4 border border-[#1e1e1e] bg-[#111111] p-3">
        <SectionLabel label="OVERVIEW" />
        <h3 className="mb-2 text-base text-[#f0f0f0]">{conflict.name}</h3>
        <div className="mb-3 flex items-center gap-2">
          <EscalationBadge value={conflict.escalation} />
          <OpenExplanationButton
            topicId="escalation-index"
            label="Explain escalation index"
          />
          <SeverityBar severity={conflict.severity} />
          <OpenExplanationButton
            topicId="severity-score"
            label="Explain severity score"
          />
        </div>
        <dl className="space-y-1 text-[12px]">
          <div className="flex justify-between gap-2 border-b border-[#1e1e1e] py-1">
            <dt className="text-[#777]">Parties</dt>
            <dd className="max-w-[60%] text-right text-[#f0f0f0]">
              {conflict.parties}
            </dd>
          </div>
          <div className="flex justify-between gap-2 border-b border-[#1e1e1e] py-1">
            <dt className="text-[#777]">Region</dt>
            <dd className="text-[#f0f0f0]">{conflict.region}</dd>
          </div>
          <div className="flex justify-between gap-2 border-b border-[#1e1e1e] py-1">
            <dt className="text-[#777]">Phase</dt>
            <dd className="text-[#f0f0f0]">{conflict.phase}</dd>
          </div>
        </dl>
      </article>

      <article className="col-span-3 border border-[#1e1e1e] bg-[#111111] p-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <SectionLabel label="LIVE NEWS" className="mb-0" />
          <OpenExplanationButton
            topicId="news-summary"
            label="Explain live news"
          />
        </div>
        <div className="space-y-2">
          {newsPreview.map((item) => (
            <NewsItemTrigger key={item.id} item={item} compact />
          ))}
        </div>
      </article>

      <article className="col-span-3 border border-[#1e1e1e] bg-[#111111] p-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <SectionLabel label="MARKET + SCENARIOS" className="mb-0" />
          <OpenExplanationButton
            topicId="scenario-analysis"
            label="Explain scenario analysis"
          />
        </div>
        <CustomTopicTrigger
          topic={{
            id: `market-sensitivity-${conflict.slug}`,
            title: `${conflict.name} · Market sensitivity`,
            summary:
              "Energy and freight assets are currently sensitive to disruption headlines in this conflict.",
            related: ["market-pulse", "severity-score", "scenario-analysis"],
          }}
          className="mb-2 w-full border border-[#1e1e1e] p-2 text-[12px] text-[#f0f0f0] hover:bg-[#1a1a1a]"
        >
          Brent Crude sensitivity elevated on disruption headlines.
        </CustomTopicTrigger>
        <div className="space-y-2 text-[12px]">
          <CustomTopicTrigger
            topic={{
              id: `scenario-best-${conflict.slug}`,
              title: `${conflict.name} · Best Case`,
              summary:
                "Backchannel talks reduce incident pace and headline volatility.",
              related: ["scenario-analysis", "diplomacy-track", "market-pulse"],
            }}
            className="w-full border-l-2 border-[#16a34a] bg-[#161616] p-2 hover:bg-[#1a1a1a]"
          >
            Best: Backchannel talks reduce incident pace.
          </CustomTopicTrigger>
          <CustomTopicTrigger
            topic={{
              id: `scenario-base-${conflict.slug}`,
              title: `${conflict.name} · Base Case`,
              summary:
                "Attritional cycle persists through the quarter with episodic shocks.",
              related: ["scenario-analysis", "severity-score", "market-pulse"],
            }}
            className="w-full border-l-2 border-[#d97706] bg-[#161616] p-2 hover:bg-[#1a1a1a]"
          >
            Base: Attritional cycle persists through quarter.
          </CustomTopicTrigger>
          <CustomTopicTrigger
            topic={{
              id: `scenario-worst-${conflict.slug}`,
              title: `${conflict.name} · Worst Case`,
              summary:
                "Cross-border expansion produces broader dislocation in energy and freight.",
              related: [
                "scenario-analysis",
                "escalation-index",
                "market-pulse",
              ],
            }}
            className="w-full border-l-2 border-[#dc2626] bg-[#161616] p-2 hover:bg-[#1a1a1a]"
          >
            Worst: Cross-border expansion shocks energy and freight.
          </CustomTopicTrigger>
        </div>
      </article>
    </section>
  )
}
