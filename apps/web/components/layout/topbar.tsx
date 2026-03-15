import { LiveBadge } from "@world-view/ui"

type TopBarProps = {
  title: string
}

export function TopBar({ title }: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-12 items-center justify-between border-b border-[#1e1e1e] bg-[#0a0a0a] px-4">
      <h2 className="text-sm font-medium tracking-wide text-[#f0f0f0]">{title}</h2>
      <LiveBadge />
    </header>
  )
}
