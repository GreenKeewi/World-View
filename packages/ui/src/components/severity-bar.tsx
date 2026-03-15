import { cn } from "../lib/utils"

function getSeverityColor(severity: number) {
  if (severity >= 8) return "bg-[#dc2626]"
  if (severity >= 5) return "bg-[#d97706]"
  return "bg-[#16a34a]"
}

export function SeverityBar({ severity }: { severity: number }) {
  const value = Math.max(1, Math.min(10, severity))
  const width = `${value * 10}%`

  return (
    <div className="flex min-w-23 flex-col gap-1">
      <span className="font-mono text-[12px] text-[#f0f0f0]">
        {value.toFixed(1)}
      </span>
      <div className="h-1.5 w-full bg-[#1a1a1a]">
        <div
          className={cn("h-full", getSeverityColor(value))}
          style={{ width }}
        />
      </div>
    </div>
  )
}
