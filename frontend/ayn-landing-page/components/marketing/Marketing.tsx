"use client"

import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import Link from "next/link"
import {
  ArrowUpRight,
  Check,
  FileDown,
  FolderLock,
  ListChecks,
  Menu,
  Waypoints,
  X,
} from "lucide-react"

import { copy, type Copy, type Lang } from "./copy"

/* ─────────────────────────────  shared bits  ───────────────────────────── */

function Dial({ value, label }: { value: string; label: string }) {
  const pct = Number(value) || 0
  const r = 34
  const c = 2 * Math.PI * r
  const on = (c * pct) / 100

  return (
    <div className="ay-dial">
      <svg viewBox="0 0 80 80" role="img" aria-label={`${label} ${value}%`}>
        <circle className="ay-dial-track" cx="40" cy="40" r={r} />
        <circle
          className="ay-dial-value"
          cx="40"
          cy="40"
          r={r}
          strokeDasharray={`${on} ${c}`}
        />
      </svg>
      <span className="ay-dial-num">
        {value}
        <em>%</em>
      </span>
    </div>
  )
}

function Severity({ level }: { level: string }) {
  const key = level.toLowerCase()
  const tone = /حرج|critical/.test(key) ? "critical" : "high"
  return <span className={`ay-sev ay-sev-${tone}`}>{level}</span>
}

/* ─────────────────────────  product workspace art  ─────────────────────── */

function ReadinessBoard({ t }: { t: Copy }) {
  const b = t.board
  return (
    <div className="ay-board" dir={t.dir}>
      <div className="ay-board-top">
        <div>
          <span className="ay-board-name">{b.workspace}</span>
          <span className="ay-board-chip">{b.framework}</span>
        </div>
        <span className="ay-board-cycle">{b.cycle}</span>
      </div>

      <div className="ay-board-hero">
        <div>
          <span className="ay-kpi-label">{b.readiness}</span>
          <Dial value={b.readinessValue} label={b.readiness} />
        </div>
        <div className="ay-kpis">
          <div className="ay-kpi">
            <span className="ay-kpi-label">{b.covered}</span>
            <span className="ay-kpi-value">
              {b.coveredValue} <em>{b.coveredOf}</em>
            </span>
          </div>
          <div className="ay-kpi">
            <span className="ay-kpi-label">{b.missing}</span>
            <span className="ay-kpi-value">{b.missingValue}</span>
          </div>
          <div className="ay-kpi">
            <span className="ay-kpi-label">{b.openActions}</span>
            <span className="ay-kpi-value">{b.openActionsValue}</span>
          </div>
        </div>
      </div>

      <div className="ay-bars">
        <span className="ay-kpi-label">{b.progress}</span>
        {b.progressRows.map((row) => {
          const [name, value] = row as [string, number]
          return (
            <div className="ay-bar-row" key={name}>
              <span className="ay-bar-name">{name}</span>
              <span className="ay-bar-track">
                <span className="ay-bar-fill" style={{ width: `${value}%` }} />
              </span>
              <span className="ay-bar-pct">{value}%</span>
            </div>
          )
        })}
      </div>

      <div className="ay-gaps">
        <span className="ay-kpi-label">{b.gaps}</span>
        {b.gapRows.map((row) => {
          const [code, title, sev] = row as [string, string, string]
          return (
            <div className="ay-gap" key={code}>
              <span className="ay-gap-code">{code}</span>
              <span className="ay-gap-title">{title}</span>
              <Severity level={sev} />
            </div>
          )
        })}
      </div>

      <div className="ay-horus-note">
        <span className="ay-horus-dot" />
        <div>
          <strong>{b.horusLabel}</strong>
          <p>{b.horusNote}</p>
        </div>
      </div>
    </div>
  )
}

function CriterionPanel({ t }: { t: Copy }) {
  const c = t.showcase.criteria
  return (
    <div className="ay-panel ay-panel-crit" dir={t.dir}>
      <div className="ay-crit">
        <span className="ay-crit-crumb">{c.crumb}</span>
        <h3 className="ay-crit-title">{c.title}</h3>

        <span className="ay-panel-tag">{c.requirement}</span>
        <p className="ay-crit-req">{c.requirementBody}</p>

        <span className="ay-panel-tag">{c.evidence}</span>
        <div className="ay-ev">
          {c.evidenceRows.map((row) => {
            const [name, state, date] = row as [string, string, string]
            return (
              <div className="ay-ev-row" key={name}>
                <span className="ay-ev-name">{name}</span>
                <span
                  className={
                    /review|مراجعة/.test(state)
                      ? "ay-ev-state ay-ev-review"
                      : "ay-ev-state"
                  }
                >
                  {state}
                </span>
                <span className="ay-ev-date">{date}</span>
              </div>
            )
          })}
        </div>

        <div className="ay-missing">
          <span className="ay-panel-tag">{c.missingLabel}</span>
          <p>{c.missingBody}</p>
          <span className="ay-action">
            {c.action} <ArrowUpRight size={14} strokeWidth={1.7} />
          </span>
        </div>
      </div>
    </div>
  )
}

function StandardsPanel({ t }: { t: Copy }) {
  const p = t.showcase.standardsPanel
  return (
    <div className="ay-panel ay-panel-mini" dir={t.dir}>
      <div className="ay-panel-head">
        <span className="ay-panel-title">{p.title}</span>
      </div>
      <div className="ay-mini-rows">
        {p.rows.map((row) => {
          const [name, count, pct] = row as [string, string, string]
          return (
            <div className="ay-mini-row" key={name}>
              <div>
                <span className="ay-mini-name">{name}</span>
                <span className="ay-mini-sub">{count}</span>
              </div>
              <span className="ay-mini-pct">{pct}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function GapPanel({ t }: { t: Copy }) {
  const p = t.showcase.gapPanel
  return (
    <div className="ay-panel ay-panel-mini" dir={t.dir}>
      <div className="ay-panel-head">
        <span className="ay-panel-title">{p.title}</span>
      </div>
      <div className="ay-mini-rows">
        {p.rows.map((row) => {
          const [title, sev, owner] = row as [string, string, string]
          return (
            <div className="ay-mini-row ay-mini-row-gap" key={title}>
              <div>
                <span className="ay-mini-name">{title}</span>
                <span className="ay-mini-sub">{owner}</span>
              </div>
              <Severity level={sev} />
            </div>
          )
        })}
      </div>
      <div className="ay-mini-foot">
        <Check size={13} strokeWidth={2} /> {p.footer}
      </div>
    </div>
  )
}

/* ───────────────────────────────  sections  ────────────────────────────── */

function Nav({ t, lang, onToggleLang }: { t: Copy; lang: Lang; onToggleLang: () => void }) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const links: Array<[string, string]> = [
    ["#product", t.nav.product],
    ["#how", t.nav.how],
    ["#standards", t.nav.standards],
    ["#security", t.nav.security],
    ["#pricing", t.nav.pricing],
  ]

  return (
    <header className="ay-nav">
      <div className="ay-nav-inner">
        <Link href="/" className="ay-brand" aria-label={t.wordmark}>
          {t.wordmark}
          <span className="ay-brand-dot" aria-hidden="true" />
        </Link>

        <nav className="ay-nav-links" aria-label={t.nav.product}>
          {links.map(([href, label]) => (
            <a key={href} href={href} className="ay-nav-link">
              {label}
            </a>
          ))}
        </nav>

        <div className="ay-nav-right">
          <button
            type="button"
            className="ay-lang"
            onClick={onToggleLang}
            aria-label={t.nav.langLabel}
            lang={lang === "en" ? "ar" : "en"}
          >
            {t.nav.lang}
          </button>
          <Link href="/login" className="ay-btn ay-btn-ghost">
            {t.nav.login}
          </Link>
          <Link href="/signup" className="ay-btn ay-btn-ink">
            {t.nav.demo}
          </Link>
          <button
            type="button"
            className="ay-burger"
            onClick={() => setOpen(true)}
            aria-label={t.nav.menu}
            aria-expanded={open}
          >
            <Menu size={20} strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {open && mounted &&
        createPortal(
        <div className="ay-sheet" role="dialog" aria-modal="true" aria-label={t.nav.menu}>
          <div className="ay-sheet-top">
            <span className="ay-brand">
              {t.wordmark}
              <span className="ay-brand-dot" aria-hidden="true" />
            </span>
            <button
              type="button"
              className="ay-burger"
              onClick={() => setOpen(false)}
              aria-label={t.nav.close}
            >
              <X size={20} strokeWidth={1.6} />
            </button>
          </div>
          <nav className="ay-sheet-links">
            {links.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <div className="ay-sheet-foot">
            <button type="button" className="ay-lang ay-lang-wide" onClick={onToggleLang}>
              {t.nav.lang}
            </button>
            <Link href="/login" className="ay-btn ay-btn-line">
              {t.nav.login}
            </Link>
            <Link href="/signup" className="ay-btn ay-btn-ink">
              {t.nav.demo}
            </Link>
          </div>
        </div>,
        document.body
      )}
    </header>
  )
}

function Hero({ t }: { t: Copy }) {
  return (
    <section className="ay-hero">
      <div className="ay-wrap ay-hero-grid">
        <div className="ay-hero-copy">
          <span className="ay-eyebrow">{t.hero.eyebrow}</span>
          <h1 className="ay-h1">
            {t.hero.title.map((line, i) => (
              <span key={line} className={i === 2 ? "ay-h1-accent" : undefined}>
                {line}
                {i < t.hero.title.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>
          <p className="ay-lede">{t.hero.lede}</p>
          <div className="ay-hero-cta">
            <Link href="/signup" className="ay-btn ay-btn-ink ay-btn-lg">
              {t.hero.primary} <ArrowUpRight size={16} strokeWidth={1.7} />
            </Link>
            <a href="#product" className="ay-btn ay-btn-line ay-btn-lg">
              {t.hero.secondary}
            </a>
          </div>
          <p className="ay-frameworks">{t.hero.frameworks}</p>
          <p className="ay-hero-note">{t.hero.note}</p>
        </div>

        <div className="ay-hero-art">
          <ReadinessBoard t={t} />
        </div>
      </div>
    </section>
  )
}

function Proof({ t }: { t: Copy }) {
  return (
    <section className="ay-section ay-proof" id="standards">
      <div className="ay-wrap">
        <div className="ay-proof-head">
          <div>
            <span className="ay-eyebrow">{t.proof.eyebrow}</span>
            <h2 className="ay-h2">{t.proof.title}</h2>
          </div>
          <p className="ay-body ay-proof-body">{t.proof.body}</p>
        </div>
        <div className="ay-proof-grid">
          {t.proof.items.map((item) => (
            <span className="ay-proof-item" key={item}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Showcase({ t }: { t: Copy }) {
  return (
    <section className="ay-section ay-showcase" id="product">
      <div className="ay-wrap">
        <div className="ay-section-head">
          <span className="ay-eyebrow">{t.showcase.eyebrow}</span>
          <h2 className="ay-h2">{t.showcase.title}</h2>
          <p className="ay-body">{t.showcase.body}</p>
        </div>

        <CriterionPanel t={t} />

        <div className="ay-showcase-mini">
          <StandardsPanel t={t} />
          <GapPanel t={t} />
        </div>

        <div className="ay-showcase-notes">
          {t.showcase.items.map((item) => (
            <div className="ay-note" key={item.label}>
              <span className="ay-note-n">{item.label}</span>
              <h3 className="ay-note-title">{item.title}</h3>
              <p className="ay-note-body">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const CAP_ICONS = [FolderLock, Waypoints, ListChecks, FileDown]

function Capabilities({ t }: { t: Copy }) {
  return (
    <section className="ay-section ay-caps-band">
      <div className="ay-wrap">
        <div className="ay-section-head">
          <span className="ay-eyebrow">{t.capabilities.eyebrow}</span>
          <h2 className="ay-h2">{t.capabilities.title}</h2>
        </div>
        <div className="ay-caps">
          {t.capabilities.items.map((item, i) => {
            const Icon = CAP_ICONS[i] ?? Check
            return (
              <div className="ay-cap" key={item.title}>
                <span className="ay-cap-icon">
                  <Icon size={18} strokeWidth={1.5} />
                </span>
                <h3 className="ay-cap-title">{item.title}</h3>
                <p className="ay-cap-body">{item.body}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function How({ t }: { t: Copy }) {
  return (
    <section className="ay-section" id="how">
      <div className="ay-wrap">
        <div className="ay-section-head">
          <span className="ay-eyebrow">{t.how.eyebrow}</span>
          <h2 className="ay-h2">{t.how.title}</h2>
        </div>
        <ol className="ay-steps">
          {t.how.steps.map((step) => (
            <li className="ay-step" key={step.n}>
              <span className="ay-step-n">{step.n}</span>
              <h3 className="ay-step-title">{step.title}</h3>
              <p className="ay-step-body">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Horus({ t }: { t: Copy }) {
  return (
    <section className="ay-horus" id="horus">
      <div className="ay-wrap ay-horus-grid">
        <div>
          <span className="ay-eyebrow ay-eyebrow-light">{t.horus.eyebrow}</span>
          <h2 className="ay-h2 ay-h2-light">{t.horus.title}</h2>
          <p className="ay-body ay-body-light">{t.horus.body}</p>
          <ul className="ay-points">
            {t.horus.points.map((p) => (
              <li key={p}>
                <Check size={15} strokeWidth={2} /> {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="ay-chat" dir={t.dir}>
          <div className="ay-msg ay-msg-q">
            <span className="ay-msg-who">{t.horus.chat.who}</span>
            <p>{t.horus.chat.question}</p>
          </div>
          <div className="ay-msg ay-msg-a">
            <span className="ay-msg-who">{t.board.horusLabel}</span>
            <p>{t.horus.chat.answer}</p>
            <span className="ay-msg-meta">{t.horus.chat.meta}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Compare({ t }: { t: Copy }) {
  return (
    <section className="ay-section">
      <div className="ay-wrap">
        <div className="ay-section-head">
          <span className="ay-eyebrow">{t.compare.eyebrow}</span>
          <h2 className="ay-h2">{t.compare.title}</h2>
        </div>
        <div className="ay-compare" dir={t.dir}>
          <div className="ay-compare-head">
            <span />
            <span className="ay-compare-col">{t.compare.without}</span>
            <span className="ay-compare-col ay-compare-col-strong">{t.compare.with}</span>
          </div>
          {t.compare.rows.map((row) => {
            const [name, without, withAyn] = row as [string, string, string]
            return (
              <div className="ay-compare-row" key={name}>
                <span className="ay-compare-name">{name}</span>
                <span className="ay-compare-cell ay-compare-muted">{without}</span>
                <span className="ay-compare-cell">{withAyn}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Trust({ t }: { t: Copy }) {
  return (
    <section className="ay-section ay-trust" id="security">
      <div className="ay-wrap">
        <div className="ay-section-head">
          <span className="ay-eyebrow">{t.security.eyebrow}</span>
          <h2 className="ay-h2">{t.security.title}</h2>
        </div>
        <div className="ay-trust-grid">
          {t.security.items.map((item) => {
            const [title, body] = item as [string, string]
            return (
              <div className="ay-trust-item" key={title}>
                <h3 className="ay-trust-title">{title}</h3>
                <p className="ay-trust-body">{body}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Plans({ t }: { t: Copy }) {
  return (
    <section className="ay-section ay-plans-band" id="pricing">
      <div className="ay-wrap">
        <div className="ay-section-head">
          <span className="ay-eyebrow">{t.plans.eyebrow}</span>
          <h2 className="ay-h2">{t.plans.title}</h2>
          <p className="ay-body">{t.plans.body}</p>
        </div>
        <div className="ay-plans">
          {t.plans.items.map((plan) => {
            const featured = (plan as { featured?: string }).featured
            return (
              <div
                className={featured ? "ay-plan ay-plan-featured" : "ay-plan"}
                key={plan.name}
              >
                {featured ? <span className="ay-plan-tag">{featured}</span> : null}
                <h3 className="ay-plan-name">{plan.name}</h3>
                <p className="ay-plan-for">{plan.for}</p>
                <ul className="ay-plan-list">
                  {plan.points.map((p) => (
                    <li key={p}>
                      <Check size={14} strokeWidth={2} /> {p}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/signup"
                  className={
                    featured ? "ay-btn ay-btn-ink ay-btn-block" : "ay-btn ay-btn-line ay-btn-block"
                  }
                >
                  {plan.cta}
                </Link>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Faq({ t }: { t: Copy }) {
  return (
    <section className="ay-section" id="faq">
      <div className="ay-wrap ay-faq-grid">
        <div>
          <span className="ay-eyebrow">{t.faq.eyebrow}</span>
          <h2 className="ay-h2">{t.faq.title}</h2>
        </div>
        <div className="ay-faq">
          {t.faq.items.map((item) => {
            const [q, a] = item as [string, string]
            return (
              <details className="ay-faq-item" key={q}>
                <summary>
                  {q}
                  <span className="ay-faq-mark" aria-hidden="true" />
                </summary>
                <p>{a}</p>
              </details>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Closing({ t }: { t: Copy }) {
  return (
    <section className="ay-closing">
      <div className="ay-wrap ay-closing-inner">
        <h2 className="ay-h2 ay-h2-light">{t.closing.title}</h2>
        <p className="ay-body ay-body-light">{t.closing.body}</p>
        <div className="ay-closing-cta">
          <Link href="/signup" className="ay-btn ay-btn-paper ay-btn-lg">
            {t.closing.primary} <ArrowUpRight size={16} strokeWidth={1.7} />
          </Link>
          <Link href="/login" className="ay-btn ay-btn-outline ay-btn-lg">
            {t.closing.secondary}
          </Link>
        </div>
      </div>
    </section>
  )
}

function Footer({ t, onToggleLang }: { t: Copy; onToggleLang: () => void }) {
  return (
    <footer className="ay-footer">
      <div className="ay-wrap">
        <div className="ay-footer-grid">
          <div className="ay-footer-brand">
            <span className="ay-brand">
              {t.wordmark}
              <span className="ay-brand-dot" aria-hidden="true" />
            </span>
            <p>{t.footer.line}</p>
          </div>
          {t.footer.columns.map((col) => (
            <div className="ay-footer-col" key={col.title}>
              <span className="ay-footer-title">{col.title}</span>
              {col.links.map((link) => (
                <a key={link} href="#product">
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="ay-footer-base">
          <span>{t.footer.rights}</span>
          <div className="ay-footer-base-right">
            <button type="button" className="ay-lang" onClick={onToggleLang}>
              {t.nav.lang}
            </button>
            <span className="ay-built">{t.footer.built}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ────────────────────────────────  page  ──────────────────────────────── */

export default function Marketing({ initialLang = "en" }: { initialLang?: Lang }) {
  const [lang, setLang] = useState<Lang>(initialLang)
  const t: Copy = copy[lang] as unknown as Copy

  useEffect(() => {
    const saved = window.localStorage.getItem("ayn-ui-language")
    if (saved === "ar" || saved === "en") setLang(saved)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.setAttribute("data-ui-language", lang)
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"
    window.localStorage.setItem("ayn-ui-language", lang)
  }, [lang])

  const toggleLang = () => setLang((prev) => (prev === "en" ? "ar" : "en"))

  return (
    <div className={lang === "ar" ? "ay-page ay-ar" : "ay-page"} dir={t.dir}>
      <Nav t={t} lang={lang} onToggleLang={toggleLang} />
      <main>
        <Hero t={t} />
        <Proof t={t} />
        <Showcase t={t} />
        <Capabilities t={t} />
        <How t={t} />
        <Horus t={t} />
        <Compare t={t} />
        <Trust t={t} />
        <Plans t={t} />
        <Faq t={t} />
        <Closing t={t} />
      </main>
      <Footer t={t} onToggleLang={toggleLang} />
    </div>
  )
}
