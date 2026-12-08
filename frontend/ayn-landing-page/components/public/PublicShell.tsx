"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

import s from "@/components/landing/thinker-landing.module.css"
import { useUiLanguage } from "@/lib/ui-language-context"
import { publicCopy } from "@/lib/i18n-public"

/**
 * Shared chrome for the public pages: the same header and footer the landing
 * uses, so pricing, FAQ, security and the legal pages read as one site.
 */
export function PublicShell({
  active,
  children,
}: {
  active?: string
  children: React.ReactNode
}) {
  const { isArabic, toggleLanguage } = useUiLanguage()
  const c = publicCopy(isArabic)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const links: Array<[string, string]> = [
    ["/", c.nav.home],
    ["/pricing/", c.nav.pricing],
    ["/faq/", c.nav.faq],
    ["/security/", c.nav.security],
  ]

  return (
    <div className={isArabic ? `${s.shell} ${s.shellAr}` : s.shell} dir={isArabic ? "rtl" : "ltr"}>
      <header className={s.header} data-scrolled={scrolled ? "true" : "false"}>
        <div className={s.headerInner}>
          <Link href="/" className={s.brand} aria-label={isArabic ? "عين، الصفحة الرئيسية" : "Ayn home"}>
            {isArabic ? "عين" : "Ayn"}
          </Link>

          <nav id="public-nav" className={menuOpen ? `${s.nav} ${s.navOpen}` : s.nav} aria-label={c.menu}>
            {links.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                aria-current={active === href ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className={s.headerRight}>
            <Link href="/login" className={s.ghostLink}>
              {c.login}
            </Link>
            <button
              type="button"
              className={`${s.btn} ${s.btnPrimary} ${s.btnQuiet}`}
              onClick={() => {
                window.location.href = "/signup/"
              }}
            >
              {c.demo}
            </button>
            <div className={s.langToggle} role="group" aria-label={isArabic ? "اللغة" : "Language"}>
              <button
                type="button"
                data-on={isArabic ? "false" : "true"}
                aria-pressed={!isArabic}
                onClick={() => {
                  if (isArabic) toggleLanguage()
                }}
              >
                EN
              </button>
              <button
                type="button"
                data-on={isArabic ? "true" : "false"}
                aria-pressed={isArabic}
                onClick={() => {
                  if (!isArabic) toggleLanguage()
                }}
              >
                AR
              </button>
            </div>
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
      </header>

      <main className={s.wrap}>{children}</main>

      <div className={s.wrap}>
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
          <a href="/#standards">NAQAAE</a>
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
          <a className={s.creditLink} href="https://www.thinkerlab.tech" target="_blank" rel="noopener noreferrer">
            {c.footer.builtBy}
            <span className={s.creditArrow} aria-hidden="true">
              ↗
            </span>
          </a>
          </div>
        </footer>
      </div>
    </div>
  )
}
