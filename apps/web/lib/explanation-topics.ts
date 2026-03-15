export type ExplanationTopic = {
  id: string
  title: string
  summary: string
  details?: string[]
  related?: string[]
  sourceUrl?: string
}

const baseTopics: Record<string, ExplanationTopic> = {
  "help-overview": {
    id: "help-overview",
    title: "Help & Explanations",
    summary:
      "This dashboard is fully explainable. Click info badges or cards to open context, definitions, and related topics.",
    details: [
      "Keyboard shortcut: Ctrl + ? (or Cmd + ? on macOS) opens this help from anywhere.",
      "Inside each modal, use Related Topics for wiki-style navigation.",
      "Esc closes the modal. The Back button returns to the previous explanation.",
    ],
    related: [
      "escalation-index",
      "severity-score",
      "scenario-analysis",
      "news-summary",
    ],
  },
  "escalation-index": {
    id: "escalation-index",
    title: "Escalation Index",
    summary:
      "Escalation tracks how quickly a conflict is intensifying based on kinetic activity, rhetoric, and cross-border risk.",
    details: [
      "Hot means acute activity with elevated spillover risk.",
      "Escalating indicates worsening tempo and unresolved diplomatic constraints.",
      "Stable and Ceasefire indicate lower short-term expansion risk, but not zero risk.",
    ],
    related: ["severity-score", "scenario-analysis", "diplomacy-track"],
  },
  "severity-score": {
    id: "severity-score",
    title: "Severity Score",
    summary:
      "Severity is a 0-10 normalized indicator for operational and market disruption risk.",
    details: [
      "Higher values signal stronger expected effects on logistics, energy, insurance, and risk premia.",
      "The score is best interpreted directionally over time, not as a standalone forecast.",
    ],
    related: ["escalation-index", "market-pulse", "scenario-analysis"],
  },
  "market-pulse": {
    id: "market-pulse",
    title: "Market Pulse",
    summary:
      "Market Pulse highlights conflict-sensitive assets and their current move profile.",
    details: [
      "Typical sensitivity baskets include energy, shipping, defense, and precious metals.",
      "Use as a risk lens, not investment advice.",
    ],
    related: ["severity-score", "prediction-market", "scenario-analysis"],
  },
  "prediction-market": {
    id: "prediction-market",
    title: "Prediction Market",
    summary:
      "Prediction contracts aggregate crowd probabilities for geopolitical outcomes.",
    details: [
      "Odds can reprice quickly when new information arrives.",
      "These markets are noisy signals and should be paired with qualitative context.",
    ],
    related: ["market-pulse", "news-summary", "scenario-analysis"],
  },
  "news-summary": {
    id: "news-summary",
    title: "News Summary",
    summary:
      "News cards provide fast summaries for developing events with optional source deep-links.",
    details: [
      "Normal click opens the in-app summary modal.",
      "Ctrl/Cmd + click opens the source directly in a new tab.",
    ],
    related: ["source-credibility", "scenario-analysis", "diplomacy-track"],
  },
  "source-credibility": {
    id: "source-credibility",
    title: "Source Credibility",
    summary:
      "Source labels help interpret reliability, timeliness, and potential framing bias.",
    details: [
      "Cross-source confirmation is useful for fast-moving incidents.",
      "Single-source headlines can overstate certainty early in a cycle.",
    ],
    related: ["news-summary", "diplomacy-track"],
  },
  "diplomacy-track": {
    id: "diplomacy-track",
    title: "Diplomacy & UN Track",
    summary:
      "Diplomatic channels and UN voting dynamics shape escalation pathways and timing windows.",
    details: [
      "Backchannel talks can reduce operational tempo even before formal agreements.",
      "Council arithmetic can signal policy friction, veto risk, or coalition cohesion.",
    ],
    related: ["escalation-index", "scenario-analysis", "news-summary"],
  },
  "scenario-analysis": {
    id: "scenario-analysis",
    title: "Scenario Analysis",
    summary:
      "Scenario framing translates uncertain conflict trajectories into best/base/worst pathways.",
    details: [
      "Best case: de-escalatory catalysts dominate risk.",
      "Base case: attritional dynamics persist with episodic shocks.",
      "Worst case: spillover and infrastructure disruption broaden market impact.",
    ],
    related: ["market-pulse", "severity-score", "diplomacy-track"],
  },
}

export function getTopicById(topicId: string): ExplanationTopic {
  return (
    baseTopics[topicId] ?? {
      id: topicId,
      title: "Explanation",
      summary: "No dedicated explanation exists for this item yet.",
      related: ["help-overview"],
    }
  )
}
