import { cn } from "../lib/utils"

type Escalation = "hot" | "escalating" | "stable" | "ceasefire"

const styles: Record<Escalation, string> = {
  hot: "border-[#7f1d1d] bg-[#3f0000] text-[#ef4444]",
  escalating: "border-[#92400e] bg-[#3f2a00] text-[#d97706]",
  stable: "border-[#14532d] bg-[#052e16] text-[#16a34a]",
  ceasefire: "border-[#3f3f46] bg-[#1f1f23] text-[#a1a1aa]",
}

export function EscalationBadge({ value }: { value: string }) {
  const normalized = (value ?? "").toLowerCase() as Escalation
  const safeValue: Escalation = normalized in styles ? normalized : "ceasefire"

  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wide",
        styles[safeValue]
      )}
    >
      {safeValue}
    </span>
  )
}
