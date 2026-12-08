"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import dynamic from "next/dynamic"
import { ArrowRight } from "lucide-react"
import { useT } from "@/lib/landing-i18n"
import { useUiLanguage } from "@/lib/ui-language-context"

const HeroDashboardPreview = dynamic(() => import("./HeroDashboardPreview").then(mod => mod.HeroDashboardPreview), { ssr: false })

const STANDARDS = ["ISO 21001", "NCAAA", "MOE", "ABET", "EFQM", "ISO 9001"]

const META = [
  { label: "Frameworks", value: "ISO 21001 · NCAAA · MOE" },
  { label: "Evidence", value: "Policies · course files · minutes" },
]

/**
 * Hero as the title page of the audit file.
 *
 * One idea, carried through: the marketing page is set like a printed report.
 * A serif display for the statement (Fraunces in Latin, Amiri in Arabic, so the
 * register holds in both languages), a hairline frame, a small title-page
 * colophon of the frameworks, and the product itself presented as a captioned
 * figure plate rather than a floating browser window.
 *
 * Palette is warm and printed, not software: paper ground, warm charcoal-brown
 * for text and fills, and a single seal accent (the colour of a stamp) used only
 * on the editorial marks. No black, no blue.
 */
export function Hero({ onOpenDemo }: { onOpenDemo: (type: "demo" | "pricing") => void }) {
  const t = useT()
  const { isArabic } = useUiLanguage()

  return (
    <section className="aynh relative px-5 pb-8 pt-6 md:px-8 md:pb-10 md:pt-8">
      <div className="relative z-10 mx-auto w-full max-w-[920px]">
        {/* Title-page head: eyebrow on the reading edge, document metadata opposite. */}
        <div className="flex items-start justify-between gap-8">
          <p className="aynh-eyebrow inline-flex items-center gap-2">
            <span aria-hidden className="aynh-seal-square" />
            {t("Ayn · quality & compliance for institutions")}
          </p>

          <dl className="hidden shrink-0 gap-10 lg:flex">
            {META.map((item) => (
              <div key={item.label}>
                <dt className="aynh-meta-label">{t(item.label)}</dt>
                <dd className="aynh-meta-value">{t(item.value)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <h1 className={"aynh-title mt-7 max-w-[34rem] md:mt-9" + (isArabic ? " aynh-title-ar" : "")}>
          {t("From evidence chaos to")}{" "}
          <span className="whitespace-nowrap">{t("audit-ready.")}</span>
        </h1>

        <p className="aynh-lede mt-5 max-w-[30rem]">{t("Map evidence to ISO, NCAAA, and global frameworks — then run guided compliance actions from the same AI workflow.")}</p>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={() => onOpenDemo("demo")}
              className="aynh-cta inline-flex h-10 items-center justify-center gap-1.5 px-4 text-[13px] font-medium"
            >
              {t("Book a Demo")}
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </button>
            <Link
              href="/signup"
              className="aynh-cta-ghost inline-flex h-10 items-center justify-center px-4 text-[13px] font-medium"
            >
              {t("Create account")}
            </Link>
        </div>

        {/* Figure: the product as a plate in the report. It settles once on load
            and then holds. Nothing on this page loops. */}
        <motion.figure
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 md:mt-11"
        >
          <div className="flex flex-col gap-1 border-t border-[color:var(--border)] pt-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <figcaption className="aynh-fig-label">{t("Fig. 1 — Evidence mapped to criterion 4.2")}</figcaption>
            <span className="aynh-fig-note">{t("Illustrative example with sample data")}</span>
          </div>

          <div className="aynh-plate mt-2.5">
            <HeroDashboardPreview />
          </div>
        </motion.figure>

        {/* Colophon: the frameworks the product works against, set as a line of
            text rather than a scrolling strip. */}
        <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[color:var(--border)] pt-3">
          {STANDARDS.map((s) => (
            <span key={s} className="aynh-colophon">
              {s}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        /* Palette is the product's own: white surface, Thinker blue on the small
           editorial marks and the primary action, Thinker neutrals everywhere
           else. The distinctiveness here is the structure and the serif, not a
           third colour. */
        .aynh {
          --aynh-accent: #2f6bff;
        }

        /* The hero block shares the page's own white ground, so the navbar sits
           on the same surface and there is no seam above the headline. */
        .aynh-page {
          background-color: transparent;
          border-bottom: 1px solid var(--border);
        }

        .aynh-eyebrow {
          font-size: 10.5px;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--muted-foreground);
        }
        .aynh-seal-square {
          width: 6px;
          height: 6px;
          background: var(--aynh-accent);
          display: inline-block;
        }

        .aynh-meta-label {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--aynh-accent);
        }
        .aynh-meta-value {
          margin-top: 3px;
          font-size: 11.5px;
          letter-spacing: 0.01em;
          color: var(--muted-foreground);
        }

        .aynh-title {
          font-family: var(--font-thinker-headline), ui-serif, Georgia, serif;
          font-weight: 500;
          font-size: 1.875rem;
          line-height: 1.05;
          letter-spacing: -0.015em;
          color: var(--foreground);
          text-wrap: balance;
        }
        .aynh-title-ar {
          font-family: var(--font-arabic-display), serif;
          font-weight: 700;
          font-size: 2rem;
          line-height: 1.4;
          letter-spacing: 0;
        }
        @media (min-width: 768px) {
          .aynh-title { font-size: 2.375rem; }
          .aynh-title-ar { font-size: 2.55rem; }
        }
        @media (min-width: 1280px) {
          .aynh-title { font-size: 2.625rem; }
          .aynh-title-ar { font-size: 2.8rem; }
        }

        .aynh-lede {
          font-size: 14px;
          line-height: 1.6;
          font-weight: 300;
          color: var(--muted-foreground);
        }
        .aynh-title-ar + div .aynh-lede,
        .aynh-lede:lang(ar) {
          font-family: var(--font-arabic), sans-serif;
          line-height: 1.8;
        }

        .aynh-cta {
          background: var(--aynh-accent);
          color: #fff;
          border-radius: 8px;
          transition: background-color 0.2s ease;
        }
        .aynh-cta:hover { background: #2458d8; }

        .aynh-cta-ghost {
          border: 1px solid var(--border);
          border-radius: 8px;
          color: var(--foreground);
          transition: background-color 0.2s ease;
        }
        .aynh-cta-ghost:hover { background: color-mix(in srgb, var(--foreground) 4%, transparent); }

        .aynh-fig-label {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.13em;
          text-transform: uppercase;
          color: var(--aynh-accent);
        }
        .aynh-fig-note {
          font-size: 10.5px;
          letter-spacing: 0.04em;
          color: var(--muted-foreground);
        }

        /* No re-tinting: the plate holds the product as it really looks. The
           only thing restored is the accent, because the landing scale sets the
           page accent to ink and the product's own accent is Thinker blue. */
        .aynh-plate {
          --primary: #2f6bff;
          --primary-foreground: #ffffff;
          --ring: #2f6bff;
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: var(--card);
          box-shadow: 0 18px 44px -34px rgba(15, 23, 42, 0.35);
        }

        .aynh-colophon {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--muted-foreground);
        }
        .aynh-colophon + .aynh-colophon::before {
          content: "·";
          margin-inline-end: 12px;
          color: var(--border);
        }
      `}</style>
    </section>
  )
}
