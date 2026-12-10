"use client"

import { Check, X, ShieldAlert, Sparkles, Files, Layers, TrendingUp } from "lucide-react"

interface ComparisonRow {
  feature: string
  description: string
  traditional: string
  ayn: string
  icon: React.ReactNode
}

export function ComparisonTable() {
  const rows: ComparisonRow[] = [
    {
      feature: "Standards Mapping",
      description: "Aligning course specifications against NAQAAE & ISO criteria.",
      traditional: "Manual copy-paste into spreadsheets. Weeks of back-and-forth communication.",
      ayn: "Horus AI maps courses and specifications to the standards in one pass.",
      icon: <Layers className="w-4.5 h-4.5 text-primary shrink-0" />,
    },
    {
      feature: "Evidence Auditing",
      description: "Reviewing course files and documents for compliance.",
      traditional: "Searching folders and PDFs by hand. Gaps are easily missed.",
      ayn: "AI reads the uploads, checks them against the criterion and flags the gaps.",
      icon: <Files className="w-4.5 h-4.5 text-primary shrink-0" />,
    },
    {
      feature: "Gap Resolution",
      description: "Providing recommendations to resolve failed criteria.",
      traditional: "Corrective actions drafted by hand, followed by long email cycles.",
      ayn: "Horus drafts the remediation steps and routes them as tracked actions.",
      icon: <ShieldAlert className="w-4.5 h-4.5 text-primary shrink-0" />,
    },
    {
      feature: "Accreditation Readiness",
      description: "Preparing the institution for official quality audits.",
      traditional: "Preparation crunches before visits, with reports that go stale.",
      ayn: "Readiness is live on a dashboard, so there is no last-minute rebuild.",
      icon: <TrendingUp className="w-4.5 h-4.5 text-primary shrink-0" />,
    },
    {
      feature: "Quality Indicators",
      description: "Calculating compliance metrics and performance indexes.",
      traditional: "Survey data collected by hand, then static spreadsheets.",
      ayn: "Indicators update from the evidence as it lands.",
      icon: <Sparkles className="w-4.5 h-4.5 text-primary shrink-0" />,
    },
  ]

  return (
    <section id="comparison" className="relative mx-auto w-full max-w-7xl scroll-mt-28 px-4 py-8 font-dmsans sm:px-6 md:py-12">
      <div className="mx-auto mb-8 flex max-w-2xl flex-col gap-2 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Comparison</span>
        <h2 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.03em] text-foreground md:text-4xl">
          Traditional compliance vs Ayn
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          The same criterion, answered two ways.
        </p>
      </div>

      {/* Small screens: one card per criterion, each with both answers side by side */}
      <div className="space-y-3 md:hidden">
        {rows.map((row) => (
          <div
            key={row.feature}
            className="rounded-2xl border border-border/60 bg-card/70 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
          >
            <div className="flex items-center gap-2">
              {row.icon}
              <h3 className="text-sm font-semibold text-foreground">{row.feature}</h3>
            </div>
            <p className="mt-1.5 pl-6 text-xs leading-relaxed text-muted-foreground">{row.description}</p>

            <div className="mt-4 space-y-2.5">
              <div className="rounded-xl border border-border/50 bg-muted/30 px-3.5 py-3">
                <p className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  <X className="h-3 w-3" /> Traditional
                </p>
                <p className="text-[13px] leading-relaxed text-muted-foreground">{row.traditional}</p>
              </div>
              <div className="rounded-xl border border-primary/25 bg-primary/[0.05] px-3.5 py-3">
                <p className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">
                  <Check className="h-3 w-3" /> Ayn
                </p>
                <p className="text-[13px] font-medium leading-relaxed text-foreground">{row.ayn}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* md and up: the table */}
      <div className="light-card hidden w-full overflow-hidden border border-border/60 bg-card/70 shadow-[0_12px_40px_rgba(0,0,0,0.03)] backdrop-blur-md md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-border/60 bg-muted/40 text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              <th className="w-1/3 px-6 py-5">Compliance feature</th>
              <th className="w-1/3 border-l border-border/60 px-6 py-5">Traditional methods</th>
              <th className="w-1/3 border-l border-border/60 bg-primary/[0.03] px-6 py-5 text-primary">
                Ayn platform
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60 text-sm">
            {rows.map((row) => (
              <tr key={row.feature} className="transition-colors hover:bg-muted/20">
                <td className="flex flex-col justify-center gap-1.5 px-6 py-6">
                  <div className="flex items-center gap-2">
                    {row.icon}
                    <span className="font-semibold text-foreground">{row.feature}</span>
                  </div>
                  <span className="pl-6.5 text-xs leading-relaxed text-muted-foreground">{row.description}</span>
                </td>
                <td className="border-l border-border/60 px-6 py-6 align-top">
                  <div className="flex items-start gap-2.5 text-muted-foreground">
                    <X className="mt-0.5 h-4.5 w-4.5 shrink-0 text-muted-foreground/50" />
                    <span className="leading-relaxed">{row.traditional}</span>
                  </div>
                </td>
                <td className="border-l border-border/60 bg-primary/[0.01] px-6 py-6 align-top">
                  <div className="flex items-start gap-2.5 text-foreground">
                    <Check className="mt-0.5 h-4.5 w-4.5 shrink-0 text-primary" />
                    <span className="font-medium leading-relaxed">{row.ayn}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
