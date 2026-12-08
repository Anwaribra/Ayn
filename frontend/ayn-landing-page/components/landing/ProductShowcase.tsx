"use client"

import { motion } from "framer-motion"
import { FileText, CircleAlert, Check, Sparkles } from "lucide-react"
import { HERO_MOCK } from "./hero-mock-data"
import { useT } from "@/lib/landing-i18n"
import { useUiLanguage } from "@/lib/ui-language-context"

const ease = [0.16, 1, 0.3, 1] as const

/**
 * One surface, not three cards. The product is a single workspace: the
 * standard on the left, the criterion and its evidence in the middle, the
 * remediation draft on the right. Two crops are pulled out of it at larger
 * scale so the small type is readable, which is what the three sibling cards
 * were trying to do by repeating the whole screen three times.
 */
export function ProductShowcase() {
  const t = useT()
  const { isArabic } = useUiLanguage()
  const { standards, evidence } = HERO_MOCK

  const gapRow = evidence.find((r) => r.status === "Gap") ?? evidence[2]

  return (
    <section id="product" className="relative scroll-mt-28 px-5 py-14 md:px-8 md:py-20">
      <div className="mx-auto max-w-[1300px]">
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

        <div dir={isArabic ? "rtl" : "ltr"} aria-hidden className="relative select-none">
          {/* ── the surface ── */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease }}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_30px_80px_-50px_rgba(15,23,42,0.45)]"
          >
            {/* window bar */}
            <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-2.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                {t("Standards Hub")}
              </span>
              <span className="h-3 w-px bg-slate-200" />
              <span className="text-[11px] font-medium text-slate-700">{t("ISO 21001:2018")}</span>
              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold tabular-nums text-slate-500">
                18 / 26
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[280px_minmax(0,1fr)]">
              {/* standards column */}
              <div className="border-b border-slate-100 p-4 md:border-b-0 md:border-e">
                <p className="mb-2.5 text-[9px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  {t("Standards coverage")}
                </p>
                <div className="space-y-2.5">
                  {standards.map((s, i) => (
                    <div key={s.name}>
                      <div className="mb-1 flex items-baseline justify-between gap-2">
                        <span
                          className={
                            i === 0
                              ? "truncate text-[11px] font-semibold text-foreground"
                              : "truncate text-[11px] text-slate-500"
                          }
                        >
                          {s.name}
                        </span>
                        <span dir="ltr" className="shrink-0 text-[10px] tabular-nums text-slate-400">
                          {s.covered}/{s.total}
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={i === 0 ? "h-full rounded-full bg-primary" : "h-full rounded-full bg-slate-300"}
                          style={{ width: `${s.coverage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-5 mb-2 text-[9px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  {t("Criteria")}
                </p>
                <div className="space-y-1">
                  {[
                    { code: "6.1", state: "Mapped" },
                    { code: "6.2", state: "Mapped" },
                    { code: "6.3", state: "Gap" },
                    { code: "6.4", state: "Review" },
                  ].map((c) => (
                    <div
                      key={c.code}
                      className={
                        c.state === "Gap"
                          ? "flex items-center gap-2 rounded-md bg-amber-50 px-2 py-1"
                          : "flex items-center gap-2 rounded-md px-2 py-1"
                      }
                    >
                      <span dir="ltr" className="text-[10px] font-medium tabular-nums text-slate-500">
                        {c.code}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-[10px] text-slate-600">
                        {t(c.state === "Gap" ? "Assessment methods evidenced" : "Learning outcomes defined")}
                      </span>
                      <span
                        className={
                          c.state === "Gap"
                            ? "rounded bg-amber-100 px-1 py-0.5 text-[8px] font-bold uppercase tracking-[0.06em] text-amber-800"
                            : "rounded bg-primary/[0.07] px-1 py-0.5 text-[8px] font-bold uppercase tracking-[0.06em] text-primary"
                        }
                      >
                        {t(c.state)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* evidence + draft */}
              <div className="p-4 pb-7">
                <div className="flex items-baseline justify-between">
                  <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    {t("Evidence vault")}
                  </p>
                  <span className="text-[9px] text-slate-400">124</span>
                </div>

                <div className="mt-2 flex items-center justify-between border-b border-slate-100 pb-1.5 text-[8px] font-bold uppercase tracking-[0.08em] text-slate-400 md:grid md:grid-cols-[minmax(0,1fr)_150px_64px_56px] md:items-center md:gap-2">
                  <span>{t("Document")}</span>
                  <span className="hidden md:block">{t("Criterion")}</span>
                  <span className="hidden md:block">{t("Owner")}</span>
                  <span className="text-end">{t("Status")}</span>
                </div>
                {evidence.slice(0, 6).map((row) => (
                  <div
                    key={row.doc}
                    className={
                      row.status === "Gap"
                        ? "flex flex-col gap-1 border-b border-amber-100 bg-amber-50/70 px-0 py-[7px] md:grid md:grid-cols-[minmax(0,1fr)_150px_64px_56px] md:items-center md:gap-2"
                        : "flex flex-col gap-1 border-b border-slate-100 py-[7px] md:grid md:grid-cols-[minmax(0,1fr)_150px_64px_56px] md:items-center md:gap-2"
                    }
                  >
                    <span className="flex min-w-0 items-center gap-1.5">
                      <FileText className="h-3 w-3 shrink-0 text-slate-400" strokeWidth={1.75} />
                      <span className="min-w-0 truncate text-[10px] text-slate-700">{t(row.doc)}</span>
                    </span>
                    <span className="flex items-center gap-2 ps-[18px] md:contents">
                      <span className="min-w-0 truncate text-[10px] text-slate-500">{t(row.criterion)}</span>
                      <span className="hidden text-[10px] text-slate-400 md:block">{row.owner}</span>
                      <span
                        className={
                          row.tone === "amber"
                            ? "ms-auto shrink-0 justify-self-end rounded bg-amber-100 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.06em] text-amber-800 md:ms-0"
                            : "ms-auto shrink-0 justify-self-end rounded bg-primary/[0.07] px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.06em] text-primary md:ms-0"
                        }
                      >
                        {t(row.status)}
                      </span>
                    </span>
                  </div>
                ))}

                {/* the draft, inline, where the gap is */}
                <div className="mt-3 rounded-lg border border-primary/20 bg-primary/[0.03] p-3">
                  <p className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-primary">
                    <Sparkles className="h-3 w-3" /> {t("Remediation draft")}
                    <span className="ms-auto rounded-full border border-primary/25 bg-primary/[0.05] px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-primary">
                      {t("Horus draft")}
                    </span>
                  </p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
                    {t(
                      "Attach the CS301 rubric to CLO2 and CLO3, then record the assessment method against each outcome."
                    )}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="rounded bg-white px-1.5 py-0.5 text-[9px] font-medium text-slate-500 ring-1 ring-slate-200">
                      {t("Owner: Quality Manager")}
                    </span>
                    <span dir="ltr" className="rounded bg-white px-1.5 py-0.5 text-[9px] font-medium text-slate-500 ring-1 ring-slate-200">
                      {t("14 Mar")}
                    </span>
                    <span className="ms-auto text-[9px] font-semibold text-primary">
                      {t("Prepared for review")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── crop A: the gap row, larger, pulled off the bottom edge ── */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.15, ease }}
            className="pointer-events-none absolute -bottom-16 start-0 hidden w-[400px] rounded-xl border border-amber-300/80 bg-white p-3.5 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.5)] md:block"
          >
            <div className="flex items-center gap-2">
              <CircleAlert className="h-4 w-4 shrink-0 text-amber-600" strokeWidth={2.25} />
              <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-semibold text-amber-800">
                {t(gapRow.criterion)}
              </span>
              <span className="min-w-0 flex-1 truncate text-[11px] font-medium text-amber-900">
                {t("Assessment methods evidenced")}
              </span>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-600">
              {t("No rubric attached to CLO2 or CLO3. The outcomes are stated; the evidence behind them is not.")}
            </p>
          </motion.div>

          {/* ── crop B: the coverage bar, larger, pulled off the top edge ── */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.25, ease }}
            className="pointer-events-none absolute -top-12 end-2 hidden w-[260px] rounded-xl border border-slate-200 bg-white p-3 shadow-[0_20px_50px_-28px_rgba(15,23,42,0.45)] md:block"
          >
            <div className="flex items-baseline justify-between">
              <span className="text-[10px] font-semibold text-foreground">ISO 21001:2018</span>
              <span dir="ltr" className="text-[10px] tabular-nums text-slate-400">18/26</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-primary" style={{ width: "68%" }} />
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-[9px] text-slate-500">
              <Check className="h-3 w-3 text-primary" strokeWidth={2.5} />
              {t("8 criteria left this cycle")}
            </div>
          </motion.div>
        </div>

        <p className="mt-20 text-center text-[11px] font-light tracking-wide text-muted-foreground/80">
          {t("Illustrative example with sample data")}
        </p>
      </div>
    </section>
  )
}
