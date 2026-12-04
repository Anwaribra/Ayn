"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, FileCheck2, Scale, Search, Zap, ShieldCheck, Lock, KeyRound, BarChart3, Languages, ListChecks } from "lucide-react"

type Demo = (type?: "demo" | "pricing") => void

const spring = { type: "spring", stiffness: 260, damping: 22 } as const
const glass =
  "rounded-[26px] border border-foreground/10 bg-foreground/[0.035] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl"

const standards = [
  { name: "ISO 21001", value: 82 },
  { name: "NCAAA", value: 64 },
  { name: "NAQAAE", value: 71 },
  { name: "Custom framework", value: 38 },
]

const steps = [
  { icon: FileCheck2, title: "Upload evidence", text: "Drop in policies, course files and reports. Horus reads them and tags what each one proves." },
  { icon: Scale, title: "Map to standards", text: "Evidence links to the criteria of ISO 21001, NCAAA, NAQAAE or your own framework." },
  { icon: Search, title: "Find the gaps", text: "See weak coverage and missing documents long before an external review." },
  { icon: Zap, title: "Act on them", text: "Horus drafts the follow-up, assigns the task and asks before it changes anything." },
]

const features = [
  { icon: ListChecks, title: "Evidence Vault", text: "One searchable home for every document, linked to the criteria it supports." },
  { icon: Scale, title: "Standards Hub", text: "Import frameworks or build your own, with live coverage per criterion." },
  { icon: Search, title: "Gap analysis", text: "Severity-ranked gaps with remediation steps and exportable reports." },
  { icon: BarChart3, title: "Readiness analytics", text: "Track compliance over time by standard, department and cycle." },
  { icon: Zap, title: "Workflows", text: "Automations for tagging, reminders and weekly digests." },
  { icon: Languages, title: "Arabic and English", text: "Read, write and ask in both languages, with right-to-left layouts." },
]

const security = [
  { icon: Lock, title: "Encrypted", text: "TLS in transit and AES-256 at rest." },
  { icon: KeyRound, title: "Role-based access", text: "People see only the records their role allows." },
  { icon: ShieldCheck, title: "You approve changes", text: "Horus asks before any action that edits your data." },
]

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ ...spring, delay }}
    >
      {children}
    </motion.div>
  )
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 text-xs tracking-[0.02em] text-muted-foreground">{children}</p>
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="max-w-2xl text-[clamp(30px,4.4vw,52px)] font-medium leading-[1.04] tracking-[-0.05em]">{children}</h2>
}

export function ThinkerLanding({ onOpenDemo }: { onOpenDemo: Demo }) {
  return (
    <div className="text-foreground">
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-32 md:pt-40 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Eyebrow>AI-native quality assurance for education</Eyebrow>
          <h1 className="text-[clamp(44px,7.4vw,92px)] font-medium leading-[0.98] tracking-[-0.06em]">
            Audit-ready,
            <br />
            <span className="text-foreground/55">all year.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
            Ayn keeps your evidence, standards and gaps in one place. Horus, the built-in assistant, does the mapping and drafts the follow-up.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => onOpenDemo("demo")}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-transform duration-300 hover:-translate-y-0.5"
            >
              Book a demo <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href="/signup"
              className={`inline-flex h-12 items-center rounded-full px-6 text-sm transition-transform duration-300 hover:-translate-y-0.5 ${glass}`}
            >
              Create account
            </Link>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...spring, delay: 0.1 }}
          className={`${glass} p-6`}
          aria-label="Readiness preview"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Readiness</span>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] text-emerald-500">Horus active</span>
          </div>
          <p className="mt-5 text-6xl font-medium tracking-[-0.06em]">
            72<span className="text-3xl text-muted-foreground">%</span>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">across 4 tracked standards</p>
          <div className="mt-6 space-y-4">
            {standards.map((s, i) => (
              <div key={s.name}>
                <div className="mb-1.5 flex justify-between text-xs">
                  <span>{s.name}</span>
                  <span className="text-muted-foreground tabular-nums">{s.value}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
                  <motion.div
                    className="h-full rounded-full bg-primary"
                    initial={{ width: 0 }}
                    animate={{ width: `${s.value}%` }}
                    transition={{ ...spring, delay: 0.35 + i * 0.08 }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-foreground/[0.05] p-4 text-xs leading-relaxed text-muted-foreground">
            <span className="text-foreground">3 gaps</span> in clause 7.5 (documented information). Horus drafted the follow-up for review.
          </div>
        </motion.div>
      </section>

      {/* Standards */}
      <section id="about" className="mx-auto max-w-6xl px-5 pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 text-xs text-muted-foreground">Works with</span>
          {["ISO 21001", "NCAAA", "NAQAAE", "MOE frameworks", "Your own"].map(s => (
            <span key={s} className={`${glass} rounded-full px-4 py-2 text-xs`}>{s}</span>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20">
        <Reveal>
          <Eyebrow>How it works</Eyebrow>
          <H2>One loop from document to decision.</H2>
        </Reveal>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <motion.div whileHover={{ y: -4 }} transition={spring} className={`${glass} h-full p-6`}>
                <s.icon className="h-5 w-5 text-primary" strokeWidth={1.8} />
                <p className="mt-6 text-xs text-muted-foreground">0{i + 1}</p>
                <h3 className="mt-1 text-lg font-medium tracking-[-0.03em]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Horus */}
      <section id="horus-intelligence" className="mx-auto grid max-w-6xl scroll-mt-28 items-center gap-10 px-5 py-12 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>Horus</Eyebrow>
          <H2>
            An assistant that
            <br />
            <span className="text-foreground/55">knows your records.</span>
          </H2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            Ask in Arabic or English. Horus answers from your evidence and standards, reads uploaded files, and runs multi-step work. Anything that edits data waits for your approval.
          </p>
          <button
            onClick={() => onOpenDemo("demo")}
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-transform duration-300 hover:-translate-y-0.5"
          >
            See Horus work <ArrowRight className="h-4 w-4" />
          </button>
        </Reveal>
        <Reveal delay={0.08}>
          <div className={`${glass} space-y-3 p-5 text-sm`}>
            <div className="ml-auto max-w-[85%] rounded-2xl bg-foreground px-4 py-3 text-background">Which criteria still have no evidence?</div>
            <div className="max-w-[90%] rounded-2xl bg-foreground/[0.06] px-4 py-3 leading-relaxed">
              Three, all in clause 7.5. The strategic plan has no approval signature, and two audit reports are missing.
            </div>
            <div className="max-w-[90%] rounded-2xl border border-primary/30 bg-primary/10 px-4 py-3 leading-relaxed">
              I can draft the requests and assign them to the quality leads. Approve?
              <div className="mt-3 flex gap-2">
                <span className="rounded-full bg-primary px-3.5 py-1.5 text-xs text-primary-foreground">Approve</span>
                <span className="rounded-full bg-foreground/10 px-3.5 py-1.5 text-xs">Edit first</span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20">
        <Reveal>
          <Eyebrow>The platform</Eyebrow>
          <H2>Everything a quality office needs.</H2>
        </Reveal>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.05}>
              <motion.div whileHover={{ y: -3 }} transition={spring} className={`${glass} h-full p-6`}>
                <f.icon className="h-5 w-5 text-primary" strokeWidth={1.8} />
                <h3 className="mt-5 text-base font-medium tracking-[-0.02em]">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Before / with Ayn */}
      <section id="comparison" className="mx-auto max-w-6xl scroll-mt-28 px-5 pb-20">
        <div className="grid gap-3 md:grid-cols-2">
          <div className={`${glass} p-7`}>
            <p className="text-xs text-muted-foreground">Without Ayn</p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
              <li>Evidence scattered across drives and email</li>
              <li>Gaps found the week before the audit</li>
              <li>Spreadsheets to track every criterion</li>
              <li>Follow-up chased by hand</li>
            </ul>
          </div>
          <div className="rounded-[26px] border border-primary/30 bg-primary/10 p-7">
            <p className="text-xs text-primary">With Ayn</p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed">
              <li>One vault, linked to the criteria</li>
              <li>Gaps flagged the day evidence changes</li>
              <li>Live coverage per standard</li>
              <li>Horus drafts and assigns the follow-up</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Security */}
      <section id="security" className="mx-auto max-w-6xl scroll-mt-28 px-5 pb-20">
        <div className="grid gap-3 sm:grid-cols-3">
          {security.map(s => (
            <div key={s.title} className={`${glass} flex gap-4 p-6`}>
              <s.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.8} />
              <div>
                <h3 className="text-sm font-medium">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          More on <Link href="/security" className="text-foreground underline underline-offset-4">security</Link> and the{" "}
          <Link href="/faq" className="text-foreground underline underline-offset-4">FAQ</Link>.
        </p>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <Reveal>
          <div className={`${glass} flex flex-col items-start gap-6 p-8 md:flex-row md:items-center md:justify-between md:p-12`}>
            <h2 className="max-w-lg text-[clamp(28px,4vw,46px)] font-medium leading-[1.05] tracking-[-0.05em]">
              Walk into the next review already ready.
            </h2>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onOpenDemo("demo")}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-transform duration-300 hover:-translate-y-0.5"
              >
                Book a demo <ArrowRight className="h-4 w-4" />
              </button>
              <Link href="/pricing" className="inline-flex h-12 items-center rounded-full border border-foreground/15 px-6 text-sm transition-transform duration-300 hover:-translate-y-0.5">
                See pricing
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
