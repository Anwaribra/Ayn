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
    <footer className="relative bg-[linear-gradient(180deg,#f5f8fd_0%,#eef2f8_100%)] px-3 pb-[6.5rem] pt-6 sm:px-5 sm:pb-6">
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-6xl overflow-hidden rounded-[22px] border border-white/70 bg-white/75 px-5 pb-6 pt-8 md:pb-7 md:pt-9 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(15,23,42,0.05),0_18px_44px_-26px_rgba(15,23,42,0.3)] backdrop-blur-2xl md:rounded-[26px] md:px-8 md:pb-7 md:pt-9">
        <div className="mb-7 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/" className="group mb-6 inline-block transition-opacity hover:opacity-90">
              <AynLogo size="md" isArabic={isArabic} variant="on-light" />
            </Link>

            <p className="mb-6 max-w-md text-[14px] font-light leading-relaxed text-slate-600">
              {t("AI-powered quality assurance and compliance platform for educational institutions. Map evidence, identify gaps, and execute actions with minimal effort.")}
            </p>

          </div>
          <div className="md:col-span-2 lg:col-span-4">
            <div className="max-w-sm">
              <h4 className="mb-1 text-[13px] font-medium text-slate-900">{t("Stay in the loop")}</h4>
              <p className="mb-3 text-xs font-light text-slate-500">{t("Product updates and pilot announcements.")}</p>
              <form
                onSubmit={handleNewsletter}
                className="flex items-center rounded-[1.25rem] border border-slate-900/10 bg-white p-1 transition-all duration-300 focus-within:border-primary/50 focus-within:bg-white"
              >
                <input
                  type="email"
                  name="email"
                  required
                  disabled={newsletterLoading}
                  placeholder="you@institution.edu"
                  className="w-full border-none bg-transparent px-4 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={newsletterLoading}
                  className="flex shrink-0 items-center justify-center gap-1.5 sheen-blue-soft rounded-xl px-4 py-2 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 disabled:opacity-70"
                >
                  {newsletterLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : t("Subscribe")}
                </button>
              </form>
              <button
                type="button"
                onClick={() => onOpenDemo?.("demo")}
                className="mt-3 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900"
              >
                {t("Prefer a walkthrough? Book a demo →")}
              </button>
            </div>
          </div>


          <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:col-span-4">
            {Object.entries(links).map(([category, items]) => (
              <div key={t(category)} className={`flex flex-col${category === "Company" ? " col-span-2 sm:col-span-1" : ""}`}>
                <h4 className="mb-3 text-[13px] font-semibold tracking-wide text-slate-900 lg:mb-4">{t(category)}</h4>
                <ul className={category === "Company" ? "grid flex-1 grid-cols-2 gap-x-6 gap-y-2.5 sm:block sm:space-y-2.5" : "flex-1 space-y-2.5"}>
                  {items.map(({ label, href }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="group flex items-center text-sm font-light text-slate-600 transition-colors duration-300 hover:text-white"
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

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-slate-900/10 pt-5 sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-light text-slate-600">
            <p>© {new Date().getFullYear()} {t("Ayn Platform")}. {t("All rights reserved.")}</p>
            {LANDING_AR_READY && <LanguagePill className="border-slate-900/10 bg-white/70 text-slate-700 hover:bg-white hover:text-slate-900" />}
            <BuiltByThinker className="text-slate-700" />
          </div>
          <div className="flex items-center gap-6 text-[13px] font-light text-slate-500">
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
