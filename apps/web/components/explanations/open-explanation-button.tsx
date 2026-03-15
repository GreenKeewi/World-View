"use client"

import { Info } from "lucide-react"

import { type ExplanationTopic } from "@/lib/explanation-topics"
import { cn } from "@/lib/utils"

import { useExplanation } from "./explanation-provider"

type OpenExplanationButtonProps = {
  topicId?: string
  customTopic?: ExplanationTopic
  className?: string
  label?: string
}

export function OpenExplanationButton({
  topicId,
  customTopic,
  className,
  label = "Open explanation",
}: OpenExplanationButtonProps) {
  const { openCustomTopic, openTopic } = useExplanation()

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={(event) => {
        event.preventDefault()
        event.stopPropagation()

        if (customTopic) {
          openCustomTopic(customTopic)
          return
        }

        openTopic(topicId ?? "help-overview")
      }}
      className={cn(
        "inline-flex h-5 w-5 items-center justify-center border border-[#1e1e1e] bg-[#141414] text-[#888] hover:bg-[#1a1a1a] hover:text-[#f0f0f0]",
        className
      )}
    >
      <Info className="size-3" />
    </button>
  )
}
