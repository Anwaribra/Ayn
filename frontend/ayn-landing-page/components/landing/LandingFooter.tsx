"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Mail, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { BuiltByThinker } from "@/components/built-by-thinker"
import { AynLogo } from "@/components/ayn-logo"
import { useUiLanguage } from "@/lib/ui-language-context"
import { LanguagePill } from "@/components/language-pill"
import { useT, LANDING_AR_READY } from "@/lib/landing-i18n"

const CONTACT_EMAIL = "anwarmousa100@gmail.com"

const links = {
  Product: [
    { label: "Horus AI", href: "/#horus-intelligence" },
    { label: "Features", href: "/#features" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Compare", href: "/#comparison" },
    { label: "Get Started", href: "/signup" },
  ],
  Standards: [
    { label: "ISO 21001", href: "/faq#standards" },
    { label: "NCAAA", href: "/faq#standards" },
    { label: "MOE Frameworks", href: "/faq#standards" },
    { label: "Custom Frameworks", href: "/faq#standards" },
  ],
  Company: [
    { label: "About", href: "/#about" },
    { label: "Security", href: "/#security" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: `mailto:${CONTACT_EMAIL}` },
    { label: "Log in", href: "/login" },
    { label: "Sign up", href: "/signup" },
  ],
}

export function LandingFooter({
  onOpenDemo,
}: {
  onOpenDemo?: (type: "demo" | "pricing") => void
}) {
  const t = useT()
  const { isArabic } = useUiLanguage()
  const [newsletterLoading, setNewsletterLoading] = useState(false)

  const handleNewsletter = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim()
    if (!email) return

    setNewsletterLoading(true)
    try {
      const res = await fetch("/api/access-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Newsletter",
          email,
          institution: "Mailing list",
          role: "Subscriber",
          type: "demo",
        }),
      })
      if (!res.ok) throw new Error("Request failed")
      toast.success("You're on the list", {
        description: "We'll share product updates at that address.",
      })
      form.reset()
    } catch {
      toast.error("Couldn't subscribe right now", {
        description: `Email us at ${CONTACT_EMAIL} and we'll add you manually.`,
      })
    } finally {
      setNewsletterLoading(false)
    }
  }

  return (
    <footer className="relative overflow-hidden bg-transparent">
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-20 md:pb-10 pt-16 md:px-8">
        <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-3">
            <Link href="/" className="group mb-6 inline-block transition-opacity hover:opacity-90">
              <AynLogo size="md" isArabic={isArabic} variant="on-dark" />
            </Link>

            <p className="mb-6 max-w-md text-[14px] font-light leading-relaxed text-white/50">
              {t("AI-powered quality assurance and compliance platform for educational institutions. Map evidence, identify gaps, and execute actions with minimal effort.")}
            </p>

            <div className="mb-8 max-w-sm">
              <h4 className="mb-1 text-[13px] font-medium text-white/90">{t("Stay in the loop")}</h4>
              <p className="mb-3 text-xs font-light text-white/40">{t("Product updates and pilot announcements.")}</p>
              <form
                onSubmit={handleNewsletter}
                className="flex items-center rounded-[1.25rem] border border-white/10 bg-white/[0.03] p-1 transition-all duration-300 focus-within:border-primary/50 focus-within:bg-white/[0.05]"
              >
                <input
                  type="email"
                  name="email"
                  required
                  disabled={newsletterLoading}
                  placeholder="you@institution.edu"
                  className="w-full border-none bg-transparent px-4 py-2 text-sm text-white outline-none placeholder:text-white/30 disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={newsletterLoading}
                  className="flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-colors hover:bg-white/90 disabled:opacity-70"
                >
                  {newsletterLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : t("Subscribe")}
                </button>
              </form>
              <button
                type="button"
                onClick={() => onOpenDemo?.("demo")}
                className="mt-3 text-xs font-medium text-white/50 transition-colors hover:text-white"
              >
                {t("Prefer a walkthrough? Book a demo →")}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-3">
            {Object.entries(links).map(([category, items]) => (
              <div key={t(category)} className="flex flex-col">
                <h4 className="mb-5 text-[13px] font-semibold tracking-wide text-white/90">{t(category)}</h4>
                <ul className="flex-1 space-y-4">
                  {items.map(({ label, href }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="group flex items-center text-sm font-light text-white/50 transition-colors duration-300 hover:text-white"
                      >
                        <span className="relative">
                          {t(label)}
                          <span className="absolute -bottom-1 left-0 h-px w-0 bg-white/30 transition-all duration-300 group-hover:w-full" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-light text-white/40">
            <p>© {new Date().getFullYear()} {t("Ayn Platform")}. {t("All rights reserved.")}</p>
            {LANDING_AR_READY && <LanguagePill className="border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white" />}
            <BuiltByThinker className="text-white" />
          </div>
          <div className="flex items-center gap-6 text-[13px] font-light text-white/40">
            <Link href="/privacy" className="transition-colors hover:text-white">
              {t("Privacy Policy")}
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              {t("Terms of Service")}
            </Link>
            <Link href="/security" className="transition-colors hover:text-white">
              {t("Security")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
