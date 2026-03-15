import { SectionLabel } from "@world-view/ui"

import { OpenExplanationButton } from "@/components/explanations/open-explanation-button"

export default function MarketsPage() {
  return (
    <section className="space-y-3">
      <article className="border border-[#1e1e1e] bg-[#111111] p-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <SectionLabel label="MARKETS" className="mb-0" />
          <OpenExplanationButton
            topicId="market-pulse"
            label="Explain markets page"
          />
        </div>
        <p className="text-[12px] text-[#888]">
          TradingView embeds and conflict-to-asset map are staged for milestone
          2 after core data routes are finalized.
        </p>
      </article>
    </section>
  )
}
