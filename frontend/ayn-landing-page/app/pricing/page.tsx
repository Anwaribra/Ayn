"use client"

import { Fragment } from "react"
import { Check, X } from "lucide-react"

import s from "@/components/landing/thinker-landing.module.css"
import { PublicShell } from "@/components/public/PublicShell"
import { useUiLanguage } from "@/lib/ui-language-context"
import { publicCopy } from "@/lib/i18n-public"
import { useReveal } from "@/lib/use-reveal"

export default function PricingPage() {
  const { isArabic } = useUiLanguage()
  const c = publicCopy(isArabic)
  const p = c.pricing

  useReveal()

  const go = (href: string) => {
    window.location.href = href
  }

  return (
    <PublicShell active="/pricing/">
      <section className={s.pageHero}>
        <div>
          <p className={s.eyebrow}>{p.eyebrow}</p>
          <h1 className={s.pageTitle}>{p.title}</h1>
          <p className={s.pageLede}>{p.lede}</p>
        </div>
        <div className={s.pageMeta}>
          <p className={s.pageMetaLabel}>{p.features}</p>
          <p className={s.pageMetaValue}>
            {isArabic ? "ثلاث خطط · بلا رسوم خفية" : "Three plans · no hidden fees"}
          </p>
        </div>
      </section>

      <div className={s.plans} data-reveal>
        {p.plansData.map((plan) => (
          <article key={plan.name} className={plan.popular ? `${s.plan} ${s.planFeatured}` : s.plan}>
            <div className={s.planHead}>
              <h2 className={s.planName}>{plan.name}</h2>
              <span className={s.planBadge}>{plan.badge}</span>
            </div>
            <p className={s.planDesc}>{plan.desc}</p>
            <div>
              <p className={s.planPrice}>{plan.price}</p>
              <p className={s.planBilling}>{plan.billing}</p>
            </div>
            <div className={s.planCta}>
              <button
                type="button"
                className={plan.popular ? `${s.btn} ${s.btnPrimary}` : s.btn}
                onClick={() => go("/signup/")}
              >
                {plan.cta}
              </button>
            </div>
            <div className={s.planDivider} />
            <p className={s.planListLabel}>{p.included}</p>
            <ul className={s.planList}>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <Check size={14} aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <section className={s.section} id="compare" style={{ marginTop: 64 }}>
        <p className={s.eyebrow}>{p.compareEyebrow}</p>
        <h2 className={s.sectionTitle} style={{ marginTop: 10 }}>
          {p.compareTitle}
        </h2>
        <p className={s.pageLede}>{p.compareLede}</p>

        <div className={s.compareWrap}>
          <table className={s.compareTable}>
            <thead>
              <tr>
                <th scope="col">{p.features}</th>
                <th scope="col">{p.plansData[0].name}</th>
                <th scope="col" className={s.isFeatured}>
                  {p.plansData[1].name}
                </th>
                <th scope="col">{p.plansData[2].name}</th>
              </tr>
            </thead>
            <tbody>
              {p.groups.map((group) => (
                <Fragment key={group.category}>
                  <tr className={s.compareCategory}>
                    <td colSpan={4}>{group.category}</td>
                  </tr>
                  {group.items.map((row) => (
                    <tr key={row.name}>
                      <td>{row.name}</td>
                      {[row.pilot, row.faculty, row.enterprise].map((value, index) => (
                        <td key={index}>
                          {typeof value === "boolean" ? (
                            value ? (
                              <Check size={15} className={s.compareYes} aria-label={isArabic ? "متوفر" : "included"} />
                            ) : (
                              <X size={15} className={s.compareNo} aria-label={isArabic ? "غير متوفر" : "not included"} />
                            )
                          ) : (
                            value
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={s.ctaBand} data-reveal>
        <div>
          <p className={s.eyebrow}>{p.ctaEyebrow}</p>
          <h2 className={s.ctaBandTitle}>{p.ctaTitle}</h2>
        </div>
        <div className={s.actions} style={{ marginTop: 0 }}>
          <button type="button" className={`${s.btn} ${s.btnPrimary}`} onClick={() => go("/signup/")}>
            {p.ctaDemo}
          </button>
          <button type="button" className={s.btn} onClick={() => go("/login")}>
            {p.ctaSignup}
          </button>
        </div>
      </section>
    </PublicShell>
  )
}
