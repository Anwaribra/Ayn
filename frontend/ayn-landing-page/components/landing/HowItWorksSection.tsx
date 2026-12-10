"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Database, Brain } from "lucide-react"
import { cn } from "@/lib/utils"

const STEPS = [
  {
    number: "01",
    title: "Upload evidence",
    description:
      "Drag in policies, course files and records. Ayn organises them and tags each document to the right compliance criterion.",
  },
  {
    number: "02",
    title: "Horus maps gaps",
    description:
      "Horus reads across your evidence, maps gaps to ISO, NCAAA and global frameworks, and ranks what to fix first.",
  },
  {
    number: "03",
    title: "Execute actions",
    description:
      "Turn recommendations into traceable workflow steps. Assign, review and close compliance actions from one view.",
  },
  {
    number: "04",
    title: "Stay audit-ready",
    description:
      "Live readiness dashboards and exportable reports keep the team aligned long before an accreditation visit.",
  },
]

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section id="how-it-works" className="relative overflow-hidden px-6 py-16 md:py-24 scroll-mt-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 max-w-2xl md:mb-16"
        >
          <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            How it works
          </span>
          <h2 className="text-balance mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            From evidence to audit-ready{" "}
            <span className="text-muted-foreground">in four steps.</span>
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            Whether it&apos;s a single policy or a full institutional review cycle, the same workflow applies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-3">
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
                    "flex w-full gap-5 rounded-2xl border p-5 text-left transition-colors duration-300",
                    isActive
                      ? "border-border/80 bg-card/60"
                      : "border-transparent bg-transparent hover:bg-card/40"
                  )}
                >
                  <span className="mt-0.5 font-mono text-sm font-bold text-foreground/60">
                    {step.number}
                  </span>
                  <span>
                    <h3 className="mb-1.5 text-base font-bold text-foreground">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {step.description}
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
            className="relative flex min-h-[420px] items-center justify-center lg:min-h-[480px]"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage: "radial-gradient(rgba(0,0,0,0.08) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
                maskImage: "radial-gradient(circle at center, black 30%, transparent 72%)",
                WebkitMaskImage: "radial-gradient(circle at center, black 30%, transparent 72%)",
              }}
            />

            <div className="relative z-10 flex w-full max-w-sm flex-col items-center gap-6">
              <div
                className={cn(
                  "light-card relative w-full rounded-2xl border px-6 py-4 text-center transition-colors duration-300",
                  activeStep === 0 ? "border-foreground/25 bg-card/85" : "border-border/60 bg-card/70"
                )}
              >
                <span className="text-sm font-bold text-foreground">Evidence Vault</span>
                <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Upload · Auto-tag
                </span>
                <Database className="absolute -right-2 -top-2 h-6 w-6 text-foreground/70" />
              </div>

              <div className="h-8 w-px bg-foreground/25" />

              <div
                className={cn(
                  "light-card relative w-full rounded-2xl border px-6 py-4 text-center transition-colors duration-300",
                  activeStep === 1 ? "border-foreground/25 bg-card/85" : "border-border/60 bg-card/70"
                )}
              >
                <span className="text-sm font-bold text-foreground">Horus AI</span>
                <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Analyze · Map gaps
                </span>
                <Brain className="absolute -left-2 top-1/2 h-6 w-6 -translate-y-1/2 text-foreground/70" />
              </div>

              <div className="h-8 w-px bg-foreground/25" />

              <div className="flex w-[88%] justify-between gap-3">
                {["Workflows", "Reports"].map((label, i) => (
                  <div
                    key={label}
                    className={cn(
                      "light-card flex-1 rounded-xl border px-3 py-3 text-center transition-colors duration-300",
                      activeStep >= 2 + i ? "border-foreground/25 bg-card/85" : "border-border/60 bg-card/70"
                    )}
                  >
                    <span className="text-xs font-bold text-foreground">{label}</span>
                  </div>
                ))}
              </div>

              <p className="text-center font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Traceable · Audit-ready
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
