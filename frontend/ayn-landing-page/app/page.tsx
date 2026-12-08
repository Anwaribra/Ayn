"use client"

import { useState } from "react"
import { useT } from "@/lib/landing-i18n"
import { useUiLanguage } from "@/lib/ui-language-context"
import dynamic from "next/dynamic"
import { LandingNavbar }           from "@/components/landing/LandingNavbar"
import { Hero }                    from "@/components/landing/Hero"
import { EvidenceFlow }            from "@/components/landing/EvidenceFlow"
import { ProductShowcase }         from "@/components/landing/ProductShowcase"
import { DarkCardReveal }          from "@/components/landing/dark-card-reveal"
import { SectionSkeleton } from "@/components/landing/landing-utils"

const HorusIntelligenceSection = dynamic(() => import("@/components/landing/HorusIntelligenceSection").then(mod => mod.HorusIntelligenceSection), { loading: () => <SectionSkeleton /> })
const AnalysisEngineFeatures = dynamic(() => import("@/components/landing/AnalysisEngineFeatures").then(mod => mod.AnalysisEngineFeatures), { loading: () => <SectionSkeleton /> })
const HowItWorksSection = dynamic(() => import("@/components/landing/HowItWorksSection").then(mod => mod.HowItWorksSection), { loading: () => <SectionSkeleton /> })
const ComparisonTable = dynamic(() => import("@/components/landing/ComparisonTable").then(mod => mod.ComparisonTable), { loading: () => <SectionSkeleton /> })
const AboutSection = dynamic(() => import("@/components/landing/AboutSection").then(mod => mod.AboutSection), { loading: () => <SectionSkeleton /> })
const SecurityStrip = dynamic(() => import("@/components/landing/SecurityStrip").then(mod => mod.SecurityStrip), { loading: () => <SectionSkeleton /> })
const PricingSection = dynamic(() => import("@/components/landing/PricingSection").then(mod => mod.PricingSection), { loading: () => <SectionSkeleton /> })
const LandingFaqAccordion = dynamic(() => import("@/components/landing/LandingFaqAccordion").then(mod => mod.LandingFaqAccordion), { loading: () => <SectionSkeleton /> })
const FinalCtaSection = dynamic(() => import("@/components/landing/FinalCtaSection").then(mod => mod.FinalCtaSection), { loading: () => <SectionSkeleton /> })
const LandingFooter = dynamic(() => import("@/components/landing/LandingFooter").then(mod => mod.LandingFooter), { loading: () => <SectionSkeleton /> })

const DemoModal = dynamic(() => import("@/components/landing/DemoModal").then(mod => mod.DemoModal), { ssr: false })
const HorusLandingAssistant = dynamic(() => import("@/components/landing/HorusLandingAssistant").then(mod => mod.HorusLandingAssistant), { ssr: false })


/** Transparent page background to let globals.css gradient shine */
const PAGE_BG = "transparent"

export default function Home() {
  const t = useT()
  const { isArabic } = useUiLanguage()
  const [demoOpen, setDemoOpen] = useState(false)
  const [demoType, setDemoType] = useState<"demo" | "pricing">("demo")
  const triggerDemo = (type: "demo" | "pricing" = "demo") => {
    setDemoType(type)
    setDemoOpen(true)
  }

  return (
    <div className="landing-scale" dir={isArabic ? "rtl" : "ltr"} style={{ backgroundColor: PAGE_BG, minHeight: "100vh" }}>

      {/* Skip-nav */}
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-[200%] rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-lg outline-none focus:translate-y-0 focus:ring-2 focus:ring-primary transition-transform"
      >
        {t("Skip to main content")}
      </a>

      <LandingNavbar onOpenDemo={triggerDemo} />

      {/* ── Hero ── */}
      <div id="main-content" className="relative scroll-mt-28 pt-24 md:pt-28 text-foreground overflow-hidden">
        {/* One static wash for the whole hero block. It starts at the very top of
            the page so there is no edge where it begins, and fades to nothing
            before the block ends so there is no edge where it stops. */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[860px] overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(30,41,59,0.055)_0%,rgba(30,41,59,0.025)_45%,rgba(30,41,59,0)_100%)]" />
          <div className="absolute left-1/2 top-[-28%] h-[720px] w-[1180px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(30,41,59,0.06),rgba(30,41,59,0))]" />
        </div>
        <Hero onOpenDemo={triggerDemo} />
      </div>

      {/* ── Evidence flow: what the hero shows, explained ── */}
      <div style={{ backgroundColor: PAGE_BG }} className="text-foreground">
        <EvidenceFlow />
      </div>

      {/* ── Dark: Horus + Features ── */}
      <div className="px-5 md:px-8">
        <DarkCardReveal flat>
          <div className="dark-features-card group" data-section-theme="dark">
            <HorusIntelligenceSection />
            <AnalysisEngineFeatures />
          </div>
        </DarkCardReveal>
      </div>

      {/* ── Product showcase ── */}
      <div style={{ backgroundColor: PAGE_BG }} className="text-foreground">
        <ProductShowcase />
      </div>

      {/* ── How It Works ── */}
      <div style={{ backgroundColor: PAGE_BG }} className="text-foreground">
        <HowItWorksSection />
      </div>

      {/* ── Comparison Table ── */}
      <div style={{ backgroundColor: PAGE_BG }} className="text-foreground">
        <ComparisonTable />
      </div>

      {/* ── About ── */}
      <div style={{ backgroundColor: PAGE_BG }} className="text-foreground">
        <AboutSection />
      </div>

      {/* ── Security strip ── */}
      <div style={{ backgroundColor: PAGE_BG }} className="text-foreground">
        <SecurityStrip />
      </div>

      {/* ── Early Access / Demo ── */}
      <div className="px-5 md:px-8">
        <DarkCardReveal>
          <div data-section-theme="dark" className="transition-transform duration-500 hover:shadow-[0_20px_80px_rgba(0,0,0,0.4)]">
            <PricingSection onOpenDemo={triggerDemo} />
          </div>
        </DarkCardReveal>
      </div>

      {/* ── FAQ ── */}
      <div style={{ backgroundColor: PAGE_BG }} className="text-foreground">
        <LandingFaqAccordion />
      </div>

      {/* ── Final CTA ── */}
      <div style={{ backgroundColor: PAGE_BG }} className="text-foreground">
        <FinalCtaSection onOpenDemo={triggerDemo} />
      </div>

      {/* ── Footer ── */}
      <div className="px-5 md:px-8 pb-6 md:pb-8">
        <DarkCardReveal>
          <div data-section-theme="dark">
            <LandingFooter onOpenDemo={triggerDemo} />

            {/* Room under the last line of the page for the floating phone dock,
                so nothing is trapped beneath it when the page is scrolled out. */}
            <div aria-hidden className="h-24 md:hidden" />
          </div>
        </DarkCardReveal>
      </div>

      <style>{`
        .dark-features-card {
          position: relative;
        }
        .dark-card-base--flat {
          /* 4px over the product frame above it (12 on phones, 16 on desktop),
             so the band reads as its own surface rather than the same card twice. */
          border-radius: 16px;
          overflow: hidden;
        }
        @media (min-width: 768px) {
          .dark-card-base--flat {
            border-radius: 20px;
          }
        }
        .dark-features-card::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(circle at 15% 10%, rgba(59,130,246,0.08), transparent 40%),
            radial-gradient(circle at 85% 85%, rgba(14,165,233,0.08), transparent 40%);
        }
      `}</style>

      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} defaultType={demoType} />
      <HorusLandingAssistant />
    </div>
  )
}
