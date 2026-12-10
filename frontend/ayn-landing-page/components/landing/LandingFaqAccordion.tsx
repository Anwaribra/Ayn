"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus, Zap, ShieldCheck, Users, Lock, SlidersHorizontal, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

const FAQ_ITEMS = [
  {
    icon: Zap,
    question: "How does Ayn reduce accreditation effort?",
    answer:
      "Ayn keeps the full cycle in one flow: Evidence Vault auto-tags documents, Horus AI maps them to ISO 21001 and NCAAA criteria, then Gap Analysis ranks what is missing. The team moves from manual collection to audit-ready actions in minutes.",
  },
  {
    icon: ShieldCheck,
    question: "Can we trust the AI output for external audits?",
    answer:
      "Ayn keeps evidence, standard mapping, detected gaps and follow-up actions in one traceable workflow. Quality leaders review the rationale and close actions with a clear audit trail, instead of fragmented spreadsheets and email threads.",
  },
  {
    icon: Users,
    question: "Does it support cross-campus collaboration?",
    answer:
      "Yes. Faculty and departments contribute evidence directly, while quality managers monitor a single readiness dashboard, so execution is visible long before formal visits.",
  },
  {
    icon: Lock,
    question: "What security standards do you comply with?",
    answer:
      "Ayn offers localized hosting, end-to-end encryption (AES-256 in transit and at rest), role-based access control, and compliance with local data protection regulations for educational institutions.",
  },
  {
    icon: SlidersHorizontal,
    question: "Can we customize compliance frameworks or use local rubrics?",
    answer:
      "Yes. Built-in mappings cover standards such as ISO 21001, NCAAA and ABET, and you can define custom templates and criteria checklists for your own internal frameworks.",
  },
  {
    icon: Clock,
    question: "How long does onboarding typically take for a university?",
    answer:
      "Setup takes less than a day. Most teams are trained and importing active evidence within one to two weeks, supported by our integration engineers.",
  },
]

export function LandingFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="landing-faq" className="relative overflow-hidden bg-transparent px-6 py-16 md:py-20">
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        <div className="mb-10 text-center">
          <span className="mb-4 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
            Questions
          </span>
          <h2 className="text-balance mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Everything you need <br className="hidden sm:block" /> to know.
          </h2>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
            The questions quality teams ask before they start.
          </p>
        </div>

        <div className="w-full">
          {FAQ_ITEMS.map((item, index) => {
            const Icon = item.icon
            const isOpen = openIndex === index
            return (
              <motion.div
                key={item.question}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="border-b border-border/40 last:border-0"
              >
                <button
                  type="button"
                  className="group flex w-full cursor-pointer items-center gap-4 py-5 text-left focus:outline-none"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300",
                      isOpen
                        ? "bg-primary/[0.12] text-primary"
                        : "bg-muted-foreground/[0.08] text-foreground/70 group-hover:bg-primary/[0.08] group-hover:text-primary"
                    )}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                  <span
                    className={cn(
                      "flex-1 text-base font-semibold tracking-tight transition-colors duration-300 md:text-lg",
                      isOpen ? "text-foreground" : "text-foreground/80 group-hover:text-foreground"
                    )}
                  >
                    {item.question}
                  </span>
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                      isOpen
                        ? "border-primary/35 bg-primary/10 text-primary"
                        : "border-foreground/25 bg-card/70 text-foreground group-hover:border-primary/40 group-hover:text-primary"
                    )}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" strokeWidth={2.4} />
                    ) : (
                      <Plus className="h-4 w-4" strokeWidth={2.4} />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <motion.p
                        initial={{ y: -6, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.25, delay: 0.08, ease: "easeOut" }}
                        className="pb-6 pl-[52px] pr-4 text-[15px] leading-relaxed text-muted-foreground"
                      >
                        {item.answer}
                      </motion.p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/faq/"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            Read the full framework guides
            <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
