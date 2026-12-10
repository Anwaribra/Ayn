"use client"

import { motion } from "framer-motion"
import { Lock, Shield, FileCheck, Building2 } from "lucide-react"

const TRUST_ITEMS = [
  { icon: Lock, label: "AES-256 encryption" },
  { icon: Shield, label: "Role-based access" },
  { icon: FileCheck, label: "Full audit trail" },
  { icon: Building2, label: "Workspace isolation" },
]

export function SecurityStrip() {
  return (
    <section id="security" className="relative scroll-mt-28 border-y border-border/50 px-6 py-6">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mx-auto flex max-w-6xl flex-col items-center gap-4 sm:flex-row sm:justify-between sm:gap-8"
      >
        <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/70">
          Security &amp; trust
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
          {TRUST_ITEMS.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-[13px] text-foreground/75">
              <Icon className="h-4 w-4 text-foreground/60" strokeWidth={1.6} />
              <span className="font-medium">{label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
