"use client"

import s from "@/components/landing/thinker-landing.module.css"
import { PublicShell } from "@/components/public/PublicShell"
import { useUiLanguage } from "@/lib/ui-language-context"
import { useReveal } from "@/lib/use-reveal"
import { cn } from "@/lib/utils"
import { Mail } from "lucide-react"

export default function TermsOfServicePage() {
  const { isArabic } = useUiLanguage()
  useReveal()

  return (
    <PublicShell active="/terms/">
      <section className={s.pageHero}>
        <div>
          <p className={s.eyebrow}>{isArabic ? "قانوني" : "Legal"}</p>
          <h1 className={s.pageTitle}>{isArabic ? "شروط الخدمة" : "Terms of Service"}</h1>
          <p className={s.pageLede}>
            {isArabic ? "الاتفاق بين مؤسستك ومنصة عين." : "The agreement between your institution and Ayn."}
          </p>
        </div>
        <div className={s.pageMeta}>
          <p className={s.pageMetaLabel}>{isArabic ? "آخر تحديث" : "Last updated"}</p>
          <p className={s.pageMetaValue}>{isArabic ? "12 مارس 2026" : "March 12, 2026"}</p>
        </div>
      </section>

      <div className={s.docPanel} data-reveal>
        <div className={s.prose}>
          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            <Section title={isArabic ? "1. قبول الشروط" : "1. Acceptance of Terms"}>
              {isArabic
                ? "باستخدام منصة عين، فإنك توافق على الالتزام بشروط الخدمة هذه. إذا كنت لا توافق، يرجى عدم استخدام خدماتنا."
                : "By accessing or using the Ayn Platform, you agree to be bound by these Terms. If you do not agree, please do not use our services."}
            </Section>

            <Section title={isArabic ? "2. وصف الخدمة" : "2. Description of Service"}>
              {isArabic
                ? "توفر عين منصة لضمان الجودة والامتثال مدعومة بالذكاء الاصطناعي — إدارة الأدلة، ربط المعايير، تحليل الفجوات، المدقق الافتراضي حورس، وتقارير الامتثال."
                : "Ayn provides an AI-powered QA and compliance platform — evidence management, standards mapping, gap analysis, Horus AI virtual auditor, and reporting."}
            </Section>

            <Section title={isArabic ? "3. حسابات المستخدمين" : "3. User Accounts"}>
              <ul className={cn("space-y-2", isArabic ? "pr-5" : "pl-5")}>
                {[
                  isArabic ? "تقديم معلومات تسجيل دقيقة" : "Provide accurate registration information",
                  isArabic ? "المسؤولية عن سرية بيانات حسابك" : "Responsible for account confidentiality",
                  isArabic ? "المسؤولية عن الأنشطة تحت حسابك" : "Responsible for account activity",
                  isArabic ? "إبلاغنا فوراً بأي استخدام غير مصرح به" : "Notify us of unauthorized use",
                ].map((text) => (
                  <li key={text} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary/60" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title={isArabic ? "4. الاستخدام المقبول" : "4. Acceptable Use"}>
              <ul className={cn("space-y-2", isArabic ? "pr-5" : "pl-5")}>
                {[
                  isArabic ? "لا تستخدم المنصة لأغراض غير قانونية" : "No unlawful use",
                  isArabic ? "لا ترفع ملفات ضارة" : "No malicious files",
                  isArabic ? "لا تحاول الوصول غير المصرح به" : "No unauthorized access",
                  isArabic ? "لا تعطل وظائف المنصة" : "No disruption of services",
                ].map((text) => (
                  <li key={text} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-destructive/60" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title={isArabic ? "5. الملكية الفكرية" : "5. Intellectual Property"}>
              {isArabic
                ? "منصة عين وحورس AI وجميع البرامج هي ملكية فكرية لشركة عين. أنت تحتفظ بملكية المحتوى الذي ترفعه."
                : "Ayn platform and Horus AI are the intellectual property of Ayn. You retain ownership of uploaded content."}
            </Section>

            <Section title={isArabic ? "6. المحتوى المولد بالذكاء الاصطناعي" : "6. AI-Generated Content"}>
              {isArabic
                ? "حورس AI يقدم تحليلات كأدوات دعم قرار. يجب مراجعة المخرجات من قبل متخصصين قبل استخدامها لتقديمات الاعتماد."
                : "Horus AI provides decision-support tools. AI outputs should be reviewed by qualified professionals."}
            </Section>

            <Section title={isArabic ? "7. الحد من المسؤولية" : "7. Limitation of Liability"}>
              {isArabic
                ? "عين غير مسؤولة عن الأضرار غير المباشرة الناشئة عن استخدام المنصة."
                : "Ayn shall not be liable for indirect damages arising from platform use."}
            </Section>

            <Section title={isArabic ? "8. الاتصال بنا" : "8. Contact"}>
              {isArabic ? "للاستفسار، اتصل بنا:" : "For questions, contact us:"}
            </Section>
          </div>

          <div className="mt-8 pt-6 border-t border-border flex items-center gap-3">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <a href="mailto:anwarmousa100@gmail.com" className="text-sm text-primary hover:underline font-medium">anwarmousa100@gmail.com</a>
          </div>
        </div>
      </div>
    </PublicShell>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold text-foreground">{title}</h2>
      <div>{children}</div>
    </section>
  )
}
