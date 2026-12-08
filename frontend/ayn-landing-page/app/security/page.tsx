"use client"

import { Eye, Key, Lock, Mail, RefreshCw, Server, Shield } from "lucide-react"

import s from "@/components/landing/thinker-landing.module.css"
import { PublicShell } from "@/components/public/PublicShell"
import { useUiLanguage } from "@/lib/ui-language-context"
import { useReveal } from "@/lib/use-reveal"

const SECURITY_FEATURES = [
  {
    icon: Lock,
    title: { en: "Encryption", ar: "التشفير" },
    desc: {
      en: "All data encrypted in transit (TLS 1.3) and at rest (AES-256). Evidence is stored in isolated, encrypted buckets.",
      ar: "جميع البيانات مشفرة أثناء النقل (TLS 1.3) وعند التخزين (AES-256). الأدلة في وحدات تخزين معزولة ومشفرة.",
    },
  },
  {
    icon: Key,
    title: { en: "Authentication", ar: "المصادقة" },
    desc: {
      en: "Email and password sign-in with signed session tokens, and role-based access across the platform.",
      ar: "تسجيل الدخول بالبريد وكلمة المرور مع رموز جلسة موقّعة، وصلاحيات مبنية على الأدوار عبر المنصة.",
    },
  },
  {
    icon: Eye,
    title: { en: "Access control", ar: "التحكم بالوصول" },
    desc: {
      en: "Fine-grained permissions keep each role to the records it covers, with a full audit trail behind every change.",
      ar: "صلاحيات دقيقة تُبقي كل دور داخل نطاق سجلاته، مع سجل تدقيق كامل خلف كل تغيير.",
    },
  },
  {
    icon: Server,
    title: { en: "Infrastructure", ar: "البنية التحتية" },
    desc: {
      en: "Enterprise cloud with automated backups and redundancy, run for continuous availability.",
      ar: "سحابة مؤسسية مع نسخ احتياطي تلقائي وتكرار، مُدارة لاستمرارية التشغيل.",
    },
  },
  {
    icon: Shield,
    title: { en: "Compliance", ar: "الامتثال" },
    desc: {
      en: "Built on data protection principles and the practices expected of educational data.",
      ar: "مبنية على مبادئ حماية البيانات والممارسات المتوقعة للبيانات التعليمية.",
    },
  },
  {
    icon: RefreshCw,
    title: { en: "Monitoring", ar: "المراقبة" },
    desc: {
      en: "Continuous security monitoring, rate limiting and automated threat detection.",
      ar: "مراقبة أمنية مستمرة، وتحديد معدل الاستخدام، وكشف التهديدات الآلي.",
    },
  },
]

export default function SecurityPage() {
  const { isArabic } = useUiLanguage()
  useReveal()

  return (
    <PublicShell active="/security/">
      <section className={s.pageHero}>
        <div>
          <p className={s.eyebrow}>{isArabic ? "الأمان" : "Security"}</p>
          <h1 className={s.pageTitle}>{isArabic ? "الأمان في عين" : "Security at Ayn"}</h1>
          <p className={s.pageLede}>
            {isArabic
              ? "بيانات مؤسستك تستحق أعلى مستوى من الحماية. الأمان مبني في كل طبقة، لا مضاف بعدها."
              : "Your institution's records deserve the highest protection. Security is built into every layer, not added after it."}
          </p>
        </div>
        <div className={s.pageMeta}>
          <p className={s.pageMetaLabel}>{isArabic ? "التشفير" : "Encryption"}</p>
          <p className={`${s.pageMetaValue} num`}>TLS 1.3 · AES-256</p>
        </div>
      </section>

      <section className={s.section} data-reveal>
        <div className={s.factGrid}>
          {SECURITY_FEATURES.map((feature) => {
            const Icon = feature.icon
            return (
              <div key={feature.title.en} className={s.fact}>
                <p className={s.factTitle}>
                  <Icon
                    size={14}
                    aria-hidden="true"
                    style={{ marginInlineEnd: 7, verticalAlign: "-2px", color: "var(--ink-3)" }}
                  />
                  {isArabic ? feature.title.ar : feature.title.en}
                </p>
                <p className={s.factDesc}>{isArabic ? feature.desc.ar : feature.desc.en}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className={s.ctaBand} data-reveal>
        <div>
          <p className={s.eyebrow}>{isArabic ? "لديك سؤال أمني؟" : "Security questions"}</p>
          <h2 className={s.ctaBandTitle}>
            {isArabic
              ? "راسلنا لأي استفسار أو للإبلاغ عن ثغرة."
              : "Write to us with a question, or to report a vulnerability."}
          </h2>
        </div>
        <div className={s.actions} style={{ marginTop: 0 }}>
          <a className={`${s.btn} ${s.btnPrimary}`} href="mailto:anwarmousa100@gmail.com">
            <Mail size={15} aria-hidden="true" />
            {isArabic ? "اتصل بفريق الأمان" : "Contact the security team"}
          </a>
        </div>
      </section>
    </PublicShell>
  )
}
