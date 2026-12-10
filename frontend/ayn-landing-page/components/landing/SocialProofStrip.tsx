"use client"

import { motion } from "framer-motion"

/**
 * Framework row. Ayn's own workspace data is sample data, so there is no real
 * customer to name here and no quote to quote. What is real is the set of
 * frameworks the product maps evidence to, so that is what this row shows.
 */
const FRAMEWORKS = [
  "ISO 21001",
  "NCAAA",
  "MOE Frameworks",
  "ABET",
  "QS Standards",
  "EFQM",
  "CBUAE",
  "ISO 9001",
]

export function SocialProofStrip() {
  return (
    <section aria-label="Frameworks" className="px-6 py-8">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-5xl"
      >
        <p className="mb-2 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Frameworks Ayn covers
        </p>
        <p className="mb-5 text-center text-xs text-muted-foreground/70">
          Standards the product maps evidence to. Not customers, logos or certifications.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {FRAMEWORKS.map((name) => (
            <span
              key={name}
              className="text-sm font-semibold tracking-tight text-foreground/55"
            >
              {name}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
