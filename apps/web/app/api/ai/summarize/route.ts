import { anthropic } from "@ai-sdk/anthropic"
import { streamText } from "ai"

export const maxDuration = 30

export async function POST(req: Request) {
  const body = (await req.json()) as { headline?: string; context?: string }

  const headline = body.headline?.trim() ?? ""
  const context = body.context?.trim() ?? ""

  if (!headline) {
    return Response.json({ error: "headline is required" }, { status: 400 })
  }

  const model = process.env.WORLD_VIEW_AI_MODEL ?? "claude-sonnet-4-20250514"

  const result = streamText({
    model: anthropic(model),
    system:
      "You are a geopolitical intelligence analyst. Produce concise, investor-facing summaries with neutral language.",
    prompt: `Headline: ${headline}\nContext: ${context}\n\nWrite a 2-3 sentence market-relevant summary.`,
  })

  return result.toTextStreamResponse()
}
