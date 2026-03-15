"use client"

import type { ReactNode } from "react"

import type { ExplanationTopic } from "@/lib/explanation-topics"
import { cn } from "@/lib/utils"

import { useExplanation } from "./explanation-provider"

type CustomTopicTriggerProps = {
  topic: ExplanationTopic
  className?: string
  children: ReactNode
}

export function CustomTopicTrigger({
  topic,
  className,
  children,
}: CustomTopicTriggerProps) {
  const { openCustomTopic } = useExplanation()

  return (
    <button
      type="button"
      onClick={() => openCustomTopic(topic)}
      className={cn(className, "text-left")}
    >
      {children}
    </button>
  )
}
