import { SectionLabel } from "@world-view/ui"

import { CustomTopicTrigger } from "@/components/explanations/custom-topic-trigger"
import { OpenExplanationButton } from "@/components/explanations/open-explanation-button"
import { diplomacySnapshot } from "@/lib/mock-data"

export default function DiplomacyPage() {
  return (
    <div className="space-y-3">
      <section className="border border-[#1e1e1e] bg-[#111111] p-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <SectionLabel label="MEETING GRID" className="mb-0" />
          <OpenExplanationButton
            topicId="diplomacy-track"
            label="Explain meeting grid"
          />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {diplomacySnapshot.map((item) => (
            <CustomTopicTrigger
              key={item.id}
              topic={{
                id: `diplomacy-meeting-${item.id}`,
                title: item.title,
                summary: item.detail,
                details: [`Outcome: ${item.outcome}`],
                related: [
                  "diplomacy-track",
                  "scenario-analysis",
                  "news-summary",
                ],
              }}
              className="border border-[#1e1e1e] bg-[#161616] p-3 hover:bg-[#1a1a1a]"
            >
              <h3 className="text-[13px] text-[#f0f0f0]">{item.title}</h3>
              <p className="mt-1 text-[12px] text-[#888]">{item.detail}</p>
            </CustomTopicTrigger>
          ))}
        </div>
      </section>

      <section className="border border-[#1e1e1e] bg-[#111111] p-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <SectionLabel label="UN SECURITY COUNCIL" className="mb-0" />
          <OpenExplanationButton
            topicId="diplomacy-track"
            label="Explain UN security council"
          />
        </div>
        <table className="min-w-full text-[12px]">
          <thead>
            <tr className="font-mono text-[#666]">
              <th className="border-b border-[#1e1e1e] px-2 py-2 text-left">
                Resolution
              </th>
              <th className="border-b border-[#1e1e1e] px-2 py-2 text-left">
                Topic
              </th>
              <th className="border-b border-[#1e1e1e] px-2 py-2 text-left">
                Votes
              </th>
              <th className="border-b border-[#1e1e1e] px-2 py-2 text-left">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border-b border-[#1e1e1e] px-2 py-2">2921</td>
              <td className="border-b border-[#1e1e1e] px-2 py-2">
                Maritime corridor protection
              </td>
              <td className="border-b border-[#1e1e1e] px-2 py-2 font-mono">
                11-3-1
              </td>
              <td className="border-b border-[#1e1e1e] px-2 py-2 text-[#d97706]">
                Pending
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="border border-[#1e1e1e] bg-[#111111] p-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <SectionLabel label="SANCTIONS LOG" className="mb-0" />
          <OpenExplanationButton
            topicId="diplomacy-track"
            label="Explain sanctions log"
          />
        </div>
        <div className="text-[12px] text-[#888]">
          Region filters and expandable sanction details will be wired from tRPC
          in the next pass.
        </div>
      </section>
    </div>
  )
}
