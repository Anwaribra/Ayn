"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import dynamic from "next/dynamic"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ShinyButton } from "./landing-utils"
import { useT } from "@/lib/landing-i18n"

const HeroDashboardPreview = dynamic(() => import("./HeroDashboardPreview").then(mod => mod.HeroDashboardPreview), { ssr: false })

const STANDARDS = [
  "ISO 21001", "NCAAA", "MOE Frameworks", "ABET", "QS Standards",
  "EFQM", "CBUAE", "ISO 9001", "ANAB", "WASC",
]

export function Hero({ onOpenDemo }: { onOpenDemo: (type: "demo" | "pricing") => void }) {
  const t = useT()
  return (
    <section className="relative overflow-hidden px-5 pb-14 pt-10 md:px-8 md:pb-20 md:pt-12">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border/50 to-transparent z-20" />
        
        {/* No local wash here: it would be clipped at the section bounds and
            leave a visible seam. The page-level wash covers the whole hero. */}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <motion.h1
          className="mb-6 max-w-4xl text-5xl font-bold leading-[1.08] tracking-[-0.035em] text-foreground sm:text-6xl xl:text-7xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          {t("From evidence chaos to")}{" "}
          <span className="text-sheen-blue inline-block whitespace-nowrap pb-2">
            {t("audit-ready.")}
          </span>
        </motion.h1>

        <motion.p
          className="mb-8 max-w-xl text-lg font-light leading-relaxed text-muted-foreground"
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
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
            <ShinyButton
              onClick={() => onOpenDemo("demo")}
              className="sheen-blue-soft w-full rounded-full px-8 py-5 text-base font-bold text-primary-foreground shadow-[0_10px_36px_-12px_rgba(0,122,255,0.75)] transition-all sm:w-auto"
            >
              {t("Book a Demo")}
              <ArrowRight className="ml-2 h-5 w-5" />
            </ShinyButton>
          </motion.div>
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
            <Button
              size="lg"
              variant="outline"
              asChild
              className="w-full rounded-full border-border/60 bg-background/50 backdrop-blur-md px-8 py-5 text-base font-medium text-foreground transition-all sm:w-auto"
            >
              <Link href="/signup">{t("Create account")}</Link>
            </Button>
          </motion.div>
        </motion.div>

      </div>

      {/* The product itself: real size, edge to edge, cropped by the fold.
          It plays once on load and holds; nothing here loops. */}
      <motion.div
        initial={{ opacity: 0, y: 28, rotateX: 9, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        transition={{ delay: 0.42, duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformPerspective: 1400, transformOrigin: "50% 0%" }}
        className="relative z-10 -mx-5 mt-6 md:-mx-8 md:mt-8"
      >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-10 top-12 h-[65%] rounded-[40px] bg-[radial-gradient(closest-side,rgba(37,99,235,0.12),rgba(37,99,235,0))]"
          />
          <HeroDashboardPreview />
          <p className="mt-3 px-5 text-center text-[11px] font-light tracking-wide text-muted-foreground/80 md:px-8">
            {t("Illustrative example with sample data")}
          </p>
        </motion.div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-10 w-full overflow-hidden md:mt-12"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <div className="flex group w-max">
            <div className="hero-marquee flex items-center gap-8 md:gap-12">
              {STANDARDS.map((s) => (
                <span key={s} className="inline-flex shrink-0 items-center gap-3">
                  <span className="whitespace-nowrap text-sm font-medium tracking-wide text-muted-foreground/70 md:text-base">
                    {s}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-primary/40" />
                </span>
              ))}
            </div>
            <div className="hero-marquee flex items-center gap-8 md:gap-12" aria-hidden>
              {STANDARDS.map((s) => (
                <span key={s + "_dup"} className="inline-flex shrink-0 items-center gap-3">
                  <span className="whitespace-nowrap text-sm font-medium tracking-wide text-muted-foreground/70 md:text-base">
                    {s}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-primary/40" />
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
