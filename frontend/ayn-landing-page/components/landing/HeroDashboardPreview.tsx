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
  FileText,
  ChevronsUpDown,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import { HERO_MOCK } from "./hero-mock-data"
import { useT } from "@/lib/landing-i18n"
import { useUiLanguage } from "@/lib/ui-language-context"

const NAV_ICONS = {
  Dashboard: LayoutDashboard,
  "Horus": Brain,
  "Evidence Vault": FileCheck,
  "Standards Hub": Scale,
  "Gap Analysis": Microscope,
  "Workflow Engine": Workflow,
  Analytics: BarChart4,
  Archive,
  Settings,
} as const

function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-xl border border-border/60 bg-card/70", className)}>{children}</div>
  )
}

/** Compact product glimpse for small screens (the full surface is md+). */
function HeroDashboardPreviewMobile() {
  const t = useT()
  const { isArabic } = useUiLanguage()
  const { user, stats, standards, evidence } = HERO_MOCK
  const topStandard = standards[0]

  return (
    <div
      aria-hidden
      className="pointer-events-none mx-auto w-full select-none overflow-hidden rounded-xl border border-border/70 bg-background p-3 shadow-[0_16px_48px_rgba(15,23,42,0.08)] md:hidden"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <AynLogo size="xs" variant="on-light" className="[&_span]:text-[15px]" />
        <span className="inline-flex items-center gap-1 rounded-[4px] border border-primary/25 bg-primary/[0.06] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-primary">
          {t(HERO_MOCK.brainStatus)}
        </span>
      </div>

      <div className="mb-2 grid grid-cols-3 divide-x divide-border/60 rounded-lg border border-border/60">
        {stats.slice(0, 3).map((tile) => (
          <div key={t(tile.label)} className="px-2 py-2">
            <p className="text-[7px] font-bold uppercase tracking-[0.08em] text-muted-foreground">{t(tile.label)}</p>
            <p className="mt-0.5 text-[15px] font-black leading-none text-foreground">{tile.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-border/60">
        <div className="flex items-center justify-between border-b border-border/60 px-2 py-1.5">
          <p className="text-[8px] font-bold uppercase tracking-[0.1em] text-muted-foreground">{t("Evidence Vault")}</p>
          <p className="text-[8px] font-semibold text-muted-foreground">{t("124 items")}</p>
        </div>
        {evidence.slice(0, 4).map((row) => (
          <div key={t(row.doc)} className="flex items-center gap-1.5 border-b border-border/40 px-2 py-1.5 last:border-0">
            <FileText className="h-3 w-3 shrink-0 text-slate-400" strokeWidth={1.75} />
            <span className="min-w-0 flex-1 truncate text-[9px] text-slate-700">{t(row.doc)}</span>
            <span
              className={cn(
                "shrink-0 rounded px-1 py-0.5 text-[7px] font-bold uppercase tracking-[0.06em]",
                row.tone === "amber" ? "bg-amber-50 text-amber-700" : "bg-primary/[0.07] text-primary",
              )}
            >
              {t(row.status)}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-2 rounded-lg border border-border/60 px-2 py-2">
        <div className="flex items-center justify-between text-[9px]">
          <span className="font-medium text-foreground/90">{topStandard.name}</span>
          <span className="font-bold tabular-nums text-muted-foreground">{topStandard.coverage}%</span>
        </div>
        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary" style={{ width: `${topStandard.coverage}%` }} />
        </div>
        <p className="mt-1.5 text-[8px] text-muted-foreground">
          {topStandard.covered} {t("of")} {topStandard.total} {t("criteria")} · {t(user.role)}
        </p>
      </div>
    </div>
  )
}

export function HeroDashboardPreview() {
  const t = useT()
  const { isArabic } = useUiLanguage()
  const { user, stats, standards, evidence, activity, nav } = HERO_MOCK

  return (
    <>
      <HeroDashboardPreviewMobile />

      {/* The product at real size: full width of the page, cropped by the fold.
          Everything here is painted on mount — no scroll-triggered opacity, so the
          first thing a visitor sees is the interface, not an empty panel. */}
      <motion.div
        aria-hidden
        dir={isArabic ? "rtl" : "ltr"}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none relative hidden w-full select-none overflow-hidden bg-background md:block"
      >
        <div className="flex min-h-[560px]">
          {/* Sidebar */}
          {/* The rail is exactly as wide as the navbar's own left margin, so the
              bar above and the product below share one vertical line. The brand
              mark lives in the bar only; the rail opens with the workspace. */}
          <aside className="hidden w-[208px] shrink-0 flex-col overflow-hidden border-e border-border/60 bg-muted/25 p-4 lg:flex">
            <div className="mb-4 flex items-center gap-2 rounded-lg border border-border/60 bg-background px-2 py-1.5">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-foreground/[0.06] text-[9px] font-bold text-foreground">
                {HERO_MOCK.institution
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold leading-[1.2] text-foreground">
                  {t(HERO_MOCK.institution)}
                </p>
                <p className="mt-0.5 text-[8px] uppercase tracking-[0.12em] text-muted-foreground">{t("Workspace")}</p>
              </div>
              <ChevronsUpDown className="h-3 w-3 shrink-0 text-muted-foreground" />
            </div>

            <nav className="flex flex-1 flex-col gap-0.5 text-[12px]">
              {nav.main.map((label) => {
                const Icon = NAV_ICONS[label as keyof typeof NAV_ICONS] ?? Brain
                return (
                  <div
                    key={label}
                    className={cn(
                      "flex w-full min-w-0 items-center gap-2 rounded-lg px-2.5 py-1.5 font-medium text-muted-foreground",
                    )}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                    <span className="min-w-0 truncate">{t(label)}</span>
                  </div>
                )
              })}

              <p className="mb-0.5 mt-4 px-2.5 text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground/70">
                {t("Compliance")}
              </p>
              {nav.compliance.map((label) => {
                const Icon = NAV_ICONS[label as keyof typeof NAV_ICONS] ?? Brain
                const active = label === "Evidence Vault"
                return (
                  <div
                    key={label}
                    className={cn(
                      "flex w-full min-w-0 items-center gap-2 rounded-lg px-2.5 py-1.5",
                      active ? "bg-foreground/[0.06] font-medium text-foreground" : "text-muted-foreground",
                    )}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                    <span className="min-w-0 truncate">{t(label)}</span>
                  </div>
                )
              })}

              <p className="mb-0.5 mt-3 px-2.5 text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground/70">
                {t("Automation")}
              </p>
              {nav.automation.map((label) => {
                const Icon = NAV_ICONS[label as keyof typeof NAV_ICONS] ?? Brain
                return (
                  <div key={label} className="flex w-full min-w-0 items-center gap-2 rounded-lg px-2.5 py-1.5 text-muted-foreground">
                    <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                    <span className="min-w-0 truncate">{t(label)}</span>
                  </div>
                )
              })}

              <div className="mt-auto space-y-0.5 border-t border-border/60 pt-3">
                {nav.footer.map((label) => {
                  const Icon = NAV_ICONS[label as keyof typeof NAV_ICONS] ?? Brain
                  return (
                    <div key={label} className="flex w-full min-w-0 items-center gap-2 rounded-lg px-2.5 py-1.5 text-muted-foreground">
                      <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                      <span className="min-w-0 truncate">{t(label)}</span>
                    </div>
                  )
                })}
                <div className="mt-2 flex items-center gap-2 rounded-lg border border-border/60 bg-background px-2.5 py-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-[10px] font-bold text-primary">
                    {user.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-semibold text-foreground">{user.displayName}</p>
                    <p className="truncate text-[9px] text-muted-foreground">{t(user.role)}</p>
                  </div>
                </div>
              </div>
            </nav>
          </aside>

          {/* Main */}
          <div className="min-w-0 flex-1">
            {/* workspace bar */}
            <div className="flex items-center gap-3 border-b border-border/60 px-5 py-3">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  {t("Compliance / Evidence Vault")}
                </p>
                <p className="mt-0.5 text-[13px] font-semibold text-foreground">
                  {t(HERO_MOCK.greeting)}, <span className="font-normal text-muted-foreground">{user.displayName}</span>
                </p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <div className="flex w-[220px] items-center gap-2 rounded-lg border border-border/60 bg-muted/20 px-2.5 py-1.5 text-muted-foreground">
                  <Search className="h-3.5 w-3.5 shrink-0" />
                  <span className="text-[11px]">{t("Search workspace…")}</span>
                </div>
                <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-border/60 bg-background text-muted-foreground">
                  <Bell className="h-3.5 w-3.5" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-primary/25 bg-primary/[0.06] px-2 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {t(HERO_MOCK.brainStatus)}
                </span>
              </div>
            </div>

            {/* stat strip */}
            <div className="grid grid-cols-4 divide-x divide-border/60 border-b border-border/60">
              {stats.map((tile) => (
                <div key={t(tile.label)} className="px-5 py-3">
                  <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-muted-foreground">{t(tile.label)}</p>
                  <p className="mt-1 flex items-baseline gap-1.5">
                    <span className="text-[19px] font-black leading-none tabular-nums text-foreground">{tile.value}</span>
                    <span className="text-[9px] font-semibold text-muted-foreground">{t(tile.status)}</span>
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-3 p-4 lg:grid-cols-12">
              {/* Evidence table — the densest surface on the page */}
              <Panel className="overflow-hidden lg:col-span-8">
                <div className="flex items-center gap-2 border-b border-border/60 px-3.5 py-2.5">
                  <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    {t("Evidence Vault")}
                  </p>
                  <span className="rounded bg-muted px-1.5 py-0.5 text-[8px] font-bold text-muted-foreground">
                    124
                  </span>
                  <div className="ml-auto flex items-center gap-1">
                    {["All", "Gaps 8", "Review 2"].map((f, i) => (
                      <span
                        key={f}
                        className={cn(
                          "rounded px-1.5 py-0.5 text-[8px] font-semibold",
                          i === 0 ? "bg-foreground/[0.06] text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {t(f)}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-[minmax(0,1fr)_104px_44px_52px_60px] items-center gap-2 border-b border-border/50 bg-muted/20 px-3.5 py-1.5 text-[8px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
                  <span>{t("Document")}</span>
                  <span>{t("Criterion")}</span>
                  <span>{t("Owner")}</span>
                  <span>{t("Updated")}</span>
                  <span className="text-end">{t("Status")}</span>
                </div>

                {evidence.map((row, i) => (
                  <motion.div
                    key={t(row.doc)}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.35 + i * 0.05 }}
                    className={cn(
                      "grid grid-cols-[minmax(0,1fr)_104px_44px_52px_60px] items-center gap-2 border-b border-border/40 px-3.5 py-[7px] last:border-0",
                      row.status === "Gap" && "bg-amber-50/60",
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-1.5">
                      <FileText className="h-3 w-3 shrink-0 text-slate-400" strokeWidth={1.75} />
                      <span className="min-w-0 truncate text-[10px] text-slate-700">{t(row.doc)}</span>
                    </span>
                    <span className="truncate text-[9px] font-medium text-slate-500">{t(row.criterion)}</span>
                    <span className="text-[9px] text-slate-400">{row.owner}</span>
                    <span className="text-[9px] tabular-nums text-slate-400">{t(row.updated)}</span>
                    <span
                      className={cn(
                        "justify-self-end rounded px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.06em]",
                        row.tone === "amber"
                          ? "bg-amber-100/80 text-amber-800"
                          : "bg-primary/[0.07] text-primary",
                      )}
                    >
                      {t(row.status)}
                    </span>
                  </motion.div>
                ))}
              </Panel>

              {/* Coverage + activity */}
              <div className="space-y-3 lg:col-span-4">
                <Panel className="p-3.5">
                  <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    {t("Standards coverage")}
                  </p>
                  <div className="mt-2.5 space-y-2.5">
                    {standards.map((s, i) => (
                      <div key={s.name}>
                        <div className="mb-1 flex items-baseline justify-between gap-2">
                          <span className="truncate text-[10px] font-medium text-foreground/90">{s.name}</span>
                          <span dir="ltr" className="shrink-0 text-[9px] tabular-nums text-muted-foreground">
                            {s.covered}/{s.total}
                          </span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${s.coverage}%` }}
                            transition={{ duration: 0.7, delay: 0.25 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                            className="h-full rounded-full bg-primary"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Panel>

                <Panel className="overflow-hidden">
                  <p className="border-b border-border/60 px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    {t("Activity")}
                  </p>
                  {activity.map((a) => (
                    <div
                      key={t(a.what)}
                      className="flex items-baseline gap-2 border-b border-border/40 px-3.5 py-[6px] last:border-0"
                    >
                      <span className="shrink-0 text-[9px] font-semibold text-foreground/80">{a.who}</span>
                      <span className="min-w-0 flex-1 truncate text-[9px] text-slate-500">{t(a.what)}</span>
                      <span dir="ltr" className="shrink-0 text-[8px] tabular-nums text-slate-400">{a.when}</span>
                    </div>
                  ))}
                </Panel>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  )
}
