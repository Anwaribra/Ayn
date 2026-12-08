"use client"

import { motion } from "framer-motion"
import { Brain } from "lucide-react"
import { useT } from "@/lib/landing-i18n"

/** The four layers Horus reads, as one list on one line rather than four cards. */
const LAYERS = [
  { n: "01", title: "Evidence", detail: "124 files connected", chip: "18/26" },
  { n: "02", title: "Standards", detail: "ISO 21001 · NCAAA · ABET", chip: "3 frameworks" },
  { n: "03", title: "Gaps", detail: "Curriculum mapping · rubric alignment", chip: "3" },
  { n: "04", title: "Insights", detail: "Report ready to export", chip: "PDF" },
]

export function HorusIntelligenceSection() {
  const t = useT()
  return (
    <section id="horus-intelligence" className="relative scroll-mt-28 overflow-hidden px-7 pb-10 pt-14 md:px-8 md:pb-12 md:pt-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mb-8 text-center"
        >
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-blue-200 text-xs font-semibold tracking-[0.12em] uppercase mb-4">
            {t("Horus Engine")}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-foreground">
            {t("One intelligence across every layer.")}
          </h2>
          <p className="text-white/60 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {t("Evidence, standards, gaps, and insights — Horus connects them all in one live system.")}
          </p>
        </motion.div>

        {/* One surface: the four layers hanging off a single spine */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          className="mx-auto max-w-3xl"
        >
          <div className="overflow-hidden rounded-2xl border border-white/[0.12] bg-gradient-to-b from-[#101827] to-[#0a0f17] md:rounded-[20px]">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3 md:px-5">
              <div className="flex items-center gap-2">
                <Brain className="h-3.5 w-3.5 text-primary" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
                  HORUS
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
                {t("Sample")}
              </span>
            </div>

            <ol className="relative">
              <span aria-hidden className="absolute inset-y-3 start-[23px] w-px bg-white/10 md:start-[27px]" />
              {LAYERS.map((layer) => (
                <li
                  key={layer.n}
                  className="relative flex items-center gap-3 border-b border-white/[0.06] px-4 py-3 last:border-b-0 md:px-5"
                >
                  <span className="relative z-10 grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border border-primary/40 bg-[#0d1421]">
                    <span className="h-1 w-1 rounded-full bg-primary/80" />
                  </span>
                  <span className="w-4 shrink-0 font-mono text-[10px] text-white/35">{layer.n}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-foreground">{t(layer.title)}</p>
                    <p className="truncate font-mono text-[10.5px] uppercase tracking-[0.08em] text-white/45">
                      {t(layer.detail)}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md border border-white/[0.12] bg-white/[0.06] px-2 py-1 font-mono text-[10px] text-white/70">
                    {t(layer.chip)}
                  </span>
                </li>
              ))}
            </ol>

            <div className="flex items-center gap-2 border-t border-white/[0.08] px-4 py-3 md:px-5">
              <Brain className="h-3.5 w-3.5 text-blue-300/80" />
              <p className="text-xs text-white/70">{t("Everything flows through Horus")}</p>
            </div>
          </div>
        </motion.div>

        {/* Horus chat snippet */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mx-auto mt-8 max-w-xl md:mt-9"
        >
          <div className="mb-3 flex items-center justify-center gap-2">
            <Brain className="h-3.5 w-3.5 text-primary" />
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
              {t("Ask Horus")}
            </span>
          </div>
          <div className="space-y-3 rounded-2xl border border-white/[0.12] bg-white/[0.045] p-4 text-left backdrop-blur-sm md:p-5">
            <div className="rounded-xl border border-white/[0.12] bg-background/60 px-3.5 py-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/60">
                {t("Quality team")}
              </p>
              <p className="mt-1 text-sm text-foreground/90">
                {t("What's missing for ISO 21001 criterion 6.3 before our review?")}
              </p>
            </div>
            <div className="rounded-xl border border-primary/20 bg-primary/[0.06] px-3.5 py-2.5">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-blue-300">
                <Brain className="h-3 w-3" />
                {t("Horus")}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">
                {t("3 gaps flagged. Priority: curriculum mapping document")}{" "}
                <span className="font-semibold text-amber-400/90">{t("Critical")}</span>
                {t(", assessment rubric alignment")}{" "}
                <span className="font-semibold text-foreground/70">{t("High")}</span>
                {t(". Draft remediation steps are ready.")}
              </p>
            </div>
          </div>
          <p className="mt-2.5 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-white/35">
            {t("Illustrative example with sample data")}
          </p>
        </motion.div>

      </div>
    </section>
  )
}
