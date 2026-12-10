"use client"

import { HERO_MOCK } from "./hero-mock-data"

/**
 * Hero product glimpse: one glass card, three large numbers and a single line.
 * It sits under the headline and has to read at a glance, so it carries no
 * navigation, no search field and no card grid.
 */
export function HeroDashboardPreview() {
  const readiness = `${HERO_MOCK.readinessScore}%`
  const evidence = HERO_MOCK.stats[0].value
  const alerts = HERO_MOCK.stats[1].value
  const gapAnalyses = HERO_MOCK.reports.gapAnalyses
  const standards = HERO_MOCK.trackedStandards

  const figures = [
    { label: "Readiness", value: readiness, accent: true },
    { label: "Evidence items", value: evidence, accent: false },
    { label: "Open alerts", value: alerts, accent: false },
  ]

  return (
    <div aria-hidden className="pointer-events-none mx-auto w-full max-w-3xl select-none">
      <div className="relative overflow-hidden rounded-[22px] border border-white/70 bg-white/65 px-6 py-7 text-left shadow-[0_30px_70px_-40px_rgba(15,23,42,0.45),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-2xl sm:px-9 sm:py-8">
        {/* one soft blue haze, the only decoration */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_160%_at_10%_-30%,rgba(59,111,217,0.14),transparent_60%)]" />

        <div className="relative flex items-center justify-between gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {HERO_MOCK.institution}
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {HERO_MOCK.brainStatus}
          </span>
        </div>

        <div className="relative mt-7 grid grid-cols-3 gap-4 sm:gap-8">
          {figures.map((figure) => (
            <div key={figure.label}>
              <p
                className={
                  figure.accent
                    ? "text-[clamp(2.25rem,6vw,3.5rem)] font-bold leading-none tracking-[-0.04em] text-primary"
                    : "text-[clamp(2.25rem,6vw,3.5rem)] font-bold leading-none tracking-[-0.04em] text-foreground"
                }
              >
                {figure.value}
              </p>
              <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground sm:text-[12px]">
                {figure.label}
              </p>
            </div>
          ))}
        </div>

        <p className="relative mt-7 border-t border-border/50 pt-4 text-[13px] leading-relaxed text-muted-foreground sm:text-sm">
          {gapAnalyses} gap analyses across {standards} tracked standards this cycle.
        </p>
      </div>
    </div>
  )
}
