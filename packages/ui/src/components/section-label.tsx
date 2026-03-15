import { cn } from "../lib/utils"

type SectionLabelProps = {
  label: string
  className?: string
}

export function SectionLabel({ label, className }: SectionLabelProps) {
  return (
    <div className={cn("mb-2 flex items-center gap-2", className)}>
      <span className="font-mono text-[11px] tracking-[0.18em] text-[#555]">{label}</span>
      <div className="h-px flex-1 bg-[#1e1e1e]" />
    </div>
  )
}
