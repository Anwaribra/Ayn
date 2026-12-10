"use client"

import { motion } from "framer-motion"
import { Brain, FolderLock, ShieldCheck, GitCompare, Lightbulb } from "lucide-react"

const cards = [
  { icon: FolderLock, title: "Evidence", desc: "Auto-tagged and mapped to standards" },
  { icon: ShieldCheck, title: "Standards", desc: "ISO 21001, NCAAA, ABET, and more" },
  { icon: GitCompare, title: "Gap Analysis", desc: "Flags what's missing before audits" },
  { icon: Lightbulb, title: "Insights", desc: "Prioritized reports and remediation" },
]

export function HorusIntelligenceSection() {
  return (
    <section id="horus-intelligence" className="relative overflow-hidden px-6 py-16 md:py-20 scroll-mt-28">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mb-10 text-center"
        >
          <span className="mb-4 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
            Horus Engine
          </span>
          <h2 className="text-balance mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            One intelligence across every layer.
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Evidence, standards, gaps and insights, connected in one live system.
          </p>
        </motion.div>

        {/* The exchange is the centrepiece of the section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl"
        >
          <div className="mb-4 flex items-center justify-center gap-2">
            <Brain className="h-4 w-4 text-primary" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Ask Horus
            </span>
            <span className="rounded-md border border-foreground/15 bg-foreground/[0.04] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground/60">
              Example
            </span>
          </div>
          <div className="space-y-3 rounded-3xl border border-border/60 bg-card/50 p-4 text-left backdrop-blur-sm md:p-6">
            <div className="rounded-2xl border border-border/50 bg-background/60 px-5 py-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Quality team
              </p>
              <p className="mt-1.5 text-base text-foreground/90 md:text-lg">
                What&apos;s missing for ISO 21001 criterion 6.3 before our review?
              </p>
            </div>
            <div className="rounded-2xl border border-primary/25 bg-primary/[0.07] px-5 py-4">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                <Brain className="h-3.5 w-3.5" />
                Horus
              </p>
              <p className="mt-2 text-base leading-relaxed text-foreground/90 md:text-lg">
                3 gaps flagged. Priority: curriculum mapping document{" "}
                <span className="font-semibold text-amber-400/90">Critical</span>, assessment rubric alignment{" "}
                <span className="font-semibold text-foreground/70">High</span>. Draft remediation steps are ready.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Hub, then the four layers it reads from */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mx-auto mt-12 max-w-4xl"
        >
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-white/15" />
            <div className="flex items-center gap-2.5 rounded-full border border-primary/30 bg-primary/[0.08] px-4 py-2">
              <Brain className="h-4 w-4 text-primary" />
              <span className="text-xs font-semibold text-foreground">Horus AI</span>
            </div>
            <div className="h-px flex-1 bg-white/15" />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.06, duration: 0.4 }}
                className="rounded-2xl border border-border/60 bg-card/50 p-5 transition-colors hover:border-primary/25 hover:bg-card/70"
              >
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-primary/15 bg-primary/[0.07] text-primary">
                  <card.icon className="h-5 w-5" />
                </span>
                <h3 className="mb-1 text-base font-bold text-foreground">{card.title}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
