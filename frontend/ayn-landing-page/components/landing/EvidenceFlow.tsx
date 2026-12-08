"use client"

import { motion } from "framer-motion"
import { Check, AlertTriangle } from "lucide-react"
import { useT } from "@/lib/landing-i18n"

/**
 * One idea, no caption: a course specification enters on the left, the criteria
 * it answers light up in the middle, and the one it leaves open is pulled out on
 * the right. The document and the criteria rows are drawn like the product's own
 * surfaces, not like an illustration of them.
 */

const OUTCOMES = [
  ["CLO1", "Design a normalised schema for a given domain"],
  ["CLO2", "Evaluate query plans and indexing strategies"],
  ["CLO3", "Apply transaction isolation to concurrent workloads"],
]

const MAPPED = [
  { code: "ISO 21001 · 6.2", label: "Learning outcomes defined" },
  { code: "NCAAA · 4.2", label: "Curriculum alignment" },
  { code: "ABET · Criterion 3", label: "Student outcomes" },
]

const rowIn = {
  hidden: { opacity: 0, x: -6 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } },
}

export function EvidenceFlow() {
  const t = useT()

  return (
    <section id="evidence-flow" className="relative scroll-mt-28 px-5 py-14 md:px-8 md:py-20">
      <div className="mx-auto max-w-[1216px]">
        <div className="mb-8 flex items-center gap-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
            {t("Evidence flow")}
          </span>
          <span className="h-px flex-1 bg-border/60" />
        </div>

        <div dir="ltr" aria-hidden className="select-none">
          <div className="grid items-center gap-6 md:grid-cols-[minmax(0,0.95fr)_56px_minmax(0,1.15fr)] md:gap-0">
            {/* ── The document ── */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* the sheets behind it: this is one document out of a stack */}
              <div className="absolute inset-x-3 -top-2 h-full rounded-lg border border-slate-200/70 bg-white/70" />
              <div className="absolute inset-x-1.5 -top-1 h-full rounded-lg border border-slate-200 bg-white/85" />
              <div className="relative rounded-lg border border-slate-200 bg-white p-4 shadow-[0_24px_50px_-32px_rgba(15,23,42,0.45)]">
                <div className="flex items-baseline justify-between border-b border-slate-100 pb-2">
                  <span className="text-[8px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Course specification
                  </span>
                  <span className="text-[8px] font-medium text-slate-400">CS301</span>
                </div>

                <p className="mt-2.5 text-[11px] font-semibold text-slate-800">Database Systems</p>
                <p className="mt-0.5 text-[8px] text-slate-400">
                  Faculty of Computing · 2026 · 14 pages
                </p>

                <div className="mt-3 space-y-1.5">
                  {OUTCOMES.map(([code, text]) => (
                    <div key={code} className="flex gap-2">
                      <span className="w-7 shrink-0 text-[7px] font-semibold text-slate-400">{code}</span>
                      <span className="text-[8px] leading-[1.5] text-slate-600">{text}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 border-t border-slate-100 pt-2">
                  <p className="text-[7px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                    Assessment
                  </p>
                  <p className="mt-1 text-[8px] text-slate-600">
                    Written exam 60% · Project 40%
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[7px] font-semibold text-slate-500">
                    PDF
                  </span>
                  <span className="text-[7px] text-slate-300">3 / 14</span>
                </div>
              </div>
            </motion.div>

            {/* ── The mapping ── */}
            <svg
              viewBox="0 0 56 200"
              preserveAspectRatio="none"
              className="hidden h-[200px] w-14 md:block"
            >
              <path d="M0 100 C 26 100, 30 22, 56 22" fill="none" stroke="#cbd5e1" strokeWidth="1" />
              <path d="M0 100 C 26 100, 30 78, 56 78" fill="none" stroke="#f59e0b" strokeWidth="1.25" />
              <path d="M0 100 C 26 100, 30 134, 56 134" fill="none" stroke="#cbd5e1" strokeWidth="1" />
              <path d="M0 100 C 26 100, 30 186, 56 186" fill="none" stroke="#cbd5e1" strokeWidth="1" />
              <circle cx="0" cy="100" r="2.5" fill="#2563eb" />
            </svg>

            {/* ── What it maps to, and the one it leaves open ── */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ staggerChildren: 0.12, delayChildren: 0.15 }}
              className="space-y-2"
            >
              <motion.div
                variants={rowIn}
                className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5"
              >
                <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[8px] font-semibold tracking-tight text-slate-600">
                  {MAPPED[0].code}
                </span>
                <span className="min-w-0 flex-1 truncate text-[9px] text-slate-600">{MAPPED[0].label}</span>
                <Check className="h-3.5 w-3.5 shrink-0 text-blue-600" strokeWidth={2.5} />
              </motion.div>

              {/* the gap: same row, opened */}
              <motion.div
                variants={rowIn}
                className="rounded-lg border border-amber-300/80 bg-amber-50/70 px-3 py-2.5 shadow-[0_10px_30px_-24px_rgba(180,83,9,0.6)]"
              >
                <div className="flex items-center gap-2.5">
                  <span className="shrink-0 rounded bg-amber-100 px-1.5 py-0.5 text-[8px] font-semibold tracking-tight text-amber-800">
                    ISO 21001 · 6.3
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[9px] text-amber-900">
                    Assessment methods evidenced
                  </span>
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-600" strokeWidth={2.25} />
                </div>
                <p className="mt-1.5 text-[9px] leading-relaxed text-amber-900/80">
                  No rubric attached to CLO2 or CLO3. The outcomes are stated; the evidence behind
                  them is not.
                </p>
              </motion.div>

              {MAPPED.slice(1).map((m) => (
                <motion.div
                  key={m.code}
                  variants={rowIn}
                  className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5"
                >
                  <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[8px] font-semibold tracking-tight text-slate-600">
                    {m.code}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[9px] text-slate-600">{m.label}</span>
                  <Check className="h-3.5 w-3.5 shrink-0 text-blue-600" strokeWidth={2.5} />
                </motion.div>
              ))}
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
