"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import dynamic from "next/dynamic"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useT } from "@/lib/landing-i18n"

const HeroDashboardPreview = dynamic(() => import("./HeroDashboardPreview").then(mod => mod.HeroDashboardPreview), { ssr: false })

const STANDARDS = [
  "ISO 21001", "NCAAA", "MOE Frameworks", "ABET", "QS Standards",
  "EFQM", "CBUAE", "ISO 9001", "ANAB", "WASC",
]

export function Hero({ onOpenDemo }: { onOpenDemo: (type: "demo" | "pricing") => void }) {
  const t = useT()
  return (
    <section className="relative overflow-hidden px-5 pb-10 pt-8 md:px-8 md:pb-14 md:pt-10">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border/50 to-transparent z-20" />
        
        {/* No local wash here: it would be clipped at the section bounds and
            leave a visible seam. The page-level wash covers the whole hero. */}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <motion.h1
          className="mb-5 max-w-[42rem] text-[2.125rem] font-bold leading-[1.06] tracking-[-0.025em] text-foreground sm:text-[2.75rem] xl:text-[3.375rem]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          {t("From evidence chaos to")}{" "}
          <span className="inline-block whitespace-nowrap">
            {t("audit-ready.")}
          </span>
        </motion.h1>

        <motion.p
          className="mb-7 max-w-[34rem] text-base font-light leading-[1.65] text-muted-foreground"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
        >
          {t("Map evidence to ISO, NCAAA, and global frameworks — then run guided compliance actions from the same AI workflow.")}
        </motion.p>

        <motion.div
          className="mb-10 flex w-full flex-col items-center justify-center gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
        >
          <div className="w-full sm:w-auto">
            <Button
              onClick={() => onOpenDemo("demo")}
              className="w-full rounded-[10px] bg-foreground px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90 sm:w-auto"
            >
              {t("Book a Demo")}
              <ArrowRight className="ms-1.5 h-4 w-4" />
            </Button>
          </div>
          <div className="w-full sm:w-auto">
            <Button
              variant="outline"
              asChild
              className="w-full rounded-[10px] border-slate-900/15 bg-white/70 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-white sm:w-auto"
            >
              <Link href="/signup">{t("Create account")}</Link>
            </Button>
          </div>
        </motion.div>

      </div>

      {/* The product itself: real size, edge to edge, cropped by the fold.
          It plays once on load and holds; nothing here loops. */}
      <motion.div
        initial={{ opacity: 0, y: 28, rotateX: 9, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        transition={{ delay: 0.42, duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformPerspective: 1400, transformOrigin: "50% 0%" }}
        className="relative z-10 mx-auto mt-7 w-full max-w-[1180px] md:mt-9"
      >
          <div className="overflow-hidden rounded-[14px] border border-slate-900/12 bg-white shadow-[0_24px_60px_-40px_rgba(15,23,42,0.45)]">
            <HeroDashboardPreview />
          </div>
          <p className="mt-2.5 text-center text-[11px] font-light tracking-wide text-muted-foreground/80">
            {t("Illustrative example with sample data")}
          </p>
        </motion.div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-8 w-full overflow-hidden md:mt-10"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <div className="flex group w-max">
            <div className="hero-marquee flex items-center gap-8 md:gap-12">
              {STANDARDS.map((s) => (
                <span key={s} className="inline-flex shrink-0 items-center gap-3">
                  <span className="whitespace-nowrap text-xs font-medium tracking-wide text-muted-foreground/70">
                    {s}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-foreground/25" />
                </span>
              ))}
            </div>
            <div className="hero-marquee flex items-center gap-8 md:gap-12" aria-hidden>
              {STANDARDS.map((s) => (
                <span key={s + "_dup"} className="inline-flex shrink-0 items-center gap-3">
                  <span className="whitespace-nowrap text-xs font-medium tracking-wide text-muted-foreground/70">
                    {s}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-foreground/25" />
                </span>
              ))}
            </div>
          </div>

          <style>{`
            @keyframes hero-marquee {
              from { transform: translateX(0); }
              to   { transform: translateX(-50%); }
            }
            .hero-marquee {
              animation: hero-marquee 32s linear infinite;
            }
            .group:hover .hero-marquee {
              animation-play-state: paused;
            }
          `}</style>
        </motion.div>
      </div>
    </section>
  )
}
