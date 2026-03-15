export type Escalation = "hot" | "escalating" | "stable" | "ceasefire"

export type Conflict = {
  id: number
  name: string
  slug: string
  parties: string
  region: string
  phase: string
  escalation: Escalation
  severity: number
  casualties: number
  lastUpdated: string
  delta: number
}

export const conflicts: Conflict[] = [
  {
    id: 1,
    name: "Russia-Ukraine War",
    slug: "russia-ukraine-war",
    parties: "Russia, Ukraine, NATO support bloc",
    region: "Eastern Europe",
    phase: "Attritional",
    escalation: "hot",
    severity: 9.2,
    casualties: 500000,
    lastUpdated: "15m ago",
    delta: 0.3,
  },
  {
    id: 2,
    name: "Israel-Hamas / Regional Spillover",
    slug: "israel-hamas-regional-spillover",
    parties: "Israel, Hamas, Hezbollah-linked fronts",
    region: "Middle East",
    phase: "Escalatory",
    escalation: "hot",
    severity: 8.7,
    casualties: 60000,
    lastUpdated: "8m ago",
    delta: 0.4,
  },
  {
    id: 3,
    name: "Red Sea Shipping Crisis",
    slug: "red-sea-shipping-crisis",
    parties: "Houthis, multinational naval coalition",
    region: "Red Sea",
    phase: "Interdiction",
    escalation: "escalating",
    severity: 7.1,
    casualties: 1200,
    lastUpdated: "22m ago",
    delta: 0.2,
  },
  {
    id: 4,
    name: "Sudan Civil Conflict",
    slug: "sudan-civil-conflict",
    parties: "SAF, RSF",
    region: "North Africa",
    phase: "Fragmented",
    escalation: "escalating",
    severity: 7.8,
    casualties: 20000,
    lastUpdated: "1h ago",
    delta: -0.1,
  },
  {
    id: 5,
    name: "Myanmar Internal Conflict",
    slug: "myanmar-internal-conflict",
    parties: "Tatmadaw, resistance coalitions",
    region: "Southeast Asia",
    phase: "Insurgency",
    escalation: "stable",
    severity: 6.3,
    casualties: 15000,
    lastUpdated: "2h ago",
    delta: 0,
  },
]

export const newsPreview = [
  {
    id: 1,
    conflict: "Russia-Ukraine War",
    headline: "EU debates fresh energy corridor guarantees as winter gas risk rises",
    source: "Reuters",
    timestamp: "12m ago",
  },
  {
    id: 2,
    conflict: "Red Sea Shipping Crisis",
    headline: "Insurers reprice transit premiums after new drone interception reports",
    source: "FT",
    timestamp: "25m ago",
  },
  {
    id: 3,
    conflict: "Israel-Hamas / Regional Spillover",
    headline: "Emergency mediation track opens in Cairo with U.S. and Gulf envoys",
    source: "AP",
    timestamp: "39m ago",
  },
]

export const diplomacySnapshot = [
  {
    id: 1,
    title: "Geneva Contact Group",
    outcome: "de-escalation",
    detail: "Backchannel for corridor security reopened.",
  },
  {
    id: 2,
    title: "UNSC Draft 2921",
    outcome: "veto-risk",
    detail: "Votes currently modeled at 11-3-1.",
  },
  {
    id: 3,
    title: "Ankara Maritime Talks",
    outcome: "in-progress",
    detail: "Shipping insurance lane compromise under review.",
  },
]

export const marketPulse = [
  { ticker: "BZ", value: "$86.42", delta: "+1.8%" },
  { ticker: "GC", value: "$2,291", delta: "+0.9%" },
  { ticker: "RTX", value: "$111.21", delta: "+2.1%" },
  { ticker: "LMT", value: "$489.44", delta: "+1.2%" },
]

export const polymarketSnapshot = [
  {
    id: 1,
    question: "Ceasefire framework signed in Gaza before quarter-end?",
    odds: "41%",
    checked: "7m ago",
  },
  {
    id: 2,
    question: "Red Sea attacks materially decline over next 30 days?",
    odds: "36%",
    checked: "11m ago",
  },
]
