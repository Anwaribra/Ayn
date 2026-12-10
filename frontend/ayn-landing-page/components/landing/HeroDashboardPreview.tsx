"use client"

import { HERO_MOCK } from "./hero-mock-data"

/**
 * Hero product glimpse: one glass card. Readiness is the primary metric and
 * carries a thin bar; evidence items and open alerts are secondary and share a
 * single, quieter treatment. One line of context closes the card.
 */
export function HeroDashboardPreview() {
  const readiness = HERO_MOCK.readinessScore
  const secondary = [
    { label: "Evidence items", value: HERO_MOCK.stats[0].value },
    { label: "Open alerts", value: HERO_MOCK.stats[1].value },
  ]

  return (
    <div aria-hidden className="pointer-events-none mx-auto w-full max-w-3xl select-none">
      <div className="relative overflow-hidden rounded-[22px] border border-white/70 bg-white/65 px-6 py-7 text-left shadow-[0_30px_70px_-40px_rgba(15,23,42,0.45),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-2xl sm:px-9 sm:py-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_160%_at_10%_-30%,rgba(59,111,217,0.14),transparent_60%)]" />

        <div className="relative flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            <span className="rounded-md border border-foreground/15 bg-foreground/[0.04] px-1.5 py-0.5 text-[10px] tracking-[0.14em] text-foreground/60">
              Sample
            </span>
            {HERO_MOCK.institution}
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {HERO_MOCK.brainStatus}
          </span>
        </div>

        <div className="relative mt-7 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          {/* Primary metric */}
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Readiness
            </p>
            <p className="mt-1 text-[clamp(2.75rem,7vw,4rem)] font-bold leading-none tracking-[-0.045em] text-primary">
              {readiness}%
            </p>
            <div className="mt-3 h-1.5 w-full max-w-[220px] overflow-hidden rounded-full bg-primary/12">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${readiness}%` }}
              />
            </div>
          </div>

          {/* Secondary metrics, one treatment */}
          <div className="flex items-end gap-8 sm:gap-10">
            {secondary.map((metric) => (
              <div key={metric.label}>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  {metric.label}
                </p>
                <p className="mt-1 text-[clamp(1.5rem,3.4vw,2rem)] font-semibold leading-none tracking-[-0.03em] text-foreground">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative mt-7 border-t border-border/50 pt-4 text-[13px] leading-relaxed text-muted-foreground sm:text-sm">
          <span className="text-muted-foreground/70">Illustrative workspace, not a customer. </span>
          {HERO_MOCK.reports.gapAnalyses} gap analyses across {HERO_MOCK.trackedStandards} tracked standards this cycle.
        </p>
      </div>
    </div>
  )
}
