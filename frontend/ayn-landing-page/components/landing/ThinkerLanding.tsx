"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  Brain,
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
import s from "./thinker-landing.module.css"

const sections = [
  { id: "readiness", label: "Readiness" },
  { id: "product", label: "Product" },
  { id: "standards", label: "Standards" },
  { id: "horus", label: "Horus" },
]

const frameworks = [
  { value: "iso", label: "ISO 21001" },
  { value: "ncaaa", label: "NCAAA" },
  { value: "nagae", label: "NAGAE" },
  { value: "msc", label: "MSC Framework" },
  { value: "own", label: "Your own framework" },
]

const standardsRows = [
  { id: "iso", name: "ISO 21001", category: "Quality management", progress: 82 },
  { id: "ncaaa", name: "NCAAA", category: "National accreditation", progress: 64 },
  { id: "nagae", name: "NAGAE", category: "Institutional review", progress: 71 },
  { id: "msc", name: "MSC Framework", category: "Programme standards", progress: 45 },
  { id: "custom", name: "Custom framework", category: "Your own criteria", progress: 38 },
]

const steps = [
  {
    id: "upload",
    label: "Upload",
    title: "Drop in policies, course files and reports",
    body: "Horus reads every document, tags what each one proves, and keeps the original file one click away.",
    points: [
      "PDF, Word and scanned files",
      "The original stays attached to its criterion",
      "Nothing is edited or rewritten on the way in",
    ],
  },
  {
    id: "map",
    label: "Map",
    title: "Every file lands on a criterion",
    body: "Documents map to the criteria of ISO 21001, NCAAA, NAGAE or your own framework, with the source kept attached.",
    points: [
      "ISO 21001, NCAAA, NAGAE and custom frameworks",
      "Each claim points back to the file and the page",
      "You confirm or move a mapping at any time",
    ],
  },
  {
    id: "gaps",
    label: "Find gaps",
    title: "See weak coverage before an external review",
    body: "Missing and thin evidence surface as a ranked list, so the review team sees what is not covered yet.",
    points: [
      "Criteria with no evidence, ranked first",
      "Thin coverage flagged separately from missing",
      "Readiness moves as evidence lands",
    ],
  },
  {
    id: "act",
    label: "Act",
    title: "Horus drafts the follow-up",
    body: "It writes the request, assigns the owner and asks before anything changes. You approve, it records.",
    points: [
      "A request drafted for the missing evidence",
      "Owner and deadline attached",
      "Sent only after you approve it",
    ],
  },
]

const faqs = [
  {
    id: "accreditation",
    title: "Does Ayn replace our accreditation consultants?",
    content:
      "No. It removes the spreadsheet work around them: mapping, chasing and status. Your team still makes the judgement calls.",
  },
  {
    id: "standards",
    title: "Which standards can we run?",
    content:
      "ISO 21001, NCAAA, NAGAE and the MSC framework come mapped. You can also load a custom framework and define its criteria yourself.",
  },
  {
    id: "approval",
    title: "Does Horus change anything on its own?",
    content:
      "It drafts. Every request, assignment and edit waits for a person to approve it, and the change is recorded against that person.",
  },
  {
    id: "arabic",
    title: "Does it work in Arabic?",
    content:
      "Yes. The workspace switches to Arabic with a right-to-left layout, and Horus answers in whichever language you ask in.",
  },
  {
    id: "migration",
    title: "How long does onboarding take?",
    content:
      "Most institutions start with one programme or one standard, import the evidence they already have, and widen from there.",
  },
]

export default function ThinkerLanding() {
  const [active, setActive] = useState("readiness")
  const [menuOpen, setMenuOpen] = useState(false)
  const [framework, setFramework] = useState("iso")
  const [step, setStep] = useState("upload")
  const [ask, setAsk] = useState("")
  const [drafts, setDrafts] = useState(true)
  const [autoMap, setAutoMap] = useState(true)

  const stepView = useMemo(
    () =>
      steps.map((item) => ({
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
    []
  )

  const scrollTo = (id: string) => {
    setActive(id)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <div className={s.shell}>
      <header className={s.header}>
        <div className={s.headerTop}>
          <Link href="/" className={s.brand} aria-label="Ayn home">
            Ayn
          </Link>
          <div className={s.headerRight}>
            <Link href="/login" className={s.ghostLink}>
              Log in
            </Link>
            <span className={s.primaryCta}>
              <MaterialButton variant="graphite" onClick={() => { window.location.href = "/signup" }}>
                Book a demo
              </MaterialButton>
            </span>
            <button
              type="button"
              className={s.menuButton}
              aria-expanded={menuOpen}
              aria-controls="landing-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className={menuOpen ? `${s.menuIcon} ${s.menuIconOpen}` : s.menuIcon} aria-hidden="true" />
            </button>
          </div>
        </div>
        <nav
          id="landing-nav"
          className={menuOpen ? `${s.nav} ${s.navOpen}` : s.nav}
          aria-label="Sections"
        >
          {[
            ["readiness", "Readiness"],
            ["standards", "Standards"],
            ["how-it-works", "How it works"],
            ["horus", "Horus"],
            ["product", "Product"],
            ["faq", "FAQ"],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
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
              For universities and colleges preparing for accreditation
            </p>
            <h1 className={`${s.display}`} style={{ marginTop: 18 }}>
              Audit-ready,
              <br />
              <span className={s.displayMuted}>all year.</span>
            </h1>
            <p className={s.lede}>
              Every document, every criterion, one place. Horus does the mapping
              and drafts the follow-up. Your team reviews instead of chasing
              files.
            </p>
            <div className={s.actions}>
              <span className={s.primaryCta}>
                <MaterialButton variant="graphite" onClick={() => { window.location.href = "/signup" }}>
                  Book a demo
                </MaterialButton>
              </span>
              <MaterialButton onClick={() => { window.location.href = "/login" }}>
                Create account
              </MaterialButton>
            </div>
          </div>

          <div className={s.panel}>
            <p className={s.panelLabel}>Readiness</p>
            <div className={s.readinessGrid}>
              <ProgressRing value={72} label="Overall" />
              <div className={s.stack}>
                <StorageMeter
                  used={1240}
                  total={2000}
                  unit="files"
                  label="Evidence indexed"
                />
                <MaterialSwitch
                  checked={autoMap}
                  onChange={setAutoMap}
                  label="Auto-map new files"
                  description="Horus tags each upload against the active framework."
                />
                <MaterialSwitch
                  checked={drafts}
                  onChange={setDrafts}
                  label="Draft follow-ups"
                  description="It writes the request and waits for your approval."
                />
              </div>
            </div>
          </div>
        </section>

        <section className={s.section} id="product">
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>The product</p>
              <h2 className={s.sectionTitle} style={{ marginTop: 10 }}>
                This is the actual workspace, not a mockup.
              </h2>
            </div>
          </div>
          <figure className={s.shotBig}>
            <img
              src="/app/standard.png"
              alt="Ayn standard detail: ISO 21001 with 52 criteria, 43 covered and 83% coverage"
              width={1440}
              height={900}
              loading="lazy"
            />
            <figcaption>
              <span className={s.shotTitle}>Standard detail</span>
              <span className={s.shotNote}>
                ISO 21001, 43 of 52 criteria covered, every document attached to
                the clause it proves.
              </span>
            </figcaption>
          </figure>
          <div className={s.shotRow}>
            <figure className={s.shot}>
              <img
                src="/app/dashboard.png"
                alt="Ayn dashboard: readiness score, evidence items, compliance health"
                width={1440}
                height={900}
                loading="lazy"
              />
              <figcaption>
                <span className={s.shotTitle}>Dashboard</span>
                <span className={s.shotNote}>Readiness across tracked standards.</span>
              </figcaption>
            </figure>
            <figure className={s.shot}>
              <img
                src="/app/standards.png"
                alt="Ayn standards hub: four frameworks, 178 criteria points, 66% average coverage"
                width={1440}
                height={900}
                loading="lazy"
              />
              <figcaption>
                <span className={s.shotTitle}>Standards hub</span>
                <span className={s.shotNote}>Weakest framework surfaced first.</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className={s.section} id="standards">
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>Standards</p>
              <h2 className={s.sectionTitle} style={{ marginTop: 10 }}>
                One library, every framework you answer to.
              </h2>
            </div>
            <div style={{ minWidth: 220 }}>
              <GlassSelect
                value={framework}
                onChange={setFramework}
                options={frameworks}
                ariaLabel="Active framework"
              />
            </div>
          </div>
          <div className={s.panel}>
            <p className={s.panelLabel}>Coverage by standard</p>
            <div className={s.covList}>
              {standardsRows.map((row) => (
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
              <p className={s.eyebrow}>How it works</p>
              <h2 className={s.sectionTitle} style={{ marginTop: 10 }}>
                One loop from document to decision.
              </h2>
            </div>
          </div>
          <div className={s.panel}>
            <MaterialTabs
              items={stepView}
              value={step}
              onChange={setStep}
              label="How Ayn works"
            />
          </div>
        </section>

        <section className={s.section} id="horus">
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>Horus</p>
              <h2 className={s.sectionTitle} style={{ marginTop: 10 }}>
                An assistant that knows your records.
              </h2>
            </div>
          </div>
          <div className={s.grid2}>
            <div className={s.panel}>
              <p className={s.panelLabel}>Ask</p>
              <MaterialInput
                label="What do you need?"
                value={ask}
                onChange={setAsk}
                placeholder="Which criteria still have no evidence?"
                maxLength={160}
                description="Ask in Arabic or English. Horus answers from your documents."
              />
              <div className={s.actions}>
                <MaterialButton onClick={() => setAsk("")}>
                  <Sparkles size={15} aria-hidden="true" /> Ask Horus
                </MaterialButton>
              </div>
              <div style={{ marginTop: 16 }}>
                <InlineNotice
                  title="Three criteria still have no evidence"
                  description="Clause 7.5, strategic plan has no signature, and two audit reports are missing."
                  tone="warning"
                />
              </div>
            </div>
            <div className={s.panel}>
              <p className={s.panelLabel}>Draft</p>
              <div className={s.stack}>
                <div className={s.panelFlat}>
                  <h3 className={s.cardTitle}>Evidence request</h3>
                  <p className={s.cardBody}>
                    To: Quality office. Please upload the signed strategic plan
                    for clause 7.5 before the review window opens.
                  </p>
                </div>
                <InlineNotice
                  title="Nothing is sent until you approve"
                  description="Horus prepares the request and the assignment. You review, then it goes out."
                  tone="success"
                />
                <div className={s.actions} style={{ marginTop: 0 }}>
                  <span className={s.primaryCta}>
                    <MaterialButton variant="graphite" onClick={() => setAsk("")}>
                      Approve draft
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
              <p className={s.eyebrow}>Mapping</p>
              <h2 className={s.sectionTitle} style={{ marginTop: 10 }}>
                One document, split across the criteria it proves.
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
                  <p className={s.docName}>Strategic plan 2026 (signed).pdf</p>
                  <p className={s.docMeta}>42 pages · uploaded 14 Nov</p>
                </div>
              </div>
              <svg className={s.mapLines} viewBox="0 0 120 180" aria-hidden="true">
                <path d="M4 90 C 50 90, 60 26, 116 26" />
                <path d="M4 90 C 50 90, 60 90, 116 90" />
                <path d="M4 90 C 50 90, 60 154, 116 154" />
              </svg>
              <div className={s.critList}>
                <div className={s.critChip}>
                  <span className={s.critCode}>1.2</span>
                  <span className={s.critText}>Mission and strategic direction</span>
                  <span className={s.critState}>covered</span>
                </div>
                <div className={s.critChip}>
                  <span className={s.critCode}>1.3</span>
                  <span className={s.critText}>Governance and accountability</span>
                  <span className={s.critState}>covered</span>
                </div>
                <div className={s.critChip}>
                  <span className={s.critCode}>2.1</span>
                  <span className={s.critText}>Planning implementation</span>
                  <span className={`${s.critState} ${s.critStateThin}`}>partial</span>
                </div>
              </div>
            </div>
            <InlineNotice
              title="Horus proposes the mapping, you confirm it"
              description="Each criterion keeps the page it came from, so a reviewer can open the source in one click."
              tone="success"
            />
          </div>
        </section>

        <section className={s.section} id="comparison">
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>Before and after</p>
              <h2 className={s.sectionTitle} style={{ marginTop: 10 }}>
                What changes when the evidence lives in one place.
              </h2>
            </div>
          </div>
          <div className={s.compareRow}>
            <div className={s.panelFlat}>
              <p className={s.panelLabel}>Without Ayn</p>
              <ul className={s.compareList}>
                <li><span aria-hidden="true">×</span><span>Evidence scattered across drives and email</span></li>
                <li><span aria-hidden="true">×</span><span>Gaps found the week before the audit</span></li>
                <li><span aria-hidden="true">×</span><span>Spreadsheets to track every criterion</span></li>
                <li><span aria-hidden="true">×</span><span>Follow-up chased by hand</span></li>
              </ul>
            </div>
            <div className={s.panelFlat}>
              <p className={s.panelLabel}>With Ayn</p>
              <ul className={`${s.compareList} ${s.compareListGood}`}>
                <li><span aria-hidden="true">✓</span><span>One vault, linked to the criteria</span></li>
                <li><span aria-hidden="true">✓</span><span>Gaps flagged the day evidence changes</span></li>
                <li><span aria-hidden="true">✓</span><span>Live coverage per standard</span></li>
                <li><span aria-hidden="true">✓</span><span>Horus drafts and assigns the follow-up</span></li>
              </ul>
            </div>
          </div>
        </section>

        <section className={s.section} id="security">
          <div className={s.panel}>
            <InlineNotice
              title="Built for institutions that answer to auditors"
              description="Encrypted in transit and at rest, role-based access for deans, quality leads and reviewers, and nothing changes without a person approving it."
              tone="neutral"
            />
          </div>
        </section>

        <section className={s.section} id="faq">
          <div className={s.sectionHead}>
            <div>
              <p className={s.eyebrow}>FAQ</p>
              <h2 className={s.sectionTitle} style={{ marginTop: 10 }}>
                What quality teams ask first.
              </h2>
            </div>
          </div>
          <div className={s.panel}>
            <SoftAccordion items={faqs} />
          </div>
        </section>

        <section className={s.cta}>
          <div>
            <p className={s.eyebrow}>Start</p>
            <h2 className={s.sectionTitle} style={{ marginTop: 10 }}>
              Walk into the next review already ready.
            </h2>
          </div>
          <div className={s.actions} style={{ marginTop: 0 }}>
            <span className={s.primaryCta}>
              <MaterialButton variant="graphite" onClick={() => { window.location.href = "/signup" }}>
                Book a demo
              </MaterialButton>
            </span>
            <MaterialButton onClick={() => { window.location.href = "/pricing" }}>
              See pricing
            </MaterialButton>
          </div>
        </section>

        <footer className={s.footer}>
          <div>
            <p className={s.footerBrand}>Ayn</p>
            <p className={s.body} style={{ marginTop: 10, maxWidth: "34ch" }}>
              AI-powered quality assurance and compliance platform for
              educational institutions.
            </p>
            <p className={s.body} style={{ marginTop: 10 }}>
              <a href="mailto:anwarmousa100@gmail.com">anwarmousa100@gmail.com</a>
            </p>
          </div>
          <div className={s.footerCol}>
            <h4>Product</h4>
            <a href="#readiness">Readiness</a>
            <a href="#standards">Standards</a>
            <a href="#horus">Horus</a>
            <a href="/pricing">Pricing</a>
          </div>
          <div className={s.footerCol}>
            <h4>Standards</h4>
            <a href="#standards">ISO 21001</a>
            <a href="#standards">NCAAA</a>
            <a href="#standards">NAGAE</a>
            <a href="#standards">MSC</a>
          </div>
          <div className={s.footerCol}>
            <h4>Company</h4>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/security">Security</a>
            <a href="/login">Log in</a>
          </div>
          <div className={s.footerBottom}>
            <span>© 2026 Ayn Platform. All rights reserved.</span>
            <span className={s.credit}>
              <Brain size={13} aria-hidden="true" /> Built by Thinker
            </span>
          </div>
        </footer>
      </main>

      <div className={s.dockWrap}>
        <MaterialDock
          items={sections.map((section) => ({
            id: section.id,
            label: section.label,
            icon:
              section.id === "readiness" ? (
                <ShieldCheck size={18} aria-hidden="true" />
              ) : section.id === "product" ? (
                <FileStack size={18} aria-hidden="true" />
              ) : section.id === "standards" ? (
                <Layers3 size={18} aria-hidden="true" />
              ) : (
                <Sparkles size={18} aria-hidden="true" />
              ),
          }))}
          value={active}
          onChange={scrollTo}
          label="Jump to a section"
        />
      </div>
    </div>
  )
}
