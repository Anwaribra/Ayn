"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { FileStack, Layers3, ShieldCheck, Sparkles } from "lucide-react"

import { useUiLanguage } from "@/lib/ui-language-context"
import { landingCopy } from "@/lib/i18n-landing"
import s from "./thinker-landing.module.css"

const RING_R = 41
const RING_C = 2 * Math.PI * RING_R

/** Reveal on first sight, once. Sections carry data-reveal; this flips the flag. */
function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
    if (!nodes.length) return
    if (typeof IntersectionObserver === "undefined") {
      nodes.forEach((node) => node.setAttribute("data-reveal-in", "true"))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.setAttribute("data-reveal-in", "true")
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])
}

/** The readiness figure: the ring draws itself and the number counts up once. */
function ReadinessRing({ value }: { value: number }) {
  const [drawn, setDrawn] = useState(false)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) {
      setShown(value)
      setDrawn(true)
      return
    }
    const startTimer = window.setTimeout(() => setDrawn(true), 140)
    const start = performance.now()
    const duration = 1150
    let frame = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setShown(Math.round(eased * value))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      window.clearTimeout(startTimer)
      cancelAnimationFrame(frame)
    }
  }, [value])

  const offset = drawn ? RING_C * (1 - value / 100) : RING_C

  return (
    <div className={s.ringWrap}>
      <svg viewBox="0 0 96 96" role="img" aria-label={`${value}%`}>
        <circle className={s.ringTrack} cx="48" cy="48" r={RING_R} />
        <circle
          className={s.ringValue}
          cx="48"
          cy="48"
          r={RING_R}
          strokeDasharray={RING_C}
          strokeDashoffset={offset}
        />
      </svg>
      <span className={s.ringNum}>
        <span className="num">{shown}</span>
        <sub>%</sub>
      </span>
    </div>
  )
}

export default function ThinkerLanding() {
  const { isArabic, toggleLanguage } = useUiLanguage()
  const c = landingCopy(isArabic)

  const [active, setActive] = useState("readiness")
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [framework, setFramework] = useState("iso")
  const [step, setStep] = useState("upload")
  const [ask, setAsk] = useState("")
  const [ledgerFilter, setLedgerFilter] = useState<"all" | "covered" | "partial" | "missing">("all")
  const [openFaq, setOpenFaq] = useState<string | null>(c.faq.items[0]?.id ?? null)

  useReveal()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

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

  const go = (href: string) => {
    window.location.href = href
  }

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

  const ledgerRows = useMemo(
    () => c.hero.ledger.filter((row) => ledgerFilter === "all" || row.state === ledgerFilter),
    [c, ledgerFilter],
  )

  const stateClass = (state: string) =>
    state === "covered" ? s.stateOk : state === "partial" ? s.stateWarn : s.stateOff

  const stateLabel = (state: "covered" | "partial" | "missing") => c.hero.states[state]

  const activeStep = c.how.steps.find((item) => item.id === step) ?? c.how.steps[0]
  const a = c.artifacts

  const stepArtifact = (id: string) => {
    if (id === "upload") {
      return (
        <div className={s.artifact}>
          <div className={s.artifactHead}>
            <span className={s.label}>{a.upload.label}</span>
            <span className={s.frameTag}>{a.upload.tag}</span>
          </div>
          <div className={s.artifactBody}>
            <div className={s.dropzone}>
              <span className={s.dropTitle}>{a.upload.drop}</span>
              <span className={s.dropHint}>{a.upload.dropHint}</span>
            </div>
            <div>
              {a.upload.files.map((file, index) => (
                <div key={file.name} className={s.fileRow}>
                  <span className={s.fileName}>{file.name}</span>
                  <span className={s.fileMeta}>{file.meta}</span>
                  <span
                    className={`${s.state} ${index === 0 ? s.stateOk : index === 1 ? s.stateWarn : s.stateOff}`}
                  >
                    {file.state}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    }

    if (id === "map") {
      return (
        <div className={s.artifact}>
          <div className={s.artifactHead}>
            <span className={s.label}>{a.map.label}</span>
            <span className={s.frameTag}>{a.map.tag}</span>
          </div>
          <div className={s.artifactBody}>
            <div className={s.mapWrap}>
              <div className={s.docCard}>
                <span className={s.docIcon} aria-hidden="true">
                  <FileStack size={16} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <p className={s.docName}>{a.map.docName}</p>
                  <p className={s.docMeta}>{a.map.docMeta}</p>
                </div>
              </div>
              <svg className={s.mapLines} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 50 L 100 16" />
                <path d="M0 50 L 100 50" />
                <path d="M0 50 L 100 84" data-accent="true" />
              </svg>
              <div className={s.critList}>
                {c.mapping.criteria.map((criterion, index) => (
                  <div key={criterion.code} className={s.critChip}>
                    <span className={s.critCode}>{criterion.code}</span>
                    <span className={s.critText}>{criterion.text}</span>
                    <span className={index === 2 ? `${s.critState} ${s.critStateThin}` : s.critState}>
                      {index === 2 ? c.mapping.partial : c.mapping.covered}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <p className={s.body} style={{ marginTop: 14, fontSize: 11.5 }}>
              {a.map.note}
            </p>
          </div>
        </div>
      )
    }

    if (id === "gaps") {
      return (
        <div className={s.artifact}>
          <div className={s.artifactHead}>
            <span className={s.label}>{a.gaps.label}</span>
            <span className={s.frameTag}>{a.gaps.tag}</span>
          </div>
          <div className={s.artifactBody}>
            {a.gaps.rows.map((row, index) => (
              <div
                key={row.code}
                className={s.fileRow}
                style={{ gridTemplateColumns: "16px 38px minmax(0,1fr) auto" }}
              >
                <span className={s.rank}>{index + 1}</span>
                <span className={s.ledgerCode}>{row.code}</span>
                <span className={s.fileName}>{row.text}</span>
                <span className={`${s.state} ${row.state === "missing" ? s.stateOff : s.stateWarn}`}>
                  {stateLabel(row.state as "partial" | "missing")}
                </span>
              </div>
            ))}
          </div>
        </div>
      )
    }

    return (
      <div className={s.artifact}>
        <div className={s.artifactHead}>
          <span className={s.label}>{a.act.label}</span>
          <span className={s.frameTag}>{a.act.tag}</span>
        </div>
        <div className={s.artifactBody}>
          <div className={s.draftCard}>
            <div className={s.draftMeta}>
              <div className={s.draftMetaRow}>
                <span className={s.draftMetaKey}>To</span>
                <span className={s.draftMetaVal}>{a.act.to}</span>
              </div>
              <div className={s.draftMetaRow}>
                <span className={s.draftMetaKey}>Re</span>
                <span className={s.draftMetaVal}>{a.act.subject}</span>
              </div>
            </div>
            <p className={s.draftBody}>{a.act.body}</p>
            <div className={s.draftFoot}>
              <span className={`${s.btn} ${s.btnPrimary} ${s.btnQuiet}`} role="presentation">
                {a.act.approve}
              </span>
              <span className={`${s.btn} ${s.btnQuiet}`} role="presentation">
                {a.act.edit}
              </span>
            </div>
          </div>
          <p className={s.body} style={{ marginTop: 12, fontSize: 12 }}>
            {a.act.note}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={isArabic ? `${s.shell} ${s.shellAr}` : s.shell} dir={isArabic ? "rtl" : "ltr"}>
      <header className={s.header} data-scrolled={scrolled ? "true" : "false"}>
        <div className={s.headerInner}>
          <Link href="/" className={s.brand} aria-label={c.brandHome}>
            {isArabic ? "عين" : "Ayn"}
          </Link>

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

          <div className={s.headerRight}>
            <Link href="/login" className={s.ghostLink}>
              {c.login}
            </Link>
            <button
              type="button"
              className={`${s.btn} ${s.btnPrimary} ${s.btnQuiet}`}
              onClick={() => go("/signup")}
            >
              {c.demo}
            </button>
            <div className={s.langToggle} role="group" aria-label={c.language}>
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
              aria-controls="landing-nav"
              aria-label={menuOpen ? c.menuClose : c.menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className={menuOpen ? `${s.menuIcon} ${s.menuIconOpen}` : s.menuIcon} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main className={s.wrap}>
        <section className={s.hero} id="readiness">
          <div className={s.heroCopy} data-reveal>
            <p className={s.eyebrow}>{c.hero.eyebrow}</p>
            <h1 className={s.display}>
              {c.hero.titleTop}
              <br />
              <span className={s.displayMuted}>{c.hero.titleBottom}</span>
            </h1>
            <p className={s.lede}>{c.hero.lede}</p>
            <div className={s.actions}>
              <button type="button" className={`${s.btn} ${s.btnPrimary}`} onClick={() => go("/signup")}>
                {c.demo}
              </button>
              <button type="button" className={s.btn} onClick={() => go("/login")}>
                {c.createAccount}
              </button>
            </div>

            <div className={s.heroFacts}>
              {c.hero.facts.map((fact) => (
                <div key={fact.label} className={s.heroFact}>
                  <p className={`${s.heroFactValue} num`}>{fact.value}</p>
                  <p className={s.heroFactLabel}>{fact.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={s.dossier} data-reveal>
            <div className={s.dossierHead}>
              <span className={s.label}>{c.hero.panelLabel}</span>
              <span className={s.frameTag}>{c.hero.sample}</span>
            </div>
            <div className={s.dossierBody}>
              <div className={s.dossierRingRow}>
                <ReadinessRing value={72} />
                <div className={s.dossierRingMeta}>
                  <p className={s.dossierRingTitle}>{c.hero.ringLabel}</p>
                  <p className={s.dossierRingNote}>{c.hero.ringNote}</p>
                </div>
              </div>

              <div className={s.ledger}>
                <div className={s.ledgerHead}>
                  <span className={s.label}>{c.hero.ledgerLabel}</span>
                  <div className={s.chipRow}>
                    {(["all", "missing", "partial", "covered"] as const).map((key) => (
                      <button
                        key={key}
                        type="button"
                        className={s.chip}
                        data-on={ledgerFilter === key}
                        onClick={() => setLedgerFilter(key)}
                      >
                        {key === "all" ? c.hero.filterAll : c.hero.states[key]}
                      </button>
                    ))}
                  </div>
                </div>
                {ledgerRows.map((row) => (
                  <div key={row.code} className={s.ledgerRow}>
                    <span className={s.ledgerCode}>{row.code}</span>
                    <span className={s.ledgerText}>{row.text}</span>
                    <span className={`${s.state} ${stateClass(row.state)}`}>{stateLabel(row.state)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={s.dossierFoot}>
              <div className={s.meterHead}>
                <span>{c.hero.meterLabel}</span>
                <span>
                  <b className="num">1240</b> <span className="num">/ 2000</span> {c.hero.meterUnit}
                </span>
              </div>
              <div className={s.meter}>
                <span className={s.meterFill} style={{ ["--fill" as string]: "62%" } as React.CSSProperties} />
              </div>
            </div>
          </div>
        </section>

        <section className={s.section} id="product">
          <div className={s.sectionHead} data-reveal>
            <div>
              <p className={s.eyebrow}>{c.product.eyebrow}</p>
              <h2 className={s.sectionTitle}>{c.product.title}</h2>
            </div>
          </div>

          <figure className={s.shotBig} data-reveal>
            <div className={s.frame}>
              <div className={s.frameBar}>
                <span className={s.framePath}>{c.product.shots[0].path}</span>
                <span className={s.frameTag}>EN</span>
              </div>
              <img src="/app/standard.png" alt={c.product.shots[0].alt} width={1440} height={900} loading="lazy" />
            </div>
            <figcaption className={s.frameCap}>
              <span className={s.shotTitle}>{c.product.shots[0].title}</span>
              <span className={s.shotNote}>{c.product.shots[0].note}</span>
            </figcaption>
          </figure>

          <div className={s.shotRow}>
            {[1, 2].map((index) => (
              <figure
                key={index}
                className={s.shot}
                data-reveal
                style={{ ["--d" as string]: "90ms" } as React.CSSProperties}
              >
                <div className={s.frame}>
                  <div className={s.frameBar}>
                    <span className={s.framePath}>{c.product.shots[index].path}</span>
                    <span className={s.frameTag}>EN</span>
                  </div>
                  <img
                    src={index === 1 ? "/app/dashboard.png" : "/app/standards.png"}
                    alt={c.product.shots[index].alt}
                    width={1440}
                    height={900}
                    loading="lazy"
                  />
                </div>
                <figcaption className={s.frameCap}>
                  <span className={s.shotTitle}>{c.product.shots[index].title}</span>
                  <span className={s.shotNote}>{c.product.shots[index].note}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className={s.section} id="standards">
          <div className={s.sectionHead} data-reveal>
            <div>
              <p className={s.eyebrow}>{c.standards.eyebrow}</p>
              <h2 className={s.sectionTitle}>{c.standards.title}</h2>
            </div>
            <div className={s.select}>
              <select
                value={framework}
                onChange={(event) => setFramework(event.target.value)}
                aria-label={c.standards.selectLabel}
              >
                {c.standards.frameworks.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={s.panel} data-reveal>
            <div className={s.ledgerHead} style={{ padding: 0, marginBottom: 8 }}>
              <span className={s.label}>{c.standards.panelLabel}</span>
              <span className={s.frameTag} style={{ marginInlineStart: "auto" }}>
                {c.standards.note}
              </span>
            </div>
            <div className={s.covList}>
              {c.standards.rows.map((row) => (
                <div key={row.id} className={s.covRow}>
                  <div className={s.covMain}>
                    <span className={s.covName}>{row.name}</span>
                    <span className={s.covMeta}>{row.category}</span>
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
          <div className={s.sectionHead} data-reveal>
            <div>
              <p className={s.eyebrow}>{c.how.eyebrow}</p>
              <h2 className={s.sectionTitle}>{c.how.title}</h2>
            </div>
          </div>

          <div data-reveal>
            <div className={s.tabs} role="tablist" aria-label={c.how.tabsLabel}>
              {c.how.steps.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  className={s.tab}
                  data-on={step === item.id}
                  aria-selected={step === item.id}
                  onClick={() => setStep(item.id)}
                >
                  <span className={s.tabIndex}>{String(index + 1).padStart(2, "0")}</span>
                  {item.label}
                </button>
              ))}
            </div>

            <div className={s.stepGrid}>
              <div className={s.stepCopy}>
                <h3 className={s.cardTitle} style={{ fontSize: 21 }}>
                  {activeStep.title}
                </h3>
                <p>{activeStep.body}</p>
                <ul className={s.stepPoints}>
                  {activeStep.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              {stepArtifact(activeStep.id)}
            </div>
          </div>
        </section>

        <section className={s.section} id="horus">
          <div className={s.sectionHead} data-reveal>
            <div>
              <p className={s.eyebrow}>{c.horus.eyebrow}</p>
              <h2 className={s.sectionTitle}>{c.horus.title}</h2>
            </div>
          </div>

          <div className={s.grid2}>
            <div className={s.panel} data-reveal>
              <p className={s.panelLabel}>{c.horus.askLabel}</p>
              <div className={s.field}>
                <label className={s.fieldLabel} htmlFor="horus-ask">
                  {c.horus.inputLabel}
                </label>
                <input
                  id="horus-ask"
                  value={ask}
                  onChange={(event) => setAsk(event.target.value)}
                  placeholder={c.horus.placeholder}
                  maxLength={160}
                />
                <span className={s.fieldHint}>{c.horus.inputDesc}</span>
              </div>
              <div className={s.actions} style={{ marginTop: 16 }}>
                <button type="button" className={s.btn} onClick={() => setAsk("")}>
                  <Sparkles size={15} aria-hidden="true" /> {c.horus.askButton}
                </button>
              </div>
              <div className={s.answer} style={{ marginTop: 16 }}>
                <div className={s.answerHead}>
                  <span className={s.answerTitle}>{c.horus.answerTitle}</span>
                  <span className={s.frameTag}>{c.hero.sample}</span>
                </div>
                {c.mapping.criteria.map((criterion, index) => (
                  <div key={criterion.code} className={s.answerLine}>
                    <span className={s.critCode}>{criterion.code}</span>
                    <span>{criterion.text}</span>
                    <span className={index === 2 ? `${s.critState} ${s.critStateThin}` : s.critState}>
                      {index === 2 ? c.mapping.partial : c.mapping.covered}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className={s.panel} data-reveal style={{ ["--d" as string]: "90ms" } as React.CSSProperties}>
              <p className={s.panelLabel}>{c.horus.draftLabel}</p>
              <div className={s.draftCard}>
                <div className={s.draftMeta}>
                  <div className={s.draftMetaRow}>
                    <span className={s.draftMetaKey}>To</span>
                    <span className={s.draftMetaVal}>{a.act.to}</span>
                  </div>
                  <div className={s.draftMetaRow}>
                    <span className={s.draftMetaKey}>Re</span>
                    <span className={s.draftMetaVal}>{a.act.subject}</span>
                  </div>
                </div>
                <p className={s.draftBody}>{c.horus.draftBody}</p>
                <div className={s.draftFoot}>
                  <span className={`${s.btn} ${s.btnPrimary} ${s.btnQuiet}`} role="presentation">
                    {c.horus.approveButton}
                  </span>
                  <span className={s.frameTag}>{a.act.tag}</span>
                </div>
              </div>
              <div className={s.notice} data-tone="ok" style={{ marginTop: 14 }}>
                <span className={s.noticeMark} aria-hidden="true" />
                <div>
                  <p className={s.noticeTitle}>{c.horus.approveTitle}</p>
                  <p className={s.noticeDesc}>{c.horus.approveDesc}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={s.section} id="evidence">
          <div className={s.sectionHead} data-reveal>
            <div>
              <p className={s.eyebrow}>{c.mapping.eyebrow}</p>
              <h2 className={s.sectionTitle}>{c.mapping.title}</h2>
            </div>
          </div>

          <div className={s.panel} data-reveal>
            <div className={s.mapWrap}>
              <div className={s.docCard}>
                <span className={s.docIcon} aria-hidden="true">
                  <FileStack size={18} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <p className={s.docName}>{c.mapping.docName}</p>
                  <p className={s.docMeta}>{c.mapping.docMeta}</p>
                </div>
              </div>
              <svg className={s.mapLines} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 50 L 100 16" />
                <path d="M0 50 L 100 50" />
                <path d="M0 50 L 100 84" data-accent="true" />
              </svg>
              <div className={s.critList}>
                {c.mapping.criteria.map((criterion, index) => (
                  <div key={criterion.code} className={s.critChip}>
                    <span className={s.critCode}>{criterion.code}</span>
                    <span className={s.critText}>{criterion.text}</span>
                    <span className={index === 2 ? `${s.critState} ${s.critStateThin}` : s.critState}>
                      {index === 2 ? c.mapping.partial : c.mapping.covered}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className={s.notice} data-tone="accent" style={{ marginTop: 18 }}>
              <span className={s.noticeMark} aria-hidden="true" />
              <div>
                <p className={s.noticeTitle}>{c.mapping.noticeTitle}</p>
                <p className={s.noticeDesc}>{c.mapping.noticeDesc}</p>
              </div>
            </div>
          </div>
        </section>

        <section className={s.section} id="comparison">
          <div className={s.sectionHead} data-reveal>
            <div>
              <p className={s.eyebrow}>{c.comparison.eyebrow}</p>
              <h2 className={s.sectionTitle}>{c.comparison.title}</h2>
            </div>
          </div>
          <div className={s.compareRow}>
            <div className={s.panelFlat} data-reveal>
              <p className={s.panelLabel}>{c.comparison.without}</p>
              <ul className={s.compareList}>
                {c.comparison.bad.map((line) => (
                  <li key={line}>
                    <span aria-hidden="true">×</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={s.panelFlat} data-reveal style={{ ["--d" as string]: "90ms" } as React.CSSProperties}>
              <p className={s.panelLabel}>{c.comparison.with}</p>
              <ul className={`${s.compareList} ${s.compareListGood}`}>
                {c.comparison.good.map((line) => (
                  <li key={line}>
                    <span aria-hidden="true">✓</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={s.section} id="security">
          <div className={s.sectionHead} data-reveal>
            <div>
              <p className={s.eyebrow}>{c.security.eyebrow}</p>
              <h2 className={s.sectionTitle}>{c.security.title}</h2>
            </div>
          </div>
          <div className={s.factGrid} data-reveal>
            {c.security.facts.map((fact) => (
              <div key={fact.title} className={s.fact}>
                <p className={s.factTitle}>
                  <ShieldCheck
                    size={14}
                    aria-hidden="true"
                    style={{ marginInlineEnd: 7, verticalAlign: "-2px", color: "var(--ink-3)" }}
                  />
                  {fact.title}
                </p>
                <p className={s.factDesc}>{fact.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={s.section} id="faq">
          <div className={s.sectionHead} data-reveal>
            <div>
              <p className={s.eyebrow}>{c.faq.eyebrow}</p>
              <h2 className={s.sectionTitle}>{c.faq.title}</h2>
            </div>
          </div>
          <div className={s.faqList} data-reveal>
            {c.faq.items.map((item) => {
              const open = openFaq === item.id
              return (
                <div key={item.id} className={s.faqItem}>
                  <button
                    type="button"
                    className={s.faqQuestion}
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : item.id)}
                  >
                    <span>{item.title}</span>
                    <span className={s.faqSign} aria-hidden="true" />
                  </button>
                  {open ? <p className={s.faqAnswer}>{item.content}</p> : null}
                </div>
              )
            })}
          </div>
        </section>

        <section className={s.ctaBand} data-reveal>
          <div>
            <p className={s.eyebrow}>{c.cta.eyebrow}</p>
            <h2 className={s.ctaBandTitle} style={{ marginTop: 12 }}>
              {c.cta.title}
            </h2>
          </div>
          <div className={s.actions} style={{ marginTop: 0 }}>
            <button type="button" className={`${s.btn} ${s.btnPrimary}`} onClick={() => go("/signup")}>
              {c.demo}
            </button>
            <button type="button" className={s.btn} onClick={() => go("/pricing")}>
              {c.cta.pricing}
            </button>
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
            <a className={s.creditLink} href="https://www.thinkerlab.tech" target="_blank" rel="noopener noreferrer">
              {c.footer.builtBy}
              <span className={s.creditArrow} aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </footer>
      </main>

      <div className={s.dockWrap} data-show={scrolled ? "true" : "false"}>
        <div className={s.dock} role="toolbar" aria-label={c.dockLabel}>
          {[
            { id: "readiness", label: c.dock.readiness, icon: <ShieldCheck size={16} aria-hidden="true" /> },
            { id: "product", label: c.dock.product, icon: <FileStack size={16} aria-hidden="true" /> },
            { id: "standards", label: c.dock.standards, icon: <Layers3 size={16} aria-hidden="true" /> },
            { id: "horus", label: c.dock.horus, icon: <Sparkles size={16} aria-hidden="true" /> },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={s.dockItem}
              aria-pressed={active === item.id}
              onClick={() => scrollTo(item.id)}
              title={item.label}
            >
              {item.icon}
              <span className={s.dockLabel}>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
