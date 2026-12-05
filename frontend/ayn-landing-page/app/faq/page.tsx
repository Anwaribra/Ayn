"use client"

import { useState } from "react"
import { ChevronDown, Search, HelpCircle, MessageCircle, BookOpen, Shield } from "lucide-react"
import s from "@/components/landing/thinker-landing.module.css"
import { PublicShell } from "@/components/public/PublicShell"
import { MaterialButton } from "@/components/thinker-ui/MaterialControls"
import { useUiLanguage } from "@/lib/ui-language-context"

type Language = "en" | "ar"

const FAQ_CONTENT = {
  en: {
    title: "Frequently Asked Questions",
    subtitle: "Everything you need to know about Horus AI and the Ayn Platform.",
    searchPlaceholder: "Search for answers...",
    categories: [
      {
        name: "General",
        icon: HelpCircle,
        questions: [
          {
            q: "What exactly is Horus AI?",
            a: "Horus AI is a specialized intelligence engine built exclusively for educational quality assurance. It acts as an autonomous auditor, evidence collector, and gap analyzer for standards like ISO 21001 and NCAAA."
          },
          {
            q: "Who is the Ayn platform for?",
            a: "Ayn is designed for K-12 Schools, Universities, and Training Centers. Whether you are a principal preparing for a local audit, or a university dean aligning multiple colleges to international standards, Ayn centralizes the entire compliance process."
          },
          {
            q: "Do I need technical expertise to use this?",
            a: "Not at all. Ayn is designed with a user-friendly, 'no-code' philosophy. If you can use basic email or document editing software, you can use Ayn. Horus AI handles the complex mapping and analysis in the background."
          }
        ]
      },
      {
        name: "Evidence & Auditing",
        icon: BookOpen,
        questions: [
          {
            q: "How does Horus AI collect evidence?",
            a: "Horus can ingest documents (PDFs, Word files, spreadsheets) and automatically scan them to extract relevant evidence. It then maps this evidence directly to the specific criteria required by your chosen standard."
          },
          {
            q: "What happens if my institution is missing evidence?",
            a: "This is where the 'Gap Analysis Engine' comes in. Horus AI constantly compares your uploaded evidence against the target standard. If a gap is detected, it flags the missing requirement and can suggest actionable steps."
          },
          {
            q: "Can multiple team members upload evidence?",
            a: "Yes. Ayn supports granular role-based access. Teachers, faculty members, and administrators can upload evidence to their assigned domains, and the central quality team can review and approve it."
          }
        ]
      },
      {
        name: "Security & Standards",
        icon: Shield,
        questions: [
          {
            q: "Which quality standards are currently supported?",
            a: "Ayn natively supports major standards including ISO 21001 and the NCAAA framework. We are continuously adding more regional and international frameworks."
          },
          {
            q: "Is our institutional data secure?",
            a: "Absolutely. We employ enterprise-grade encryption for data at rest and in transit. Your documents are processed in secure, isolated environments, and we strictly adhere to regional data privacy regulations."
          },
          {
            q: "Can we export the final self-study reports?",
            a: "Yes. Once Horus AI compiles and verifies all evidence, you can generate comprehensive, audit-ready self-study reports in standard formats (PDF, Word) with a single click."
          }
        ]
      },
      {
        name: "Onboarding & Support",
        icon: MessageCircle,
        questions: [
          {
            q: "How long does it take to implement Ayn?",
            a: "For most institutions, basic setup and standard configuration can be completed in under 2 weeks. Full integration with your LMS/SIS and historical data migration typically takes 4-6 weeks."
          },
          {
            q: "Do you provide training for our faculty?",
            a: "Absolutely. We offer comprehensive onboarding programs, including live webinars for your quality team, video tutorials for faculty, and a dedicated Customer Success Manager for enterprise clients."
          },
          {
            q: "How does the pricing work?",
            a: "Our pricing is tiered based on the size of your institution and the number of frameworks you need to manage. Contact our sales team for a custom quote."
          }
        ]
      }
    ]
  },
  ar: {
    title: "الأسئلة الشائعة",
    subtitle: "كل ما تحتاج معرفته عن حورس الذكاء الاصطناعي ومنصة عين.",
    searchPlaceholder: "ابحث عن إجابات...",
    categories: [
      {
        name: "عام",
        icon: HelpCircle,
        questions: [
          {
            q: "ما هو حورس للذكاء الاصطناعي بالتحديد؟",
            a: "حورس هو محرك ذكاء اصطناعي متخصص تم بناؤه حصرياً لضمان الجودة التعليمية. يعمل كمدقق مستقل، وجامع للأدلة، ومحلل للفجوات للمعايير مثل الاعتماد الأكاديمي والأيزو 21001."
          },
          {
            q: "لمن تم تصميم منصة عين؟",
            a: "منصة عين مصممة للمدارس والجامعات ومراكز التدريب. سواء كنت مدير مدرسة يستعد لتدقيق محلي، أو عميد جامعة يسعى لمواءمة كليات متعددة مع المعايير الدولية، فإن عين تمركز عملية الامتثال بالكامل."
          },
          {
            q: "هل أحتاج إلى خبرة تقنية لاستخدام المنصة؟",
            a: "على الإطلاق. تم تصميم عين بفلسفة سهلة الاستخدام. إذا كنت تستطيع استخدام البريد الإلكتروني أو برامج تحرير النصوص، يمكنك استخدام عين بسلاسة."
          }
        ]
      },
      {
        name: "الأدلة والتدقيق",
        icon: BookOpen,
        questions: [
          {
            q: "كيف يقوم حورس بجمع الأدلة؟",
            a: "يمكن لحورس استيعاب المستندات ومسحها ضوئياً تلقائياً لاستخراج الأدلة ذات الصلة. ثم يقوم بربطها مباشرة بالمعايير المحددة التي يتطلبها الإطار المختار."
          },
          {
            q: "ماذا يحدث إذا كانت مؤسستي تفتقر إلى بعض الأدلة؟",
            a: "هنا يأتي دور محرك تحليل الفجوات. يقارن حورس باستمرار الأدلة المرفوعة بالمعيار المستهدف. إذا اكتشف فجوة، يشير إلى المطلب المفقود ويقترح خطوات قابلة للتنفيذ."
          },
          {
            q: "هل يمكن لأعضاء فريق متعددين رفع الأدلة؟",
            a: "نعم. تدعم عين صلاحيات الوصول الدقيقة والمبنية على الأدوار. يمكن للمعلمين والإداريين رفع الأدلة في نطاقاتهم المخصصة."
          }
        ]
      },
      {
        name: "الأمان والمعايير",
        icon: Shield,
        questions: [
          {
            q: "ما هي معايير الجودة المدعومة حالياً؟",
            a: "تدعم عين بشكل أساسي الأيزو 21001 وإطار NCAAA. ونحن نضيف باستمرار المزيد من الأطر الإقليمية والدولية."
          },
          {
            q: "هل بيانات مؤسستنا آمنة؟",
            a: "بالتأكيد. نستخدم تشفير بدرجة المؤسسات الكبرى للبيانات المخزنة وأثناء النقل. تتم معالجة مستنداتك في بيئات معزولة وآمنة."
          },
          {
            q: "هل يمكننا تصدير التقارير النهائية؟",
            a: "نعم. يمكنك إنشاء تقارير دراسة ذاتية جاهزة للتدقيق بالتنسيقات القياسية بنقرة واحدة."
          }
        ]
      },
      {
        name: "التدريب والدعم",
        icon: MessageCircle,
        questions: [
          {
            q: "كم يستغرق تشغيل المنصة؟",
            a: "للمؤسسات، يمكن إكمال الإعداد الأساسي في أقل من أسبوعين. التكامل الكامل وترحيل البيانات يستغرق من 4 إلى 6 أسابيع."
          },
          {
            q: "هل تقدمون تدريباً؟",
            a: "نقدم برامج إعداد شاملة، تتضمن ورش عمل ودروس فيديو ومدير حسابات مخصص."
          },
          {
            q: "كيف يتم تحديد الأسعار؟",
            a: "تعتمد الخطط على حجم مؤسستك وعدد الأطر التي تحتاج لإدارتها. تواصل مع فريق المبيعات للحصول على عرض سعر."
          }
        ]
      }
    ]
  }
}

export default function FAQPage() {
  const { isArabic } = useUiLanguage()
  const lang: Language = isArabic ? "ar" : "en"
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [openId, setOpenId] = useState<string | null>(null)

  const content = FAQ_CONTENT[lang]
  const totalQuestions = content.categories.reduce((sum, cat) => sum + cat.questions.length, 0)

  const filteredCategories = content.categories
    .map((cat) => ({
      ...cat,
      questions: cat.questions.filter((item) =>
        `${item.q} ${item.a}`.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((cat) => cat.questions.length > 0)
    .filter((cat) => (activeCategory && !searchQuery ? cat.name === activeCategory : true))

  return (
    <PublicShell active="/faq/">
      <section className={s.pageHero}>
        <div>
          <p className={s.eyebrow}>{isArabic ? "الأسئلة الشائعة" : "FAQ"}</p>
          <h1 className={s.pageTitle}>{isArabic ? "كيف يمكننا مساعدتك؟" : "How can we help?"}</h1>
          <p className={s.pageLede}>{content.subtitle}</p>
        </div>
        <div className={s.pageMeta}>
          <p className={s.pageMetaLabel}>{isArabic ? "التغطية" : "Coverage"}</p>
          <p className={s.pageMetaValue}>
            {totalQuestions} {isArabic ? "سؤالًا في أربعة أقسام" : "questions in four groups"}
          </p>
        </div>
      </section>

      <div className={s.faqTools}>
        <label className={s.faqSearch}>
          <Search size={15} aria-hidden="true" />
          <input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder={content.searchPlaceholder}
            aria-label={content.searchPlaceholder}
          />
        </label>
        <div className={s.faqChips}>
          <button
            type="button"
            className={s.faqChip}
            aria-pressed={!activeCategory}
            onClick={() => {
              setActiveCategory(null)
              setSearchQuery("")
            }}
          >
            {isArabic ? "الكل" : "All"}
          </button>
          {content.categories.map((category) => (
            <button
              key={category.name}
              type="button"
              className={s.faqChip}
              aria-pressed={activeCategory === category.name}
              onClick={() => {
                setActiveCategory(category.name)
                setSearchQuery("")
              }}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {filteredCategories.length === 0 ? (
        <p className={s.pageLede} style={{ marginTop: 28 }}>
          {isArabic ? "لا توجد نتائج مطابقة. جرّب كلمة أخرى." : "No matching answers. Try another word."}
        </p>
      ) : (
        filteredCategories.map((category) => (
          <section key={category.name} style={{ marginTop: 26 }}>
            <p className={s.faqGroupLabel}>{category.name}</p>
            <div className={s.faqList}>
              {category.questions.map((item, index) => {
                const id = `${category.name}-${index}`
                const open = openId === id
                return (
                  <div key={id} className={s.faqItem}>
                    <button
                      type="button"
                      className={s.faqQuestion}
                      aria-expanded={open}
                      onClick={() => setOpenId(open ? null : id)}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={16}
                        aria-hidden="true"
                        style={{
                          flex: "none",
                          transform: open ? "rotate(180deg)" : "none",
                          transition: "transform 0.2s ease",
                        }}
                      />
                    </button>
                    {open && <div className={s.faqAnswer}>{item.a}</div>}
                  </div>
                )
              })}
            </div>
          </section>
        ))
      )}

      <section className={s.ctaBand}>
        <div>
          <p className={s.eyebrow}>{isArabic ? "لم تجد إجابتك؟" : "Still stuck"}</p>
          <h2 className={s.ctaBandTitle}>
            {isArabic ? "احجز عرضًا وسنجيب على أسئلتك." : "Book a demo and we will answer them."}
          </h2>
        </div>
        <div className={s.actions} style={{ marginTop: 0 }}>
          <span className={s.primaryCta}>
            <MaterialButton
              variant="graphite"
              onClick={() => {
                window.location.href = "/signup/"
              }}
            >
              {isArabic ? "احجز عرضًا" : "Book a demo"}
            </MaterialButton>
          </span>
        </div>
      </section>
    </PublicShell>
  )
}
