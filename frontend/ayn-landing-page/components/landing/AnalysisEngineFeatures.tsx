"use client"

import { motion } from "framer-motion"
import { Database, Brain, GitMerge, LineChart, ShieldCheck } from "lucide-react"

const FEATURES = [
  {
    id: "evidence",
    title: "Evidence Vault",
    description:
      "Auto-maps uploaded documents to the right compliance criterion using AI, at institutional volume and without manual tagging.",
    icon: Database,
  },
  {
    id: "analysis",
    title: "Horus Gap Analysis",
    description:
      "Detects compliance gaps and risk priorities as evidence lands, with the action each one needs.",
    icon: Brain,
  },
  {
    id: "workflow",
    title: "Workflow Engine",
    description:
      "Turns recommendations into approved, assigned actions with a fully traceable audit log.",
    icon: GitMerge,
  },
  {
    id: "analytics",
    title: "Readiness Analytics",
    description:
      "Tracks evidence coverage and action velocity from one panel, per standard and per faculty.",
    icon: LineChart,
  },
  {
    id: "security",
    title: "Zero-Trust Security",
    description:
      "Every piece of evidence is isolated, encrypted at rest and in transit, and access is role-scoped.",
    icon: ShieldCheck,
  },
]

export function AnalysisEngineFeatures() {
  return (
    <section id="features" className="relative mx-auto max-w-6xl px-6 py-16 md:py-20 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-12 max-w-2xl text-center md:mb-16"
      >
        <span className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.2em] text-primary/90">
          Platform capabilities
        </span>
        <h2 className="text-balance mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
          Intelligence in every workflow.
        </h2>
        <p className="text-base font-light leading-relaxed text-white/75 md:text-lg">
          Auto-tagging evidence, detecting gaps and closing actions, in one system.
        </p>
      </motion.div>

      {/* Three tiles, then two wider ones. Every tile is the same height. */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {FEATURES.map((feature, index) => {
          const Icon = feature.icon
          const wide = index >= 3
          return (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className={
                wide
                  ? "lg:col-span-3"
                  : "lg:col-span-2"
              }
            >
              <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.05]">
                <span className="mb-6 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-primary">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <h3 className="mb-2 text-lg font-semibold tracking-tight text-white">
                  {feature.title}
                </h3>
                <p className="text-sm font-light leading-relaxed text-white/72">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
