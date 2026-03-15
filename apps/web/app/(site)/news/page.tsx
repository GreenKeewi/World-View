import { LiveBadge, SectionLabel } from "@world-view/ui"

import { NewsItemTrigger } from "@/components/explanations/news-item-trigger"
import { OpenExplanationButton } from "@/components/explanations/open-explanation-button"
import { getServerCaller } from "@/lib/trpc/server"

export default async function NewsPage() {
  const caller = await getServerCaller()
  const newsPreview = await caller.news.list({ limit: 20 })

  return (
    <section className="grid grid-cols-10 gap-3">
      <article className="col-span-7 border border-[#1e1e1e] bg-[#111111] p-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <SectionLabel label="CHRONOLOGICAL FEED" className="mb-0" />
          <OpenExplanationButton
            topicId="news-summary"
            label="Explain chronological feed"
          />
        </div>
        <div className="mb-3 flex flex-wrap gap-2 text-[11px]">
          <button className="rounded border border-[#1e1e1e] bg-[#1a1a1a] px-2 py-1 font-mono text-[#f0f0f0]">
            All
          </button>
          <button className="rounded border border-[#1e1e1e] px-2 py-1 font-mono text-[#888]">
            Europe
          </button>
          <button className="rounded border border-[#1e1e1e] px-2 py-1 font-mono text-[#888]">
            Middle East
          </button>
        </div>
        <div className="space-y-2">
          {newsPreview.map((item) => (
            <NewsItemTrigger key={item.id} item={item} />
          ))}
        </div>
      </article>

      <aside className="col-span-3 border border-[#1e1e1e] bg-[#111111] p-3">
        <div className="mb-2 flex items-center justify-between">
          <SectionLabel label="BREAKING" className="mb-0 w-full" />
          <OpenExplanationButton
            topicId="source-credibility"
            label="Explain breaking news"
            className="mr-2"
          />
          <LiveBadge className="ml-2" />
        </div>
        <div className="space-y-2">
          {newsPreview.slice(0, 3).map((item) => (
            <NewsItemTrigger key={item.id} item={item} compact />
          ))}
        </div>
      </aside>
    </section>
  )
}
