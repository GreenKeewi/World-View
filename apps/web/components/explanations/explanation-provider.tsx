"use client"

import { HelpCircle, Undo2, X } from "lucide-react"
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"

import { getTopicById, type ExplanationTopic } from "@/lib/explanation-topics"
import { cn } from "@/lib/utils"

type ExplanationContextValue = {
  openTopic: (topicId: string) => void
  openCustomTopic: (topic: ExplanationTopic) => void
  close: () => void
}

const ExplanationContext = createContext<ExplanationContextValue | null>(null)

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false

  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  )
}

export function ExplanationProvider({ children }: { children: ReactNode }) {
  const [history, setHistory] = useState<ExplanationTopic[]>([])

  const current = history.at(-1)

  const openTopic = useCallback((topicId: string) => {
    const topic = getTopicById(topicId)
    setHistory((prev) => [...prev, topic])
  }, [])

  const openCustomTopic = useCallback((topic: ExplanationTopic) => {
    setHistory((prev) => [...prev, topic])
  }, [])

  const close = useCallback(() => setHistory([]), [])
  const goBack = useCallback(() => {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev))
  }, [])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.repeat ||
        isTypingTarget(event.target)
      ) {
        return
      }

      const withModifier = event.ctrlKey || event.metaKey
      const isQuestionMark =
        event.key === "?" || (event.key === "/" && event.shiftKey)

      if (withModifier && isQuestionMark) {
        event.preventDefault()
        openTopic("help-overview")
      }
    }

    window.addEventListener("keydown", onKeyDown)

    return () => window.removeEventListener("keydown", onKeyDown)
  }, [openTopic])

  const value = useMemo(
    () => ({
      openTopic,
      openCustomTopic,
      close,
    }),
    [close, openCustomTopic, openTopic]
  )

  return (
    <ExplanationContext.Provider value={value}>
      {children}

      {current ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            aria-label="Close explanation modal"
            className="absolute inset-0 bg-black/65"
            onClick={close}
          />

          <section
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            className="relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-[#1e1e1e] bg-[#0f0f0f] p-4 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#1e1e1e] pb-3">
              <div className="min-w-0">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#666] uppercase">
                  Explanation
                </p>
                <h3 className="truncate text-base text-[#f0f0f0]">
                  {current.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goBack}
                  disabled={history.length < 2}
                  className={cn(
                    "inline-flex items-center gap-1 border border-[#1e1e1e] px-2 py-1 text-[11px]",
                    history.length < 2
                      ? "cursor-not-allowed text-[#555]"
                      : "text-[#bbb] hover:bg-[#1a1a1a] hover:text-[#f0f0f0]"
                  )}
                >
                  <Undo2 className="size-3" />
                  Back
                </button>
                <button
                  type="button"
                  onClick={close}
                  className="inline-flex items-center gap-1 border border-[#1e1e1e] px-2 py-1 text-[11px] text-[#bbb] hover:bg-[#1a1a1a] hover:text-[#f0f0f0]"
                >
                  <X className="size-3" />
                  Close
                </button>
              </div>
            </div>

            <p className="text-[13px] text-[#ddd]">{current.summary}</p>

            {current.details?.length ? (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-[12px] text-[#aaa]">
                {current.details.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}

            {current.sourceUrl ? (
              <div className="mt-4 border border-[#1e1e1e] bg-[#141414] p-3">
                <p className="mb-2 font-mono text-[11px] text-[#777]">Source</p>
                <a
                  href={current.sourceUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[12px] text-[#3b82f6] hover:underline"
                >
                  Open original link ↗
                </a>
              </div>
            ) : null}

            <div className="mt-4 border-t border-[#1e1e1e] pt-3">
              <p className="mb-2 font-mono text-[11px] tracking-[0.14em] text-[#666] uppercase">
                Related topics
              </p>
              <div className="flex flex-wrap gap-2">
                {(current.related?.length
                  ? current.related
                  : ["help-overview"]
                ).map((relatedId) => {
                  const related = getTopicById(relatedId)

                  return (
                    <button
                      key={related.id}
                      type="button"
                      onClick={() => openTopic(related.id)}
                      className="inline-flex items-center gap-1 border border-[#1e1e1e] bg-[#141414] px-2 py-1 text-[11px] text-[#bbb] hover:bg-[#1a1a1a] hover:text-[#f0f0f0]"
                    >
                      <HelpCircle className="size-3" />
                      {related.title}
                    </button>
                  )
                })}
              </div>
            </div>
          </section>
        </div>
      ) : null}
    </ExplanationContext.Provider>
  )
}

export function useExplanation() {
  const value = useContext(ExplanationContext)

  if (!value) {
    throw new Error("useExplanation must be used inside ExplanationProvider")
  }

  return value
}
