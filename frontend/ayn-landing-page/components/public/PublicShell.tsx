"use client"

import Link from "next/link"
import { useState } from "react"

import s from "@/components/landing/thinker-landing.module.css"
import { MaterialButton } from "@/components/thinker-ui/MaterialControls"
import { BuiltByThinker } from "@/components/built-by-thinker"
import { LanguagePill } from "@/components/language-pill"
import { useUiLanguage } from "@/lib/ui-language-context"
import { publicCopy } from "@/lib/i18n-public"
import { PAPER_TOKENS } from "@/components/marketing/tokens"

/**
 * Shared chrome for the public pages: the same Thinker shell, header and footer
 * the landing uses, so pricing, FAQ and the legal pages stop looking like a
 * different site.
 */
export function PublicShell({
  active,
  children,
}: {
  active?: string
  children: React.ReactNode
}) {
  const { isArabic } = useUiLanguage()
  const c = publicCopy(isArabic)
  const [menuOpen, setMenuOpen] = useState(false)

  const links: Array<[string, string]> = [
    ["/", c.nav.home],
    ["/pricing/", c.nav.pricing],
    ["/faq/", c.nav.faq],
    ["/security/", c.nav.security],
  ]

  return (
    <div
      className={`ay-shell ${isArabic ? `${s.shell} ${s.shellAr}` : s.shell}`}
      style={PAPER_TOKENS}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <header className={`${s.header} ${s.publicHeader}`}>
        <div className={s.headerTop}>
          <Link href="/" className={s.brand} aria-label={isArabic ? "عين، الصفحة الرئيسية" : "Ayn home"}>
            {isArabic ? "عين" : "Ayn"}
          </Link>
          <div className={s.headerRight}>
            <Link href="/login" className={s.ghostLink}>
              {c.login}
            </Link>
            <span className={s.primaryCta}>
              <MaterialButton
                variant="graphite"
                onClick={() => {
                  window.location.href = "/signup/"
                }}
              >
                {c.demo}
              </MaterialButton>
            </span>
            <LanguagePill />
            <button
              type="button"
              className={s.menuButton}
              aria-expanded={menuOpen}
              aria-controls="public-nav"
              aria-label={menuOpen ? c.close : c.menu}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className={menuOpen ? `${s.menuIcon} ${s.menuIconOpen}` : s.menuIcon} aria-hidden="true" />
            </button>
          </div>
        </div>
        <nav
          id="public-nav"
          className={menuOpen ? `${s.nav} ${s.navOpen}` : s.nav}
          aria-label={c.menu}
        >
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setMenuOpen(false)} aria-current={active === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      </header>

      <main className={s.wrap}>{children}</main>

      <footer className={s.footer}>
        <div>
          <p className={s.footerBrand}>{isArabic ? "عين" : "Ayn"}</p>
          <p className={s.body} style={{ marginTop: 10, maxWidth: "34ch" }}>
            {c.footer.blurb}
          </p>
          <p className={s.body} style={{ marginTop: 10 }}>
            <a href="mailto:anwarmousa100@gmail.com">anwarmousa100@gmail.com</a>
          </p>
        </div>
        <div className={s.footerCol}>
          <h4>{c.footer.product}</h4>
          <a href="/#horus">{c.footer.horus}</a>
          <a href="/#product">{c.footer.features}</a>
          <a href="/#how-it-works">{c.footer.how}</a>
          <Link href="/pricing/">{c.footer.pricing}</Link>
        </div>
        <div className={s.footerCol}>
          <h4>{c.footer.standards}</h4>
          <a href="/#standards">ISO 21001</a>
          <a href="/#standards">NCAAA</a>
          <a href="/#standards">NAGAE</a>
          <a href="/#standards">MSC</a>
        </div>
        <div className={s.footerCol}>
          <h4>{c.footer.company}</h4>
          <Link href="/privacy/">{c.footer.privacy}</Link>
          <Link href="/terms/">{c.footer.terms}</Link>
          <Link href="/security/">{c.footer.security}</Link>
          <Link href="/login">{c.footer.login}</Link>
        </div>
        <div className={s.footerBottom}>
          <span>{c.footer.rights}</span>
          <span className={s.credit}>
            <BuiltByThinker className="text-current" />
          </span>
        </div>
      </footer>
    </div>
  )
}
