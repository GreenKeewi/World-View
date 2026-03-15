import Link from "next/link"

import { OpenExplanationButton } from "@/components/explanations/open-explanation-button"
import { getServerCaller } from "@/lib/trpc/server"
import { EscalationBadge, SectionLabel, SeverityBar } from "@world-view/ui"

export default async function ConflictsPage() {
  const caller = await getServerCaller()
  const conflicts = await caller.conflicts.list({ limit: 100 })

  return (
    <section className="border border-[#1e1e1e] bg-[#111111] p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <SectionLabel label="ACTIVE CONFLICTS" className="mb-0" />
        <OpenExplanationButton
          topicId="scenario-analysis"
          label="Explain active conflicts table"
        />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-left text-[12px]">
          <thead className="font-mono text-[#666]">
            <tr>
              <th className="border-b border-[#1e1e1e] px-2 py-2">Conflict</th>
              <th className="border-b border-[#1e1e1e] px-2 py-2">Parties</th>
              <th className="border-b border-[#1e1e1e] px-2 py-2">Region</th>
              <th className="border-b border-[#1e1e1e] px-2 py-2">Phase</th>
              <th className="border-b border-[#1e1e1e] px-2 py-2">
                Escalation
              </th>
              <th className="border-b border-[#1e1e1e] px-2 py-2">Severity</th>
              <th className="border-b border-[#1e1e1e] px-2 py-2">
                Casualties
              </th>
              <th className="border-b border-[#1e1e1e] px-2 py-2">
                Last Updated
              </th>
            </tr>
          </thead>
          <tbody>
            {conflicts.map((conflict) => (
              <tr
                key={conflict.id}
                className="border-b border-[#1a1a1a] hover:bg-[#1a1a1a]"
              >
                <td className="px-2 py-2">
                  <div className="inline-flex w-full items-center justify-between gap-2">
                    <Link
                      href={`/conflicts/${conflict.slug}`}
                      className="inline-flex flex-1 items-center justify-between gap-2"
                    >
                      <span>{conflict.name}</span>
                      <span className="text-[#666]">→</span>
                    </Link>
                    <OpenExplanationButton
                      customTopic={{
                        id: `conflict-row-${conflict.id}`,
                        title: conflict.name,
                        summary: `${conflict.name} is currently ${conflict.escalation.toLowerCase()} with severity ${conflict.severity.toFixed(1)}.`,
                        details: [
                          `Phase: ${conflict.phase}`,
                          `Region: ${conflict.region}`,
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
                </td>
                <td className="px-2 py-2 text-[#888]">{conflict.parties}</td>
                <td className="px-2 py-2 text-[#888]">{conflict.region}</td>
                <td className="px-2 py-2 text-[#888]">{conflict.phase}</td>
                <td className="px-2 py-2">
                  <EscalationBadge value={conflict.escalation} />
                  <OpenExplanationButton
                    topicId="escalation-index"
                    className="ml-2"
                    label="Explain escalation"
                  />
                </td>
                <td className="px-2 py-2">
                  <SeverityBar severity={conflict.severity} />
                  <OpenExplanationButton
                    topicId="severity-score"
                    className="ml-2"
                    label="Explain severity"
                  />
                </td>
                <td className="px-2 py-2 font-mono text-[#888]">
                  {conflict.casualties.toLocaleString()}
                </td>
                <td className="px-2 py-2 font-mono text-[#888]">
                  {new Date(conflict.lastUpdated).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
