import { SectionLabel } from "@world-view/ui"

import { OpenExplanationButton } from "@/components/explanations/open-explanation-button"

export default function PredictionsPage() {
  return (
    <section className="space-y-3">
      <article className="border border-[#1e1e1e] bg-[#111111] p-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <SectionLabel label="PREDICTIONS" className="mb-0" />
          <OpenExplanationButton
            topicId="prediction-market"
            label="Explain predictions page"
          />
        </div>
        <p className="text-[12px] text-[#888]">
          Polymarket ingest and personal prediction log are staged for milestone
          2, per implementation order.
        </p>
      </article>
    </section>
  )
}
