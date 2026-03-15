"use client"

import type { MouseEvent } from "react"

import type { ExplanationTopic } from "@/lib/explanation-topics"
import { cn } from "@/lib/utils"

import { useExplanation } from "./explanation-provider"

type NewsLikeItem = {
  id: number
  headline: string
  summary: string
  source: string
  url: string
  publishedAt: string | Date
}

type NewsItemTriggerProps = {
  item: NewsLikeItem
  compact?: boolean
  className?: string
}

function formatPublishedAt(publishedAt: string | Date) {
  const date = new Date(publishedAt)

  if (Number.isNaN(date.getTime())) {
    return String(publishedAt)
  }

  const year = date.getUTCFullYear()
  const month = String(date.getUTCMonth() + 1).padStart(2, "0")
  const day = String(date.getUTCDate()).padStart(2, "0")
  const hours = String(date.getUTCHours()).padStart(2, "0")
  const minutes = String(date.getUTCMinutes()).padStart(2, "0")
  const seconds = String(date.getUTCSeconds()).padStart(2, "0")

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds} UTC`
}

function toTopic(item: NewsLikeItem): ExplanationTopic {
  return {
    id: `news-${item.id}`,
    title: item.headline,
    summary: item.summary,
    details: [
      `${item.source} · ${formatPublishedAt(item.publishedAt)}`,
      "Tip: Ctrl/Cmd + click opens the source directly.",
    ],
    sourceUrl: item.url,
    related: ["news-summary", "source-credibility", "scenario-analysis"],
  }
}

export function NewsItemTrigger({
  item,
  compact = false,
  className,
}: NewsItemTriggerProps) {
  const { openCustomTopic } = useExplanation()

  function onClick(event: MouseEvent<HTMLButtonElement>) {
    if (event.ctrlKey || event.metaKey) {
      window.open(item.url, "_blank", "noopener,noreferrer")
      return
    }

    openCustomTopic(toTopic(item))
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "w-full border border-[#1e1e1e] bg-[#161616] p-2 text-left text-[12px] hover:bg-[#1a1a1a]",
          className
        )}
      >
        <p className="text-[#f0f0f0]">{item.headline}</p>
        <p className="mt-1 font-mono text-[11px] text-[#666]">
          {formatPublishedAt(item.publishedAt)}
        </p>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full border border-[#1e1e1e] bg-[#161616] p-3 text-left hover:bg-[#1a1a1a]",
        className
      )}
    >
      <p className="mb-1 inline-flex rounded border border-[#1e1e1e] px-1.5 py-0.5 font-mono text-[10px] text-[#888]">
        NEWS
      </p>
      <h3 className="text-[13px] text-[#f0f0f0]">{item.headline}</h3>
      <p className="mt-2 text-[12px] text-[#aaa]">{item.summary}</p>
      <p className="mt-2 font-mono text-[11px] text-[#666]">
        {item.source} · {formatPublishedAt(item.publishedAt)} · Click for
        summary ↗
      </p>
    </button>
  )
}
