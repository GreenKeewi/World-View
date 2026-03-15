"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

type AlertTickerProps = {
  items: string[]
}

export function AlertTicker({ items }: AlertTickerProps) {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!trackRef.current || items.length === 0) {
      return
    }

    const tween = gsap.to(trackRef.current, {
      xPercent: -50,
      duration: 26,
      ease: "none",
      repeat: -1,
    })

    return () => {
      tween.kill()
    }
  }, [items])

  const joined = items.join("  •  ")

  return (
    <div className="overflow-hidden border border-[#3f0000] bg-[#1a0000] py-1 font-mono text-[12px] text-[#ef4444]">
      <div ref={trackRef} className="flex w-[200%]">
        <p className="w-1/2 shrink-0 px-4">{joined}</p>
        <p className="w-1/2 shrink-0 px-4">{joined}</p>
      </div>
    </div>
  )
}
