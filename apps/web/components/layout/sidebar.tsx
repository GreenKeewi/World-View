"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@world-view/ui"

const navItems = [
  { label: "Dashboard", href: "/" },
  { label: "Conflicts", href: "/conflicts" },
  { label: "Markets", href: "/markets" },
  { label: "Predictions", href: "/predictions" },
  { label: "News Feed", href: "/news" },
  { label: "Diplomacy & UN", href: "/diplomacy" },
  { label: "Deep Analysis", href: "/deep-analysis" },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside
      className="fixed top-0 left-0 flex h-screen flex-col border-r border-[#1e1e1e] bg-[#0d0d0d]"
      style={{ width: 220 }}
    >
      <div className="border-b border-[#1e1e1e] px-4 py-3">
        <h1 className="font-mono text-xs tracking-[0.22em] text-[#f0f0f0]">
          WORLD VIEW
        </h1>
      </div>

      <nav className="flex-1 py-2">
        {navItems.map((item) => {
          const active = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "mb-1 flex h-8 items-center px-3 text-[13px] text-[#bbb] transition-colors",
                "border-l-[3px] border-l-transparent hover:bg-[#1a1a1a] hover:text-[#f0f0f0]",
                active && "border-l-[#dc2626] bg-[#1a1a1a] text-[#f0f0f0]"
              )}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-[#1e1e1e] px-4 py-3 text-[11px] text-[#666]">
        <div className="mb-1 flex items-center gap-1 font-mono">
          <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-[#16a34a]" />
          <span>LIVE PIPELINE</span>
        </div>
        <div className="font-mono text-[10px]">Last sync: 4m ago</div>
      </div>
    </aside>
  )
}
