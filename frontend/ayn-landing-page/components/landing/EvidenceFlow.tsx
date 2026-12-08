"use client"

import { motion } from "framer-motion"
import { Check, AlertTriangle, ArrowRight } from "lucide-react"
import { useT } from "@/lib/landing-i18n"
import { useUiLanguage } from "@/lib/ui-language-context"

/**
 * What the hero shows, explained.
 *
 * A course specification enters on the left. On the right is the same evidence
 * row the product renders, three criteria it answers and the one it leaves open.
 * The link between them is the highlight: the outcomes with no rubric behind
 * them are marked in the document and marked again in the row. No connector
 * lines, because nothing in the product routes a document along a curve.
 */

const OUTCOMES: { code: string; text: string; open?: boolean }[] = [
  { code: "CLO1", text: "Design a normalised schema for a given domain" },
  { code: "CLO2", text: "Evaluate query plans and indexing strategies", open: true },
  { code: "CLO3", text: "Apply transaction isolation to concurrent workloads", open: true },
]

const MAPPED = [
  { code: "ISO 21001 · 6.2", label: "Learning outcomes defined" },
  { code: "NCAAA · 4.2", label: "Curriculum alignment" },
  { code: "ABET · Criterion 3", label: "Student outcomes" },
]

const rowIn = {
  hidden: { opacity: 0, x: -6 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const } },
}

export function EvidenceFlow() {
  const t = useT()
  const { isArabic } = useUiLanguage()

  return (
    <section id="evidence-flow" className="relative scroll-mt-28 px-5 pb-14 pt-14 md:px-8 md:pb-16 md:pt-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            {t("Evidence flow")}
          </span>
          <span className="h-px flex-1 bg-border/60" />
        </div>

        <div dir={isArabic ? "rtl" : "ltr"} aria-hidden className="select-none">
          <div className="grid items-center gap-5 md:grid-cols-[minmax(0,1fr)_40px_minmax(0,1.08fr)] md:gap-0">
            {/* ── The document ── */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              dir={isArabic ? "rtl" : "ltr"}
              className="relative"
            >
              {/* the sheets behind it: this is one document out of a stack */}
              <div className="absolute inset-x-3 -top-2 h-full rounded-lg border border-slate-200/70 bg-white/70" />
              <div className="absolute inset-x-1.5 -top-1 h-full rounded-lg border border-slate-200 bg-white/85" />
              <div className="relative rounded-lg border border-slate-200 bg-white p-4 shadow-[0_24px_50px_-32px_rgba(15,23,42,0.45)]">
                <div className="flex items-baseline justify-between border-b border-slate-100 pb-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    {t("Course specification")}
                  </span>
                  <span className="text-[10px] font-medium text-slate-400">CS301</span>
                </div>

                <p className="mt-2.5 text-[13px] font-semibold text-slate-800">{t("Database Systems")}</p>
                <p className="mt-0.5 text-[10px] text-slate-400">
                  {t("Faculty of Computing · 2026 · 14 pages")}
                </p>

                <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  {t("Intended learning outcomes")}
                </p>
                <div className="mt-1.5 space-y-1">
                  {OUTCOMES.map((o) => (
                    <div key={o.code} className="flex gap-2">
                      <span className="w-8 shrink-0 pt-[3px] text-[9px] font-semibold text-slate-400">
                        {o.code}
                      </span>
                      <span
                        className={
                          o.open
                            ? "rounded bg-amber-100/80 px-1 py-[3px] text-[10px] leading-[1.45] text-amber-900"
                            : "px-1 py-[3px] text-[10px] leading-[1.45] text-slate-600"
                        }
                      >
                        {t(o.text)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 border-t border-slate-100 pt-2">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                    {t("Assessment")}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-600">{t("Written exam 60% · Project 40%")}</p>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-semibold text-slate-500">
                    PDF
                  </span>
                  <span dir="ltr" className="text-[9px] text-slate-300">3 / 14</span>
                </div>
              </div>
            </motion.div>

            {/* ── The link: one direction, no routed curves ── */}
            <div className="hidden h-full items-center justify-center md:flex">
              <div className="flex flex-col items-center gap-2">
                <span className="h-10 w-px bg-slate-300/80" />
                <ArrowRight className="arrow-flip h-4 w-4 text-slate-400" strokeWidth={2} />
                <span className="h-10 w-px bg-slate-300/80" />
              </div>
            </div>

            {/* ── What it maps to, and the one it leaves open ── */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ staggerChildren: 0.12, delayChildren: 0.1 }}
            >
              <div className="mb-2 flex items-baseline justify-between px-1">
                <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  {t("Mapped from this document")}
                </span>
                <span dir="ltr" className="text-[10px] font-medium tabular-nums text-slate-400">
                  3 / 4 <span className="text-amber-600">· {t("1 open")}</span>
                </span>
              </div>

              <div className="space-y-2">
                <motion.div
                  variants={rowIn}
                  dir={isArabic ? "rtl" : "ltr"}
                  className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5"
                >
                  <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-semibold tracking-tight text-slate-600">
                    {MAPPED[0].code}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[11px] text-slate-600">
                    {t(MAPPED[0].label)}
                  </span>
                  <Check className="h-3.5 w-3.5 shrink-0 text-blue-600" strokeWidth={2.5} />
                </motion.div>

                {/* the gap: same row, opened */}
                <motion.div
                  variants={rowIn}
                  dir={isArabic ? "rtl" : "ltr"}
                  className="rounded-lg border border-amber-300/80 bg-amber-50/70 px-3 py-2.5 shadow-[0_10px_30px_-24px_rgba(180,83,9,0.6)]"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="shrink-0 rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-semibold tracking-tight text-amber-800">
                      ISO 21001 · 6.3
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[11px] text-amber-900">
                      {t("Assessment methods evidenced")}
                    </span>
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-600" strokeWidth={2.25} />
                  </div>
                  <p className="mt-1.5 text-[10px] leading-relaxed text-amber-900/80">
                    {t("No rubric attached to CLO2 or CLO3. The outcomes are stated; the evidence behind them is not.")}
                  </p>
                </motion.div>

                {MAPPED.slice(1).map((m) => (
                  <motion.div
                    key={m.code}
                    variants={rowIn}
                    dir={isArabic ? "rtl" : "ltr"}
                    className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5"
                  >
                    <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-semibold tracking-tight text-slate-600">
                      {m.code}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[11px] text-slate-600">{t(m.label)}</span>
                    <Check className="h-3.5 w-3.5 shrink-0 text-blue-600" strokeWidth={2.5} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <p className="mt-6 text-center text-[11px] font-light tracking-wide text-muted-foreground/80">
          {t("Illustrative example with sample data")}
        </p>
      </div>
    </section>
  )
}
