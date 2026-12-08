/** Static demo data for the landing hero dashboard preview — fictional institution. */

export const HERO_MOCK = {
  institution: "Northbridge University",
  user: {
    initials: "SL",
    displayName: "Sarah L.",
    role: "Quality Manager",
    email: "quality@northbridge.edu",
  },
  greeting: "Good morning",
  brainStatus: "Horus AI",
  readinessScore: 72,
  trackedStandards: 4,
  systemHealth: { label: "System health", status: "Optimal", tone: "success" as const },
  reports: { gapAnalyses: 6, total: 8, maxGauge: 12 },
  stats: [
    { label: "Evidence items", value: "124", status: "On track", tone: "blue" as const },
    { label: "Open alerts", value: "2", status: "Review", tone: "amber" as const },
    { label: "Compliance score", value: "72%", status: "Improving", tone: "emerald" as const, gauge: 72 },
    { label: "Gap analyses", value: "6", status: "This cycle", tone: "slate" as const },
  ],
  standards: [
    { name: "ISO 21001:2018", coverage: 68, covered: 18, total: 26 },
    { name: "NCAAA", coverage: 54, covered: 13, total: 24 },
    { name: "ABET", coverage: 41, covered: 9, total: 22 },
    { name: "MOE Frameworks", coverage: 29, covered: 6, total: 21 },
  ],
  /** The evidence table: the densest thing on the screen, because that is what the product is. */
  evidence: [
    { doc: "Programme specification 2026.pdf", criterion: "ISO 21001 · 6.2", owner: "SL", updated: "12 Mar", status: "Mapped", tone: "blue" as const },
    { doc: "CS301 course file.zip", criterion: "NCAAA · 4.2", owner: "AM", updated: "12 Mar", status: "Mapped", tone: "blue" as const },
    { doc: "Assessment rubric — CS301.docx", criterion: "ISO 21001 · 6.3", owner: "—", updated: "10 Mar", status: "Gap", tone: "amber" as const },
    { doc: "Faculty CV pack (14).zip", criterion: "ABET · Criterion 3", owner: "HK", updated: "10 Mar", status: "Review", tone: "amber" as const },
    { doc: "Quality manual v4.pdf", criterion: "ISO 21001 · 5.1", owner: "SL", updated: "09 Mar", status: "Mapped", tone: "blue" as const },
    { doc: "Student survey 2025.xlsx", criterion: "MOE · 2.4", owner: "RA", updated: "08 Mar", status: "Mapped", tone: "blue" as const },
    { doc: "Lab safety records.pdf", criterion: "ABET · Criterion 7", owner: "AM", updated: "07 Mar", status: "Review", tone: "amber" as const },
    { doc: "Council minutes — Feb.pdf", criterion: "ISO 21001 · 5.2", owner: "HK", updated: "06 Mar", status: "Mapped", tone: "blue" as const },
  ],
  activity: [
    { who: "Sarah L.", what: "approved the remediation draft for 6.3", when: "09:41" },
    { who: "Horus", what: "mapped 12 documents to NCAAA · 4.2", when: "09:12" },
    { who: "Ahmed M.", what: "added 4 files to the evidence vault", when: "08:57" },
    { who: "Hana K.", what: "closed 2 criteria in ABET · Criterion 3", when: "08:30" },
    { who: "Rana A.", what: "requested a review on MOE · 2.4", when: "08:04" },
  ],
  nav: {
    main: ["Dashboard", "Horus AI"],
    compliance: ["Evidence Vault", "Standards Hub", "Gap Analysis"],
    automation: ["Workflow Engine", "Analytics"],
    footer: ["Archive", "Settings"],
  },
} as const
