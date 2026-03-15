import type { ReactNode } from "react"

import { Sidebar } from "./sidebar"
import { TopBar } from "./topbar"

type AppShellProps = {
  title: string
  children: ReactNode
}

export function AppShell({ title, children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f0f0f0]">
      <Sidebar />
      <div className="min-h-screen" style={{ marginLeft: 220 }}>
        <TopBar title={title} />
        <main className="p-4">{children}</main>
      </div>
    </div>
  )
}
