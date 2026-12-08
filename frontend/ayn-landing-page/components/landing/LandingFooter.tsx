"use client"

import { useState } from "react"
import Link from "next/link"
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
    { label: "Horus", href: "/#horus-intelligence" },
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
    { label: "Create account", href: "/signup" },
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
    <footer className="bg-[#f6f8fc] px-5 pb-[7rem] pt-2 md:px-8 md:pb-8">
      <div className="mx-auto w-full max-w-[1180px] rounded-[14px] border border-slate-900/12 bg-white px-6 py-7 md:px-9 md:py-8">
        {/* Top block: who this is, then the one action worth taking here. */}
        <div className="grid gap-8 md:grid-cols-[1fr_460px] md:items-start md:gap-12">
          <div>
            <Link href="/" className="mb-5 inline-block transition-opacity hover:opacity-80">
              <AynLogo size="md" isArabic={isArabic} variant="on-light" />
            </Link>
            <p className="mb-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-500">
              {t("Stay in the loop")}
            </p>
            <h3 className="mb-3 max-w-[420px] text-[1.75rem] font-bold leading-[1.15] tracking-[-0.02em] text-slate-900">
              {t("Product updates and pilot announcements.")}
            </h3>
            <p className="max-w-[440px] text-sm font-light leading-relaxed text-slate-600">
              {t("AI-powered quality assurance and compliance platform for educational institutions. Map evidence, identify gaps, and execute actions with minimal effort.")}
            </p>
          </div>

          <div className="md:pt-2">
            <form
              onSubmit={handleNewsletter}
              className="flex h-[50px] items-center gap-1 rounded-[10px] border border-slate-900/15 bg-white p-1 transition-colors focus-within:border-slate-900/35"
            >
              <Mail className="ms-2.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <input
                type="email"
                name="email"
                required
                disabled={newsletterLoading}
                placeholder="you@institution.edu"
                className="h-full w-full min-w-0 border-none bg-transparent px-1 text-sm text-slate-900 outline-none placeholder:text-slate-400 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={newsletterLoading}
                className="flex h-full shrink-0 items-center justify-center gap-1.5 rounded-[7px] bg-[#14161a] px-4 text-sm font-semibold text-white transition-colors hover:bg-black disabled:opacity-70"
              >
                {newsletterLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : t("Subscribe")}
              </button>
            </form>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 px-1">
              <button
                type="button"
                onClick={() => onOpenDemo?.("demo")}
                className="text-xs font-medium text-slate-600 transition-colors hover:text-slate-900"
              >
                {t("Prefer a walkthrough? Book a demo →")}
              </button>
              <span className="text-xs text-slate-300" aria-hidden>
                ·
              </span>
              <Link
                href="/signup"
                className="text-xs font-medium text-slate-600 transition-colors hover:text-slate-900"
              >
                {t("Create account")}
              </Link>
            </div>
          </div>
        </div>

        {/* Link columns: three groups, one baseline, nothing stretched. */}
        <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-slate-900/10 pt-7 sm:grid-cols-3 md:max-w-[620px]">
          {Object.entries(links).map(([category, items]) => (
            <div key={category} className="flex flex-col">
              <h4 className="mb-2.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-900">
                {t(category)}
              </h4>
              <ul className="space-y-2">
                {items.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-[13.5px] font-light leading-6 text-slate-600 transition-colors hover:text-slate-900"
                    >
                      {t(label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-slate-900/10 pt-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] font-light text-slate-500">
            <p>
              © {new Date().getFullYear()} {t("Ayn Platform")}. {t("All rights reserved.")}
            </p>
            {LANDING_AR_READY && (
              <LanguagePill className="border-slate-900/15 bg-white text-slate-700 hover:bg-white hover:text-slate-900" />
            )}
            <BuiltByThinker className="text-slate-500" />
          </div>
          <div className="flex items-center gap-5 text-[12.5px] font-light text-slate-500">
            <Link href="/privacy" className="transition-colors hover:text-slate-900">
              {t("Privacy Policy")}
            </Link>
            <Link href="/terms" className="transition-colors hover:text-slate-900">
              {t("Terms of Service")}
            </Link>
            <Link href="/security" className="transition-colors hover:text-slate-900">
              {t("Security")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
