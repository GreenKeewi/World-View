import { SectionLabel } from "@world-view/ui"

import { OpenExplanationButton } from "@/components/explanations/open-explanation-button"

export default function DeepAnalysisPage() {
  return (
    <section className="border border-[#1e1e1e] bg-[#111111] p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <SectionLabel label="DEEP ANALYSIS" className="mb-0" />
        <OpenExplanationButton
          topicId="scenario-analysis"
          label="Explain deep analysis"
        />
      </div>
      <p className="text-[12px] text-[#888]">
        Long-form conflict analysis with streamed AI scenario narratives will be
        connected in the AI phase.
      </p>
    </section>
  )
}
