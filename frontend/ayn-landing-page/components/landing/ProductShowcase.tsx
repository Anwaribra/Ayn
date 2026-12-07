"use client"

import { motion } from "framer-motion"
import { Search, Bell, CircleAlert, FileCheck2, Scale, Microscope, ArrowUpRight } from "lucide-react"
import { HERO_MOCK } from "./hero-mock-data"
import { useT } from "@/lib/landing-i18n"

const ease = [0.16, 1, 0.3, 1] as const

function Screen({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div dir="ltr" className="flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-white shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)]">
      <div className="flex items-center gap-2 border-b border-border/60 bg-slate-50/80 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="ml-2 truncate text-[11px] font-medium text-slate-500">{title}</span>
      </div>
      <div className="flex-1 p-4">{children}</div>
    </div>
  )
}

export function ProductShowcase() {
  const t = useT()
  return (
    <section id="product" className="relative scroll-mt-28 px-6 pt-4 pb-14 md:pt-6 md:pb-16">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease }}
          className="mb-8 text-center md:mb-10"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            {t("Inside Ayn")}
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {t("The whole audit trail, on one screen.")}
          </h2>
        </motion.div>

        {/* Three real surfaces: the middle one is the product, the sides are the
            screens either side of it. They settle once on scroll and hold. */}
        <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_1.35fr_1fr] md:gap-5">
          <motion.div
            initial={{ opacity: 0, y: 30, rotateY: 16, rotateZ: -2.5 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 12, rotateZ: -1.5 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease }}
            style={{ transformPerspective: 1200 }}
            className="order-1 hidden md:block md:mt-12 md:scale-[0.92]"
          >
            <Screen title={t("Gap Analysis")}>
              <div className="space-y-2.5">
                {[
                  { label: "Curriculum mapping", tone: "text-amber-600 bg-amber-50 border-amber-200", sev: "High" },
                  { label: "Assessment rubric alignment", tone: "text-rose-600 bg-rose-50 border-rose-200", sev: "Critical" },
                  { label: "Faculty evidence log", tone: "text-slate-600 bg-slate-50 border-slate-200", sev: "Low" },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-2 rounded-lg border border-border/70 px-2.5 py-2">
                    <span className="truncate text-[11px] font-medium text-slate-700">{t(row.label)}</span>
                    <span className={`shrink-0 rounded-full border px-1.5 py-0.5 text-[9px] font-semibold ${row.tone}`}>
                      {t(row.sev)}
                    </span>
                  </div>
                ))}
                <div className="mt-3 rounded-lg border border-primary/20 bg-primary/[0.04] p-2.5">
                  <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                    <Microscope className="h-3 w-3" /> {t("Horus draft")}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                    {t("3 gaps flagged against ISO 21001 criterion 6.3. Remediation steps ready.")}
                  </p>
                </div>
              </div>
            </Screen>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.75, ease }}
            className="order-2 md:scale-[1.03]"
          >
            <Screen title={t("Standards coverage")}>
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {HERO_MOCK.institution}
                  </p>
                  <p className="text-sm font-semibold text-slate-800">{t("Standards coverage")}</p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full border border-border/70 px-2 py-1 text-[10px] text-slate-500">
                  <Search className="h-3 w-3" /> {t("Search")}
                  <Bell className="ml-1 h-3 w-3" />
                </div>
              </div>

              <div className="space-y-2.5">
                {HERO_MOCK.standards.map((s) => (
                  <div key={s.name}>
                    <div className="mb-1 flex items-center justify-between text-[11px]">
                      <span className="font-medium text-slate-700">{s.name}</span>
                      <span className="tabular-nums text-slate-500">{s.coverage}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${s.coverage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-xl border border-border/70 bg-slate-50/70 p-2.5">
                <FileCheck2 className="h-4 w-4 shrink-0 text-primary" />
                <p className="text-[11px] leading-snug text-slate-600">
                  {t("124 evidence items mapped this cycle, 2 awaiting review.")}
                </p>
                <ArrowUpRight className="ml-auto h-3.5 w-3.5 shrink-0 text-slate-400" />
              </div>
            </Screen>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, rotateY: -16, rotateZ: 2.5 }}
            whileInView={{ opacity: 1, y: 0, rotateY: -12, rotateZ: 1.5 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease }}
            style={{ transformPerspective: 1200 }}
            className="order-3 hidden md:block md:mt-12 md:scale-[0.92]"
          >
            <Screen title={t("Evidence Vault")}>
              <div className="space-y-2">
                {[
                  { name: "Programme specification 2026.pdf", tag: "ISO 21001 · 6.3" },
                  { name: "Assessment rubric — CS301.docx", tag: "NCAAA · 4.2" },
                  { name: "Faculty CV pack (14).zip", tag: "ABET · Criterion 5" },
                ].map((row) => (
                  <div key={row.name} className="rounded-lg border border-border/70 px-2.5 py-2">
                    <p className="truncate text-[11px] font-medium text-slate-700">{row.name}</p>
                    <p className="mt-0.5 flex items-center gap-1 text-[9px] font-medium uppercase tracking-wider text-primary">
                      <Scale className="h-2.5 w-2.5" /> {row.tag}
                    </p>
                  </div>
                ))}
                <div className="mt-3 flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-2">
                  <CircleAlert className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                  <p className="text-[10px] font-medium text-amber-700">{t("2 items need a reviewer")}</p>
                </div>
              </div>
            </Screen>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
