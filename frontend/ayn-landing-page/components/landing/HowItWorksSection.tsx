"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { useT } from "@/lib/landing-i18n"

const STAGES = [
  {
    time: "09:12",
    label: "UPLOAD · TAG & MAP",
    meta: "124 files",
    lines: [
      { name: "policy-cba-2026.pdf", state: "mapped · 6.3" },
      { name: "minutes-sep.pdf", state: "unmapped" },
    ],
  },
  {
    time: "09:12",
    label: "MAP · GAPS",
    meta: "18/26 covered",
    lines: [
      { name: "ISO 21001", state: "3 gaps" },
      { name: "NCAAA", state: "1 gap" },
    ],
  },
  {
    time: "09:14",
    label: "ACTIONS",
    meta: "2 open",
    lines: [
      { name: "curriculum mapping · P1", state: "Quality team" },
      { name: "rubric alignment · P2", state: "Faculty" },
    ],
  },
  {
    time: "09:15",
    label: "REPORT",
    meta: "72% readiness",
    lines: [{ name: "readiness-report.pdf", state: "export · PDF" }],
  },
]

const STEPS = [
  {
    number: "01",
    title: "Upload evidence",
    description:
      "Drag in policies, course files, and records. Ayn organises each document and tags it against the compliance criterion it belongs to.",
  },
  {
    number: "02",
    title: "Horus maps gaps",
    description:
      "Horus reads across your evidence, maps gaps to ISO, NCAAA, and global frameworks, and surfaces prioritised insights.",
  },
  {
    number: "03",
    title: "Execute actions",
    description:
      "Turn recommendations into traceable workflow steps. Assign, review, and close compliance actions from one unified view.",
  },
  {
    number: "04",
    title: "Stay audit-ready",
    description:
      "Live readiness dashboards and exportable reports keep your team aligned long before formal accreditation visits.",
  },
]

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0)
  const t = useT()

  return (
    <section id="how-it-works" className="relative overflow-hidden scroll-mt-24 px-5 py-14 md:px-8 md:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 max-w-2xl md:mb-10"
        >
          <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {t("How it works")}
          </span>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {t("From evidence to audit-ready")}{" "}
            <span className="text-muted-foreground">{t("in four steps.")}</span>
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            {t("Whether it's a single policy or a full institutional review cycle — the same workflow applies.")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            {STEPS.map((step, idx) => {
              const isActive = activeStep === idx
              return (
                <button
                  key={step.number}
                  type="button"
                  onMouseEnter={() => setActiveStep(idx)}
                  onFocus={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  className={cn(
                    "flex w-full gap-5 rounded-2xl border p-5 text-start transition-all duration-300",
                    isActive
                      ? "border-border/80 bg-card/70 shadow-[0_12px_40px_rgba(0,0,0,0.04)]"
                      : "border-transparent bg-transparent hover:border-border/50 hover:bg-card/40"
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 font-mono text-sm font-bold transition-colors",
                      isActive ? "text-foreground" : "text-muted-foreground/50"
                    )}
                  >
                    {step.number}
                  </span>
                  <span>
                    <h3
                      className={cn(
                        "mb-2 text-base font-bold transition-colors",
                        isActive ? "text-foreground" : "text-foreground/75"
                      )}
                    >
                      {t(step.title)}
                    </h3>
                    <p
                      className={cn(
                        "text-sm leading-relaxed transition-colors",
                        isActive ? "text-muted-foreground" : "text-muted-foreground/70"
                      )}
                    >
                      {t(step.description)}
                    </p>
                  </span>
                </button>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="w-full"
          >
            {/* One run: evidence in at the top, report out at the bottom, one spine through it. */}
            <div className="overflow-hidden rounded-2xl border border-border/60 bg-card/70 shadow-[0_12px_40px_rgba(0,0,0,0.03)] backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-border/60 px-4 py-2.5 md:px-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  RUN · CBA-2026
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground/60">
                  {t("Sample")}
                </span>
              </div>

              <ol className="relative">
                <span aria-hidden className="absolute inset-y-4 start-[27px] w-px bg-border md:start-[31px]" />
                {STAGES.map((stage, i) => {
                  const isActive = activeStep === i
                  return (
                    <li
                      key={stage.label}
                      onMouseEnter={() => setActiveStep(i)}
                      className={cn(
                        "relative border-b border-border/40 px-4 py-3 transition-colors last:border-b-0 md:px-5",
                        isActive && "bg-muted/40"
                      )}
                    >
                      <div className="flex items-baseline gap-3">
                        <span
                          className={cn(
                            "relative z-10 grid h-3 w-3 shrink-0 translate-y-[2px] place-items-center rounded-full border bg-card transition-colors",
                            isActive ? "border-foreground/60" : "border-border"
                          )}
                        >
                          <span
                            className={cn(
                              "h-1 w-1 rounded-full transition-colors",
                              isActive ? "bg-foreground/70" : "bg-transparent"
                            )}
                          />
                        </span>
                        <span className="w-8 shrink-0 font-mono text-[10px] text-muted-foreground/70">
                          {stage.time}
                        </span>
                        <span
                          className={cn(
                            "font-mono text-[10px] uppercase tracking-[0.12em] transition-colors",
                            isActive ? "text-foreground" : "text-muted-foreground"
                          )}
                        >
                          {stage.label}
                        </span>
                        <span className="ms-auto shrink-0 font-mono text-[10px] text-muted-foreground/70">
                          {t(stage.meta)}
                        </span>
                      </div>
                      <ul className="mt-1.5 space-y-1 ps-[52px]">
                        {stage.lines.map((line) => (
                          <li key={line.name} className="flex items-baseline gap-2">
                            <span className="truncate font-mono text-[10.5px] text-foreground/70">
                              {line.name}
                            </span>
                            <span className="ms-auto shrink-0 font-mono text-[10px] text-muted-foreground/70">
                              {t(line.state)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </li>
                  )
                })}
              </ol>

              <div className="flex items-center justify-between border-t border-border/60 px-4 py-2.5 md:px-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {t("Evidence in, report out")}
                </span>
                <span className="font-mono text-[10px] text-muted-foreground/70">72%</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
