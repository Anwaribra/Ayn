"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { SessionChecker } from "@/components/landing/SessionChecker"
import { LandingNavbar } from "@/components/landing/LandingNavbar"
import { ThinkerLanding } from "@/components/landing/ThinkerLanding"
import { LandingFooter } from "@/components/landing/LandingFooter"

const DemoModal = dynamic(() => import("@/components/landing/DemoModal").then(mod => mod.DemoModal), { ssr: false })
const HorusLandingAssistant = dynamic(() => import("@/components/landing/HorusLandingAssistant").then(mod => mod.HorusLandingAssistant), { ssr: false })

export default function Home() {
  const [demoOpen, setDemoOpen] = useState(false)
  const [demoType, setDemoType] = useState<"demo" | "pricing">("demo")

  const triggerDemo = (type: "demo" | "pricing" = "demo") => {
    setDemoType(type)
    setDemoOpen(true)
  }

  return (
    <div dir="ltr" className="min-h-screen">
      <SessionChecker />
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-[200%] rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-lg outline-none transition-transform focus:translate-y-0 focus:ring-2 focus:ring-primary"
      >
        Skip to main content
      </a>
      <LandingNavbar onOpenDemo={triggerDemo} />
      <main id="main-content">
        <ThinkerLanding onOpenDemo={triggerDemo} />
      </main>
      <div className="px-3 pb-6 sm:px-6 md:px-8 md:pb-8">
        <div data-section-theme="dark" style={{ borderRadius: "1.75rem", overflow: "hidden", backgroundColor: "#050810" }}>
          <LandingFooter onOpenDemo={triggerDemo} />
        </div>
      </div>
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} defaultType={demoType} />
      <HorusLandingAssistant />
    </div>
  )
}
