"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  FileStack,
  Layers3,
  ShieldCheck,
  Sparkles,
} from "lucide-react"

import { MaterialDock } from "@/components/thinker-ui/MaterialDock"
import { MaterialSwitch } from "@/components/thinker-ui/MaterialSwitch"
import { GlassSelect } from "@/components/thinker-ui/GlassSelect"
import {
  MaterialButton,
  MaterialInput,
  MaterialTabs,
} from "@/components/thinker-ui/MaterialControls"
import {
  EmptyState,
  InlineNotice,
  ProgressRing,
  SoftAccordion,
  StorageMeter,
} from "@/components/thinker-ui/FeedbackControls"
import { LanguagePill } from "@/components/language-pill"
import { useUiLanguage } from "@/lib/ui-language-context"
import { landingCopy } from "@/lib/i18n-landing"
import s from "./thinker-landing.module.css"

export default function ThinkerLanding() {
  const { isArabic } = useUiLanguage()
  const c = landingCopy(isArabic)

  const [active, setActive] = useState("readiness")
  const [menuOpen, setMenuOpen] = useState(false)
  const [framework, setFramework] = useState("iso")
  const [step, setStep] = useState("upload")
  const [ask, setAsk] = useState("")
  const [drafts, setDrafts] = useState(true)
  const [autoMap, setAutoMap] = useState(true)

  const stepView = useMemo(
    () =>
      c.how.steps.map((item) => ({
        id: item.id,
        label: item.label,
        content: (
          <div className={s.stack}>
            <h3 className={s.cardTitle}>{item.title}</h3>
            <p className={s.cardBody}>{item.body}</p>
            <ul className={s.stepPoints}>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ),
      })),
    [c]
  )

  // Keep the nav and the dock on the section the reader is actually looking at.
  useEffect(() => {
    const ids = ["readiness", "product", "standards", "how-it-works", "horus", "evidence", "comparison", "security", "faq"]
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(visible.target.id)
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 0.75] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    setActive(id)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const navLinks: Array<[string, string]> = [
    ["readiness", c.nav.readiness],
    ["standards", c.nav.standards],
    ["how-it-works", c.nav.how],
    ["horus", c.nav.horus],
    ["product", c.nav.product],
    ["faq", c.nav.faq],
  ]

  return (
    <div className={isArabic ? `${s.shell} ${s.shellAr}` : s.shell} dir={isArabic ? "rtl" : "ltr"}>
      <header className={s.header}>
        <div className={s.headerTop}>
          <Link href="/" className={s.brand} aria-label={c.brandHome}>
            {isArabic ? "عين" : "Ayn"}
          </Link>
          <div className={s.headerRight}>
            <Link href="/login" className={s.ghostLink}>
              {c.login}
            </Link>
            <span className={s.primaryCta}>
              <MaterialButton variant="graphite" onClick={() => { window.location.href = "/signup" }}>
                {c.demo}
              </MaterialButton>
            </span>
            <LanguagePill />
            <button
              type="button"
              className={s.menuButton}
              aria-expanded={menuOpen}
              aria-controls="landing-nav"
              aria-label={menuOpen ? c.menuClose : c.menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className={menuOpen ? `${s.menuIcon} ${s.menuIconOpen}` : s.menuIcon} aria-hidden="true" />
            </button>
          </div>
        </div>
        <nav
          id="landing-nav"
          className={menuOpen ? `${s.nav} ${s.navOpen}` : s.nav}
          aria-label={c.navLabel}
        >
          {navLinks.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              data-active={active === id}
              aria-current={active === id ? "true" : undefined}
              onClick={() => {
                setActive(id)
                setMenuOpen(false)
              }}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main className={s.wrap}>
        <section className={s.hero} id="readiness">
          <div>
            <p className={s.eyebrow}>
              <span className={s.dot} aria-hidden="true" />
              {c.hero.eyebrow}
            </p>
            <h1 className={`${s.display}`} style={{ marginTop: 18 }}>
              {c.hero.titleTop}
              <br />
              <span className={s.displayMuted}>{c.hero.titleBottom}</span>
            </h1>
            <p className={s.lede}>{c.hero.lede}</p>
            <div className={s.actions}>
              <span className={s.primaryCta}>
                <MaterialButton variant="graphite" onClick={() => { window.location.href = "/signup" }}>
                  {c.demo}
                </MaterialButton>
              </span>
              <MaterialButton onClick={() => { window.location.href = "/login" }}>
                {c.createAccount}
              </MaterialButton>
            </div>
          </div>

          <div className={s.panel}>
            <p className={s.panelLabel}>{c.hero.panelLabel}</p>
            <div className={s.readinessGrid}>
              <ProgressRing value={72} label={c.hero.ringLabel} />
              <div className={s.stack}>
                <StorageMeter
                  used={1240}
                  total={2000}
                  unit={c.hero.meterUnit}
                  label={c.hero.meterLabel}
                  usedSuffix={c.hero.meterUsed}
                />
                <MaterialSwitch
                  checked={autoMap}
                  onChange={setAutoMap}
                  label={c.hero.autoMapLabel}
                  description={c.hero.autoMapDesc}
                  showLabel
                />
                <MaterialSwitch
                  checked={drafts}
                  onChange={setDrafts}
                  label={c.hero.draftsLabel}
                  description={c.hero.draftsDesc}
                  showLabel
                />
              </div>
            </div>
          </div>
        </section>

        <section className={s.section} id="product">
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>{c.product.eyebrow}</p>
              <h2 className={s.sectionTitle} style={{ marginTop: 10 }}>
                {c.product.title}
              </h2>
            </div>
          </div>
          <figure className={s.shotBig}>
            <img
              src="/app/standard.png"
              alt={c.product.shots[0].alt}
              width={1440}
              height={900}
              loading="lazy"
            />
            <figcaption>
              <span className={s.shotTitle}>{c.product.shots[0].title}</span>
              <span className={s.shotNote}>{c.product.shots[0].note}</span>
            </figcaption>
          </figure>
          <div className={s.shotRow}>
            <figure className={s.shot}>
              <img
                src="/app/dashboard.png"
                alt={c.product.shots[1].alt}
                width={1440}
                height={900}
                loading="lazy"
              />
              <figcaption>
                <span className={s.shotTitle}>{c.product.shots[1].title}</span>
                <span className={s.shotNote}>{c.product.shots[1].note}</span>
              </figcaption>
            </figure>
            <figure className={s.shot}>
              <img
                src="/app/standards.png"
                alt={c.product.shots[2].alt}
                width={1440}
                height={900}
                loading="lazy"
              />
              <figcaption>
                <span className={s.shotTitle}>{c.product.shots[2].title}</span>
                <span className={s.shotNote}>{c.product.shots[2].note}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className={s.section} id="standards">
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>{c.standards.eyebrow}</p>
              <h2 className={s.sectionTitle} style={{ marginTop: 10 }}>
                {c.standards.title}
              </h2>
            </div>
            <div style={{ minWidth: 220 }}>
              <GlassSelect
                value={framework}
                onChange={setFramework}
                options={c.standards.frameworks}
                ariaLabel={c.standards.selectLabel}
              />
            </div>
          </div>
          <div className={s.panel}>
            <p className={s.panelLabel}>{c.standards.panelLabel}</p>
            <div className={s.covList}>
              {c.standards.rows.map((row) => (
                <div key={row.id} className={s.covRow}>
                  <div className={s.covMain}>
                    <div className={s.covName}>{row.name}</div>
                    <div className={s.covMeta}>{row.category}</div>
                  </div>
                  <div className={s.covBar}>
                    <i
                      aria-hidden="true"
                      style={{ ["--progress" as string]: `${row.progress}%` } as React.CSSProperties}
                    />
                  </div>
                  <div className={s.covValue}>{row.progress}%</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={s.section} id="how-it-works">
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>{c.how.eyebrow}</p>
              <h2 className={s.sectionTitle} style={{ marginTop: 10 }}>
                {c.how.title}
              </h2>
            </div>
          </div>
          <div className={s.panel}>
            <MaterialTabs
              items={stepView}
              value={step}
              onChange={setStep}
              label={c.how.tabsLabel}
            />
          </div>
        </section>

        <section className={s.section} id="horus">
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>{c.horus.eyebrow}</p>
              <h2 className={s.sectionTitle} style={{ marginTop: 10 }}>
                {c.horus.title}
              </h2>
            </div>
          </div>
          <div className={s.grid2}>
            <div className={s.panel}>
              <p className={s.panelLabel}>{c.horus.askLabel}</p>
              <MaterialInput
                label={c.horus.inputLabel}
                value={ask}
                onChange={setAsk}
                placeholder={c.horus.placeholder}
                maxLength={160}
                description={c.horus.inputDesc}
              />
              <div className={s.actions}>
                <MaterialButton onClick={() => setAsk("")}>
                  <Sparkles size={15} aria-hidden="true" /> {c.horus.askButton}
                </MaterialButton>
              </div>
              <div style={{ marginTop: 16 }}>
                <InlineNotice
                  title={c.horus.gapTitle}
                  description={c.horus.gapDesc}
                  tone="warning"
                />
              </div>
            </div>
            <div className={s.panel}>
              <p className={s.panelLabel}>{c.horus.draftLabel}</p>
              <div className={s.stack}>
                <div className={s.panelFlat}>
                  <h3 className={s.cardTitle}>{c.horus.draftTitle}</h3>
                  <p className={s.cardBody}>{c.horus.draftBody}</p>
                </div>
                <InlineNotice
                  title={c.horus.approveTitle}
                  description={c.horus.approveDesc}
                  tone="success"
                />
                <div className={s.actions} style={{ marginTop: 0 }}>
                  <span className={s.primaryCta}>
                    <MaterialButton variant="graphite" onClick={() => setAsk("")}>
                      {c.horus.approveButton}
                    </MaterialButton>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={s.section} id="evidence">
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>{c.mapping.eyebrow}</p>
              <h2 className={s.sectionTitle} style={{ marginTop: 10 }}>
                {c.mapping.title}
              </h2>
            </div>
          </div>
          <div className={s.panel}>
            <div className={s.mapWrap}>
              <div className={s.docCard}>
                <div className={s.docIcon} aria-hidden="true">
                  <FileStack size={18} />
                </div>
                <div>
                  <p className={s.docName}>{c.mapping.docName}</p>
                  <p className={s.docMeta}>{c.mapping.docMeta}</p>
                </div>
              </div>
              <svg className={s.mapLines} viewBox="0 0 120 180" aria-hidden="true">
                <path d="M4 90 C 50 90, 60 26, 116 26" />
                <path d="M4 90 C 50 90, 60 90, 116 90" />
                <path d="M4 90 C 50 90, 60 154, 116 154" />
              </svg>
              <div className={s.critList}>
                <div className={s.critChip}>
                  <span className={s.critCode}>{c.mapping.criteria[0].code}</span>
                  <span className={s.critText}>{c.mapping.criteria[0].text}</span>
                  <span className={s.critState}>{c.mapping.covered}</span>
                </div>
                <div className={s.critChip}>
                  <span className={s.critCode}>{c.mapping.criteria[1].code}</span>
                  <span className={s.critText}>{c.mapping.criteria[1].text}</span>
                  <span className={s.critState}>{c.mapping.covered}</span>
                </div>
                <div className={s.critChip}>
                  <span className={s.critCode}>{c.mapping.criteria[2].code}</span>
                  <span className={s.critText}>{c.mapping.criteria[2].text}</span>
                  <span className={`${s.critState} ${s.critStateThin}`}>{c.mapping.partial}</span>
                </div>
              </div>
            </div>
            <InlineNotice
              title={c.mapping.noticeTitle}
              description={c.mapping.noticeDesc}
              tone="success"
            />
          </div>
        </section>

        <section className={s.section} id="comparison">
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>{c.comparison.eyebrow}</p>
              <h2 className={s.sectionTitle} style={{ marginTop: 10 }}>
                {c.comparison.title}
              </h2>
            </div>
          </div>
          <div className={s.compareRow}>
            <div className={s.panelFlat}>
              <p className={s.panelLabel}>{c.comparison.without}</p>
              <ul className={s.compareList}>
                {c.comparison.bad.map((line) => (
                  <li key={line}><span aria-hidden="true">×</span><span>{line}</span></li>
                ))}
              </ul>
            </div>
            <div className={s.panelFlat}>
              <p className={s.panelLabel}>{c.comparison.with}</p>
              <ul className={`${s.compareList} ${s.compareListGood}`}>
                {c.comparison.good.map((line) => (
                  <li key={line}><span aria-hidden="true">✓</span><span>{line}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={s.section} id="security">
          <div className={s.panel}>
            <InlineNotice
              title={c.security.noticeTitle}
              description={c.security.noticeDesc}
              tone="neutral"
            />
          </div>
        </section>

        <section className={s.section} id="faq">
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>{c.faq.eyebrow}</p>
              <h2 className={s.sectionTitle} style={{ marginTop: 10 }}>
                {c.faq.title}
              </h2>
            </div>
          </div>
          <div className={s.panel}>
            <SoftAccordion items={c.faq.items} />
          </div>
        </section>

        <section className={s.cta}>
          <div>
            <p className={s.eyebrow}>{c.cta.eyebrow}</p>
            <h2 className={s.sectionTitle} style={{ marginTop: 10 }}>
              {c.cta.title}
            </h2>
          </div>
          <div className={s.actions} style={{ marginTop: 0 }}>
            <span className={s.primaryCta}>
              <MaterialButton variant="graphite" onClick={() => { window.location.href = "/signup" }}>
                {c.demo}
              </MaterialButton>
            </span>
            <MaterialButton onClick={() => { window.location.href = "/pricing" }}>
              {c.cta.pricing}
            </MaterialButton>
          </div>
        </section>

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
            <a href="#readiness">{c.footer.readiness}</a>
            <a href="#standards">{c.footer.standards}</a>
            <a href="#horus">{c.footer.horus}</a>
            <a href="/pricing">{c.footer.pricing}</a>
          </div>
          <div className={s.footerCol}>
            <h4>{c.footer.standards}</h4>
            <a href="#standards">ISO 21001</a>
            <a href="#standards">NCAAA</a>
            <a href="#standards">NAQAAE</a>
            <a href="#standards">MSC</a>
          </div>
          <div className={s.footerCol}>
            <h4>{c.footer.company}</h4>
            <a href="/privacy">{c.footer.privacy}</a>
            <a href="/terms">{c.footer.terms}</a>
            <a href="/security">{c.footer.security}</a>
            <a href="/login">{c.footer.login}</a>
          </div>
          <div className={s.footerBottom}>
            <span>{c.footer.rights}</span>
            <a
              className={s.creditLink}
              href="https://www.thinkerlab.tech"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={s.creditMark} aria-hidden="true" />
              {c.footer.builtBy}
              <span className={s.creditArrow} aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </footer>
      </main>

      <div className={s.dockWrap}>
        <MaterialDock
          items={[
            { id: "readiness", label: c.dock.readiness, icon: <ShieldCheck size={18} aria-hidden="true" /> },
            { id: "product", label: c.dock.product, icon: <FileStack size={18} aria-hidden="true" /> },
            { id: "standards", label: c.dock.standards, icon: <Layers3 size={18} aria-hidden="true" /> },
            { id: "horus", label: c.dock.horus, icon: <Sparkles size={18} aria-hidden="true" /> },
          ]}
          value={active}
          onChange={scrollTo}
          label={c.dockLabel}
        />
      </div>
    </div>
  )
}
