export const seedConflicts = [
  {
    id: 1,
    name: "Russia-Ukraine War",
    slug: "russia-ukraine-war",
    parties: "Russia, Ukraine, NATO support bloc",
    region: "Eastern Europe",
    phase: "Attritional",
    escalation: "hot" as const,
    severity: 9.2,
    casualties: 500000,
    lastUpdated: new Date(),
  },
  {
    id: 2,
    name: "Israel-Hamas / Regional Spillover",
    slug: "israel-hamas-regional-spillover",
    parties: "Israel, Hamas, Hezbollah-linked fronts",
    region: "Middle East",
    phase: "Escalatory",
    escalation: "hot" as const,
    severity: 8.7,
    casualties: 60000,
    lastUpdated: new Date(),
  },
]

export const seedNews = [
  {
    id: 1,
    conflictId: 1,
    headline: "EU debates fresh energy corridor guarantees as winter gas risk rises",
    summary: "Diplomatic negotiations continue while energy-insurance risk premia remain elevated.",
    source: "Reuters",
    url: "https://www.reuters.com",
    publishedAt: new Date(),
  },
]
