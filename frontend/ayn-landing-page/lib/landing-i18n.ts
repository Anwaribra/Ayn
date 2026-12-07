"use client"

import { useUiLanguage } from "@/lib/ui-language-context"

/**
 * Landing copy, keyed by the English string itself.
 *
 * Using the English text as the key keeps the components readable and makes
 * coverage obvious: anything missing from AR falls back to English, and
 * `missingArabic()` lists what still needs translating. The language switch
 * only goes live on a surface once that list is empty for that surface.
 */
export const AR: Record<string, string> = {
  // ── Navbar ──
  "Home": "الرئيسية",
  "Horus": "حورس",
  "Product": "المنتج",
  "Pricing": "الأسعار",
  "About": "من نحن",
  "FAQ": "الأسئلة",
  "Log in": "تسجيل الدخول",
  "Book Demo": "احجز عرضاً",
  "Book a Demo": "احجز عرضاً",
  "Create account": "أنشئ حساباً",
  "Features": "المزايا",
  "How it works": "كيف يعمل",
  "Evidence Vault": "خزنة الأدلة",
  "Gap Analysis": "تحليل الفجوات",
  "Standards Hub": "مركز المعايير",
  "Security": "الأمان",

  // ── Hero ──
  "From evidence chaos to": "من فوضى الأدلة إلى",
  "audit-ready.": "جاهزية للتدقيق.",
  "Map evidence to ISO, NCAAA, and global frameworks — then run guided compliance actions from the same AI workflow.":
    "اربط الأدلة بمعايير ISO وNCAAA والأطر العالمية — ثم نفّذ إجراءات الامتثال الموجّهة من سير عمل واحد بالذكاء الاصطناعي.",

  // ── Product showcase ──
  "Inside Ayn": "داخل عين",
  "The whole audit trail, on one screen.": "مسار التدقيق كامل في شاشة واحدة.",
  "Standards coverage": "تغطية المعايير",
  "Horus draft": "مسودة حورس",
  "3 gaps flagged against ISO 21001 criterion 6.3. Remediation steps ready.":
    "تم رصد ٣ فجوات مقابل المعيار ٦٫٣ من ISO 21001. خطوات المعالجة جاهزة.",
  "124 evidence items mapped this cycle, 2 awaiting review.":
    "١٢٤ دليلاً تم ربطها في هذه الدورة، و٢ بانتظار المراجعة.",
  "2 items need a reviewer": "عنصران يحتاجان مراجعاً",
  "Curriculum mapping": "ربط المناهج",
  "Assessment rubric alignment": "توافق معايير التقييم",
  "Faculty evidence log": "سجل أدلة هيئة التدريس",
  "High": "مرتفع",
  "Critical": "حرج",
  "Low": "منخفض",
  "Search": "بحث",

  // ── Horus band ──
  "Horus Engine": "محرك حورس",
  "One intelligence across every layer.": "ذكاء واحد في كل طبقة.",
  "Evidence, standards, gaps, and insights — Horus connects them all in one live system.":
    "الأدلة والمعايير والفجوات والرؤى — يربطها حورس جميعاً في نظام حيّ واحد.",
  "Evidence": "الأدلة",
  "Standards": "المعايير",
  "Insights": "الرؤى",
  "Auto-tagged and mapped to standards": "تُوسم وتُربط بالمعايير تلقائياً",
  "ISO 21001, NCAAA, ABET, and more": "ISO 21001 وNCAAA وABET وغيرها",
  "Flags what's missing before audits": "يرصد الناقص قبل التدقيق",
  "Prioritized reports and remediation": "تقارير ومعالجات مرتبة بالأولوية",
  "Horus AI": "حورس",
  "Central intelligence monitoring every layer": "ذكاء مركزي يراقب كل طبقة",
  "Ask Horus": "اسأل حورس",
  "Quality team": "فريق الجودة",
  "What's missing for ISO 21001 criterion 6.3 before our review?":
    "ما الناقص للمعيار ٦٫٣ من ISO 21001 قبل مراجعتنا؟",
  "3 gaps flagged. Priority: curriculum mapping document": "رُصدت ٣ فجوات. الأولوية: مستند ربط المناهج",
  ", assessment rubric alignment": "، وتوافق معايير التقييم",
  ". Draft remediation steps are ready.": ". وخطوات المعالجة جاهزة.",
  "Everything flows through Horus": "كل شيء يمر عبر حورس",

  // ── Capabilities ──
  "Platform Capabilities": "قدرات المنصة",
  "Intelligence packed in every workflow.": "ذكاء في كل سير عمل.",
  "Whether it's auto-tagging evidence or detecting compliance gaps, Ayn brings everything into one unified, liquid interface.":
    "سواء كان توسيم الأدلة تلقائياً أو رصد فجوات الامتثال، تجمع عين كل شيء في واجهة واحدة.",
  "Auto-maps uploaded documents to the right compliance criterion using AI. Seamlessly handling thousands of files without manual tagging.":
    "تربط المستندات المرفوعة بالمعيار المناسب تلقائياً بالذكاء الاصطناعي، وتتعامل مع آلاف الملفات دون توسيم يدوي.",
  "Detect compliance gaps and risk priorities in real-time, receiving instant actionable insights.":
    "رصد فجوات الامتثال وأولويات المخاطر لحظياً، مع رؤى قابلة للتنفيذ فوراً.",
  "Workflow Engine": "محرك سير العمل",
  "Turn recommendations into approved actions. Fully traceable audit logs.":
    "حوّل التوصيات إلى إجراءات معتمدة، مع سجلات تدقيق كاملة التتبع.",
  "Readiness Analytics": "تحليلات الجاهزية",
  "Track evidence coverage and action velocity from a unified, elegant panel.":
    "تابع تغطية الأدلة وسرعة الإجراءات من لوحة واحدة.",
  "Zero-Trust Security": "أمان بثقة صفرية",
  "Every piece of evidence is isolated. Data is heavily encrypted at rest and in transit.":
    "كل دليل معزول، والبيانات مشفّرة بقوة أثناء التخزين والنقل.",
  "From evidence to audit-ready in four steps.": "من الأدلة إلى جاهزية التدقيق في أربع خطوات.",
  "Whether it's a single policy or a full institutional review cycle — the same workflow applies.": "سواء كان سياسة واحدة أو دورة مراجعة مؤسسية كاملة — سير العمل نفسه.",
  "Upload evidence": "ارفع الأدلة",
  "Drag in policies, course files, and records. Ayn auto-organises and tags every document to the right compliance criterion.": "اسحب السياسات وملفات المقررات والسجلات. تنظّم عين كل مستند وتوسمه بالمعيار المناسب تلقائياً.",
  "Horus maps gaps": "يرصد حورس الفجوات",
  "Horus reads across your evidence, maps gaps to ISO, NCAAA, and global frameworks, and surfaces prioritised insights.": "يقرأ حورس أدلتك، ويربط الفجوات بمعايير ISO وNCAAA والأطر العالمية، ويطرح رؤى مرتبة بالأولوية.",
  "Execute actions": "نفّذ الإجراءات",
  "Turn recommendations into traceable workflow steps. Assign, review, and close compliance actions from one unified view.": "حوّل التوصيات إلى خطوات قابلة للتتبع. عيّن وراجع وأغلق إجراءات الامتثال من واجهة واحدة.",
  "Stay audit-ready": "ابقَ جاهزاً للتدقيق",
  "Live readiness dashboards and exportable reports keep your team aligned long before formal accreditation visits.": "لوحات الجاهزية الحيّة والتقارير القابلة للتصدير تُبقي فريقك متوافقاً قبل الزيارات الرسمية بوقت طويل.",
  "Comparison": "المقارنة",
  "Traditional Compliance vs Ayn": "الامتثال التقليدي مقابل عين",
  "See how automation and Horus AI redefine quality assurance in educational institutions.": "شاهد كيف يعيد التحليل الآلي وذكاء حورس تعريف ضمان الجودة في المؤسسات التعليمية.",
  "Compliance Feature": "الميزة",
  "Traditional Methods": "الطرق التقليدية",
  "Ayn Platform": "منصة عين",
  "Standards Mapping": "مطابقة المعايير",
  "Aligning course specifications against NAQAAE & ISO criteria.": "محاذاة مواصفات المقررات مع معايير NAQAAE وISO.",
  "Manual copy-paste into spreadsheets. Takes weeks of back-and-forth communication.": "نسخ ولصق يدوي في جداول، ويستغرق أسابيع من المراسلات.",
  "Instant alignment. Horus AI maps courses and specs to standards in one click.": "محاذاة فورية. يربط حورس المقررات والمواصفات بالمعايير بنقرة واحدة.",
  "Evidence Auditing": "تدقيق الأدلة",
  "Reviewing course files and documents for compliance.": "مراجعة ملفات المقررات والمستندات للتحقق من الامتثال.",
  "Manually searching through folders and PDFs. Gaps are easily missed.": "بحث يدوي في المجلدات وملفات PDF، وتُفقد الفجوات بسهولة.",
  "Automated audit. AI scans uploads, verifies files, and flags gaps instantly.": "تدقيق آلي. يفحص الذكاء الاصطناعي الملفات ويتحقق منها ويرصد الفجوات فوراً.",
  "Gap Resolution": "معالجة الفجوات",
  "Providing recommendations to resolve failed criteria.": "تقديم توصيات لمعالجة المعايير غير المستوفاة.",
  "Drafting corrective actions manually, followed by endless email cycles.": "صياغة إجراءات تصحيحية يدوياً تتبعها دورات بريد لا تنتهي.",
  "Actionable recommendations. Horus AI drafts improvement plans automatically.": "توصيات قابلة للتنفيذ. يصوغ حورس خطط التحسين تلقائياً.",
  "Accreditation Readiness": "جاهزية الاعتماد",
  "Preparing the institution for official quality audits.": "تهيئة المؤسسة لتدقيقات الجودة الرسمية.",
  "Stressful preparation cycles before audit visits. Outdated reports.": "دورات تحضير مرهقة قبل الزيارات، وتقارير قديمة.",
  "Continuous compliance. Live dashboards show real-time audit readiness status.": "امتثال مستمر. لوحات حيّة تعرض جاهزية التدقيق لحظياً.",
  "Quality Indicators": "مؤشرات الجودة",
  "Calculating compliance metrics and performance indexes.": "حساب مقاييس الامتثال ومؤشرات الأداء.",
  "Manually collecting survey data and generating static Excel charts.": "جمع بيانات الاستبيانات يدوياً وإنشاء رسوم Excel ثابتة.",
  "Integrated charts. Real-time feedback automatically mapped to performance indicators.": "رسوم مدمجة. تغذية راجعة لحظية تُربط بمؤشرات الأداء تلقائياً.",
  "From evidence to audit-ready": "من الأدلة إلى جاهزية التدقيق",
  "in four steps.": "في أربع خطوات.",
}

/**
 * Flip to true only when every string on the landing has an Arabic entry.
 * Until then the landing stays English for everyone, including anyone whose
 * stored preference is Arabic, so nobody meets a half-translated page.
 */
export const LANDING_AR_READY = false

export function useT() {
  const { isArabic } = useUiLanguage()
  return (en: string): string => (isArabic && LANDING_AR_READY ? AR[en] ?? en : en)
}

/** English strings used on the landing that have no Arabic yet. */
export function missingArabic(strings: string[]): string[] {
  return strings.filter((s) => !(s in AR))
}
