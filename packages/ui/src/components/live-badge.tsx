import { cn } from "../lib/utils"

export function LiveBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-[#7f1d1d] bg-[#3f0000] px-2 py-0.5 font-mono text-[11px] font-medium text-[#ef4444]",
        "animate-[livePulse_2.2s_ease-in-out_infinite]",
        className
      )}
    >
      LIVE
    </span>
  )
}
