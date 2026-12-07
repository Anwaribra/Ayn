"use client"

import { AynLogo } from "@/components/ayn-logo"
import type { ReactNode } from "react"
import {
  LayoutDashboard,
  Brain,
  FileCheck,
  Scale,
  Microscope,
  Workflow,
  BarChart4,
  Archive,
  Settings,
  Search,
  Bell,
  Sparkles,
  Cpu,
  FileText,
  AlertTriangle,
  Activity,
} from "lucide-react"
import { CircularGauge } from "@/components/ui/circular-gauge"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import { HERO_MOCK } from "./hero-mock-data"
import { ScreenFrame } from "./screen-frame"
import { useT } from "@/lib/landing-i18n"

const NAV_ICONS = {
  Dashboard: LayoutDashboard,
  "Horus AI": Brain,
  "Evidence Vault": FileCheck,
  "Standards Hub": Scale,
  "Gap Analysis": Microscope,
  "Workflow Engine": Workflow,
  Analytics: BarChart4,
  Archive,
  Settings,
} as const

const STAT_ICONS = [FileText, AlertTriangle, Activity, Microscope]

const TONE_STYLES = {
  blue: "border-blue-500/20 bg-blue-500/10 text-blue-600",
  amber: "border-amber-500/20 bg-amber-500/10 text-amber-600",
  emerald: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600",
  slate: "border-border bg-muted/60 text-muted-foreground",
} as const

function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border/60 bg-card/80 shadow-[0_1px_0_rgba(255,255,255,0.6)_inset]",
        className,
      )}
    >
      {children}
    </div>
  )
}

/** Compact product glimpse for small screens (full preview is md+). */
function HeroDashboardPreviewMobile() {
  const { user, stats, standards } = HERO_MOCK
  const topStandard = standards[0]

  return (
    <div
      aria-hidden
      className="pointer-events-none mx-auto w-full max-w-[1080px] select-none overflow-hidden rounded-xl border border-border/70 bg-background p-3.5 shadow-[0_16px_48px_rgba(15,23,42,0.08)] md:hidden"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <AynLogo size="xs" variant="on-light" className="[&_span]:text-[15px]" />
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {HERO_MOCK.brainStatus}
        </span>
      </div>

      <Panel className="mb-2.5 p-3 text-left">
        <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          {HERO_MOCK.institution}
        </p>
        <h3 className="mt-1 text-base font-bold tracking-tight text-foreground">
          {HERO_MOCK.greeting}, <span className="font-normal text-muted-foreground">{user.displayName}</span>
        </h3>
        <p className="mt-1 text-[11px] text-muted-foreground">
          Readiness{" "}
          <span className="font-bold text-emerald-600">{HERO_MOCK.readinessScore}%</span> ·{" "}
          {HERO_MOCK.trackedStandards} standards
        </p>
      </Panel>

      <div className="mb-2.5 grid grid-cols-2 gap-2">
        {stats.slice(0, 2).map((tile) => (
          <Panel key={tile.label} className="p-2.5 text-left">
            <p className="text-[8px] font-bold uppercase tracking-[0.1em] text-muted-foreground">{tile.status}</p>
            <p className="mt-0.5 truncate text-[10px] font-semibold text-foreground">{tile.label}</p>
            <p className="mt-1 text-base font-black text-foreground">{tile.value}</p>
          </Panel>
        ))}
      </div>

      <Panel className="p-2.5 text-left">
        <div className="mb-1 flex items-center justify-between gap-2 text-[10px]">
          <span className="truncate font-medium text-foreground/90">{topStandard.name}</span>
          <span className="shrink-0 font-bold tabular-nums text-muted-foreground">{topStandard.coverage}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary/80 to-primary/50"
            style={{ width: `${topStandard.coverage}%` }}
          />
        </div>
        <p className="mt-1.5 text-[9px] text-muted-foreground">+{standards.length - 1} more frameworks tracked</p>
      </Panel>
    </div>
  )
}

export function HeroDashboardPreview() {
  const t = useT()
  const { user, reports, stats, standards, nav } = HERO_MOCK

  return (
    <>
      <HeroDashboardPreviewMobile />
      <motion.div
        aria-hidden
        dir="ltr"
        initial={{ opacity: 0, y: 26, rotateX: 5 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformPerspective: 1400 }}
        className="pointer-events-none relative mx-auto hidden w-full max-w-[1080px] select-none md:block"
      >
      <ScreenFrame url="aynplatform.app/platform/dashboard">
      <div className="flex min-h-[340px] sm:min-h-[360px]">
        {/* Sidebar */}
        <aside className="hidden w-[200px] shrink-0 flex-col border-r border-border/60 bg-muted/30 p-4 md:flex">
          <div className="mb-4 px-2">
            <AynLogo size="xs" variant="on-light" className="[&_span]:text-[15px]" />
          </div>

          <nav className="flex flex-1 flex-col gap-0.5 text-[12px]">
            {nav.main.map((label, i) => {
              const Icon = NAV_ICONS[label as keyof typeof NAV_ICONS]
              return (
                <div
                  key={label}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-2.5 py-2 font-medium",
                    i === 0 ? "bg-foreground/[0.06] text-foreground" : "text-muted-foreground",
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                  <span className="truncate">{label}</span>
                  {label === "Horus AI" ? (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
                  ) : null}
                </div>
              )
            })}

            <p className="mb-0.5 mt-4 px-2.5 text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground/70">
              Compliance
            </p>
            {nav.compliance.map((label) => {
              const Icon = NAV_ICONS[label as keyof typeof NAV_ICONS]
              return (
                <div key={label} className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-muted-foreground">
                  <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                  <span className="truncate">{label}</span>
                </div>
              )
            })}

            <p className="mb-0.5 mt-3 px-2.5 text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground/70">
              Automation
            </p>
            {nav.automation.map((label) => {
              const Icon = NAV_ICONS[label as keyof typeof NAV_ICONS]
              return (
                <div key={label} className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-muted-foreground">
                  <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                  <span className="truncate">{label}</span>
                </div>
              )
            })}

            <div className="mt-auto space-y-0.5 border-t border-border/60 pt-3">
              {nav.footer.map((label) => {
                const Icon = NAV_ICONS[label as keyof typeof NAV_ICONS]
                return (
                  <div key={label} className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-muted-foreground">
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>{label}</span>
                  </div>
                )
              })}
              <div className="mt-2 flex items-center gap-2 rounded-lg border border-border/60 bg-background px-2.5 py-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-[10px] font-bold text-primary">
                  {user.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-semibold text-foreground">{user.displayName}</p>
                  <p className="truncate text-[9px] text-muted-foreground">{user.role}</p>
                </div>
              </div>
            </div>
          </nav>
        </aside>

        {/* Main — one moment of the product working: evidence lands, gets mapped,
            Horus says what it found, and the standard it touched moves. */}
        <div className="min-w-0 flex-1 p-3 sm:p-4">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-lg border border-border/60 bg-muted/20 px-2.5 py-1.5 text-muted-foreground">
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="text-[11px]">Search workspace…</span>
            </div>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-border/60 bg-background text-muted-foreground">
              <Bell className="h-3.5 w-3.5" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-12 lg:gap-3">
            <Panel className="p-3.5 lg:col-span-7">
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  Evidence vault · live
                </p>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-emerald-700">
                  <span className="h-1 w-1 rounded-full bg-emerald-500" />
                  {HERO_MOCK.brainStatus}
                </span>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="flex items-center gap-2 rounded-lg border border-border/70 bg-white px-2.5 py-2"
              >
                <FileText className="h-3.5 w-3.5 shrink-0 text-slate-400" strokeWidth={1.75} />
                <span className="min-w-0 flex-1 truncate text-[11px] font-medium text-slate-700">
                  Programme specification 2026.pdf
                </span>
                <span className="shrink-0 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-emerald-700">
                  Tagged
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.55 }}
                className="mt-2 flex flex-wrap items-center gap-1.5"
              >
                <span className="text-[9px] font-semibold uppercase tracking-[0.1em] text-slate-400">Mapped to</span>
                <span className="rounded-full border border-primary/25 bg-primary/[0.06] px-1.5 py-0.5 text-[9px] font-semibold text-primary">
                  ISO 21001 · 6.3
                </span>
                <span className="rounded-full border border-primary/25 bg-primary/[0.06] px-1.5 py-0.5 text-[9px] font-semibold text-primary">
                  NCAAA · 4.2
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 1.05 }}
                className="mt-3 rounded-lg border border-primary/25 bg-primary/[0.05] p-2.5"
              >
                <p className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-primary">
                  Horus · just now
                </p>
                <p className="mt-1 text-[12px] font-semibold leading-snug text-foreground">
                  Two criteria now covered. One gap left: assessment rubric alignment.
                </p>
                <p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">
                  Draft remediation ready for review.
                </p>
              </motion.div>
            </Panel>

            <Panel className="flex flex-col justify-between p-3.5 lg:col-span-5">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  Standard that just moved
                </p>
                <p className="mt-1 text-[12px] font-semibold text-foreground">ISO 21001:2018</p>
              </div>
              <div className="mt-3">
                <div className="mb-1 flex items-end justify-between">
                  <span className="text-2xl font-black tabular-nums text-foreground">68%</span>
                  <span className="text-[10px] font-bold text-emerald-600">+4 this cycle</span>
                </div>
                <div className="relative h-2 overflow-hidden rounded-full bg-muted">
                  <div className="absolute inset-y-0 left-0 rounded-full bg-primary/30" style={{ width: '64%' }} />
                  <motion.div
                    initial={{ width: '64%' }}
                    whileInView={{ width: '68%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-y-0 left-0 rounded-full bg-primary"
                  />
                </div>
                <p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">
                  18 of 26 criteria covered · 8 open
                </p>
              </div>
            </Panel>
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {[
              { label: "Evidence items", value: "124", note: "On track" },
              { label: "Awaiting review", value: "2", note: "Review" },
              { label: "Gap analyses", value: "6", note: "This cycle" },
            ].map((tile) => (
              <Panel key={tile.label} className="p-2.5">
                <p className="text-[8px] font-bold uppercase tracking-[0.1em] text-muted-foreground">{tile.note}</p>
                <p className="mt-0.5 truncate text-[10px] font-semibold text-foreground">{tile.label}</p>
                <p className="mt-1 text-lg font-black text-foreground">{tile.value}</p>
              </Panel>
            ))}
          </div>
        </div>
      </div>
      </ScreenFrame>
      </motion.div>
    </>
  )
}
