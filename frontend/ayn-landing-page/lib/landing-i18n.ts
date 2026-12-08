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
  "Book Demo": "احجز عرضًا",
  "Book a Demo": "احجز عرضًا",
  "Create account": "أنشئ حسابًا",
  "Features": "المزايا",
  "How it works": "كيف يعمل",
  "Evidence Vault": "خزينة الأدلة",
  "Gap Analysis": "تحليل الفجوات",
  "Standards Hub": "مركز المعايير",
  "Security": "الأمان",

  // ── Hero ──
  "From evidence chaos to": "من فوضى الأدلة إلى",
  "audit-ready.": "جاهزية للتدقيق.",
  "Map evidence to ISO, NCAAA, and global frameworks — then run guided compliance actions from the same AI workflow.":
    "اربط الأدلة بمعايير ISO وNCAAA والأطر العالمية — ثم نفّذ إجراءات الامتثال الموجّهة من سير عمل واحد بالذكاء الاصطناعي.",

  // ── Evidence flow ──
  "Evidence flow": "مسار الأدلة",
  "Mapped from this document": "مُستخرج من هذا المستند",

  // ── Product showcase ──
  "Inside Ayn": "داخل عين",
  "The whole audit trail, on one screen.": "مسار التدقيق كامل في شاشة واحدة.",
  "Standards coverage": "تغطية المعايير",
  "Horus draft": "مسودة حورس",
  "3 gaps flagged against ISO 21001 criterion 6.3. Remediation steps ready.":
    "تم رصد 3 فجوات مقابل المعيار 6.3 من ISO 21001. خطوات المعالجة جاهزة.",
  "124 evidence items mapped this cycle, 2 awaiting review.":
    "124 دليلًا تم ربطها في هذه الدورة، و2 بانتظار المراجعة.",
  "2 items need a reviewer": "عنصران يحتاجان مراجعًا",
  "Curriculum mapping": "ربط المناهج",
  "Assessment rubric alignment": "توافق معايير التقييم",
  "Faculty evidence log": "سجل أدلة هيئة التدريس",
  "High": "مرتفع",
  "Critical": "حرج",
  "Low": "منخفض",
  "Search": "بحث",

  // ── Horus band ──
  "Horus Engine": "محرك حورس",
  "One intelligence across every layer.": "ذكاء واحد يخدم كل طبقة.",
  "Evidence, standards, gaps, and insights — Horus connects them all in one live system.":
    "الأدلة والمعايير والفجوات والرؤى — يربطها حورس جميعًا في نظام حيّ واحد.",
  "Evidence": "الأدلة",
  "Standards": "المعايير",
  "Insights": "الرؤى",
  "Auto-tagged and mapped to standards": "تُوسم وتُربط بالمعايير تلقائيًا",
  "ISO 21001, NCAAA, ABET, and more": "ISO 21001 وNCAAA وABET وغيرها",
  "Flags what's missing before audits": "يرصد الناقص قبل التدقيق",
  "Prioritized reports and remediation": "تقارير ومعالجات مرتبة بالأولوية",
  "Horus AI": "حورس",
  "Central intelligence monitoring every layer": "ذكاء مركزي يراقب كل طبقة",
  "Ask Horus": "اسأل حورس",
  "Quality team": "فريق الجودة",
  "What's missing for ISO 21001 criterion 6.3 before our review?":
    "ما الناقص للمعيار 6.3 من ISO 21001 قبل مراجعتنا؟",
  "3 gaps flagged. Priority: curriculum mapping document": "رُصدت 3 فجوات. الأولوية: مستند ربط المناهج",
  ", assessment rubric alignment": "، وتوافق معايير التقييم",
  ". Draft remediation steps are ready.": ". وخطوات المعالجة جاهزة.",
  "Everything flows through Horus": "كل شيء يمر عبر حورس",

  // ── Capabilities ──
  "Platform Capabilities": "قدرات المنصة",
  "Intelligence packed in every workflow.": "ذكاء في كل سير عمل.",
  "Whether it's auto-tagging evidence or detecting compliance gaps, Ayn brings everything into one unified, liquid interface.":
    "سواء كان توسيم الأدلة تلقائيًا أو رصد فجوات الامتثال، تجمع عين كل شيء في واجهة واحدة.",
  "Maps each uploaded document to the compliance criterion it belongs to and tags it. A thousand files arrive organised, not as one folder.":
    "يربط كل مستند مرفوع بالمعيار الذي ينتمي إليه ويوسمه. ألف ملف تصل منظّمة، لا مجرد مجلد.",
  "Gaps surface as the evidence lands, ranked by what an auditor would raise first.":
    "تظهر الفجوات مع وصول الأدلة، مرتبة بحسب ما سيرفعه المدقق أولاً.",
  "Workflow Engine": "محرك سير العمل",
  "Turn recommendations into approved actions. Fully traceable audit logs.":
    "حوّل التوصيات إلى إجراءات معتمدة، مع سجلات تدقيق كاملة التتبع.",
  "Readiness Analytics": "تحليلات الجاهزية",
  "Track evidence coverage and action velocity from a unified, elegant panel.":
    "تابع تغطية الأدلة وسرعة الإجراءات من لوحة واحدة.",
  "Zero-Trust Security": "أمان بنموذج الثقة الصفرية",
  "Every piece of evidence is isolated. Data is heavily encrypted at rest and in transit.":
    "كل دليل معزول، والبيانات مشفّرة بقوة أثناء التخزين والنقل.",
  "From evidence to audit-ready in four steps.": "من الأدلة إلى جاهزية التدقيق في أربع خطوات.",
  "Whether it's a single policy or a full institutional review cycle — the same workflow applies.": "سواء كان سياسة واحدة أو دورة مراجعة مؤسسية كاملة — سير العمل نفسه.",
  "Upload evidence": "ارفع الأدلة",
  "Drag in policies, course files, and records. Ayn organises each document and tags it against the compliance criterion it belongs to.": "اسحب السياسات وملفات المقررات والسجلات. تنظّم عين كل مستند وتوسمه بالمعيار الذي ينتمي إليه.",
  "Horus maps gaps": "يرصد حورس الفجوات",
  "Horus reads across your evidence, maps gaps to ISO, NCAAA, and global frameworks, and surfaces prioritised insights.": "يقرأ حورس أدلتك، ويربط الفجوات بمعايير ISO وNCAAA والأطر العالمية، ويطرح رؤى مرتبة بالأولوية.",
  "Execute actions": "نفّذ الإجراءات",
  "Turn recommendations into traceable workflow steps. Assign, review, and close compliance actions from one unified view.": "حوّل التوصيات إلى خطوات قابلة للتتبع. عيّن وراجع وأغلق إجراءات الامتثال من واجهة واحدة.",
  "Stay audit-ready": "ابقَ جاهزًا للتدقيق",
  "Live readiness dashboards and exportable reports keep your team aligned long before formal accreditation visits.": "لوحات الجاهزية الحيّة والتقارير القابلة للتصدير تُبقي فريقك متوافقًا قبل الزيارات الرسمية بوقت طويل.",
  "Comparison": "المقارنة",
  "Traditional Compliance vs Ayn": "الامتثال التقليدي مقابل عين",
  "See how Ayn and Horus change the work of quality assurance in educational institutions.": "شاهد كيف تغيّر عين وحورس عمل ضمان الجودة في المؤسسات التعليمية.",
  "Compliance Feature": "الميزة",
  "Traditional Methods": "الطرق التقليدية",
  "Ayn Platform": "منصة عين",
  "Standards Mapping": "مطابقة المعايير",
  "Aligning course specifications against NAQAAE & ISO criteria.": "مطابقة مواصفات المقررات لمعايير NAQAAE وISO.",
  "Manual copy-paste into spreadsheets. Takes weeks of back-and-forth communication.": "نسخ ولصق يدوي في جداول، ويستغرق أسابيع من المراسلات.",
  "Mapped, not retyped. Horus maps courses and specs to the standards, and the alignment arrives ready to review.": "مطابقة لا إعادة كتابة. يربط حورس المقررات والمواصفات بالمعايير، وتصلك المطابقة جاهزة للمراجعة.",
  "Evidence Auditing": "تدقيق الأدلة",
  "Reviewing course files and documents for compliance.": "مراجعة ملفات المقررات والمستندات للتحقق من الامتثال.",
  "Manually searching through folders and PDFs. Gaps are easily missed.": "بحث يدوي في المجلدات وملفات PDF، وتُفقد الفجوات بسهولة.",
  "Every upload read. Horus reads each file against the criteria and flags what is missing before the auditor does.": "كل ملف يُقرأ. يفحص حورس كل ملف مقابل المعايير ويرصد الناقص قبل أن يرصده المدقق.",
  "Gap Resolution": "معالجة الفجوات",
  "Providing recommendations to resolve failed criteria.": "تقديم توصيات لمعالجة المعايير غير المستوفاة.",
  "Drafting corrective actions manually, followed by endless email cycles.": "صياغة إجراءات تصحيحية يدويًا تتبعها دورات بريد لا تنتهي.",
  "A draft, ready for review. Horus prepares the remediation plan, and your quality lead approves it.": "مسودة جاهزة للمراجعة. يعدّ حورس خطة المعالجة، ويعتمدها مسؤول الجودة لديك.",
  "Accreditation Readiness": "جاهزية الاعتماد",
  "Preparing the institution for official quality audits.": "تهيئة المؤسسة لتدقيقات الجودة الرسمية.",
  "Stressful preparation cycles before audit visits. Outdated reports.": "دورات تحضير مرهقة قبل الزيارات، وتقارير قديمة.",
  "Readiness you can see. One dashboard shows coverage across every framework as evidence lands.": "جاهزية تراها. لوحة واحدة تعرض التغطية في كل إطار مع وصول الأدلة.",
  "Quality Indicators": "مؤشرات الجودة",
  "Calculating compliance metrics and performance indexes.": "حساب مقاييس الامتثال ومؤشرات الأداء.",
  "Manually collecting survey data and generating static Excel charts.": "جمع بيانات الاستبيانات يدويًا وإنشاء رسوم Excel ثابتة.",
  "Charts that move with the evidence. Feedback is tied to the performance indicator it belongs to.": "رسوم تتحرك مع الأدلة. ترتبط التغذية الراجعة بمؤشر الأداء الذي تنتمي إليه.",
  "From evidence to audit-ready": "من الأدلة إلى جاهزية التدقيق",
  "in four steps.": "في أربع خطوات.",
  "Questions": "الأسئلة",
  "Everything you need": "كل ما تحتاج",
  "to know.": "معرفته.",
  "Search our guides or browse common questions about Ayn compliance system.": "ابحث في أدلتنا أو تصفّح الأسئلة الشائعة عن نظام عين للامتثال.",
  "Search FAQs (e.g., 'security', 'ISO', 'NCAAA')...": "ابحث في الأسئلة (مثل: الأمان، ISO، NCAAA)...",
  "How does Ayn reduce accreditation effort?": "كيف تقلّل عين جهد الاعتماد؟",
  "Ayn centralizes the full cycle in one flow: Evidence Vault tags documents, Horus maps them to ISO 21001 and NCAAA criteria, and Gap Analysis ranks what is missing. Your team moves from collecting files to reviewing actions.": "تجمع عين الدورة كاملة في مسار واحد: توسم خزينة الأدلة المستندات، ويربطها حورس بمعايير ISO 21001 وNCAAA، ويرتب تحليل الفجوات الناقص. ينتقل فريقك من جمع الملفات إلى مراجعة الإجراءات.",
  "Can we trust the AI output for external audits?": "هل يمكن الوثوق بمخرجات الذكاء الاصطناعي في التدقيق الخارجي؟",
  "That is what the audit trail is for. Ayn keeps evidence, standard mapping, detected gaps, and follow-up actions in one traceable workflow. Quality leaders review the rationale and close actions with a clear record, so nothing rests on the model's word alone.": "لهذا وُجد سجل التدقيق. تحفظ عين الأدلة وربط المعايير والفجوات المرصودة وإجراءات المتابعة في مسار واحد قابل للتتبع. يراجع قادة الجودة المبررات ويغلقون الإجراءات بسجل واضح، فلا شيء يقوم على كلام النموذج وحده.",
  "Does it support cross-campus collaboration?": "هل تدعم التعاون بين الكليات؟",
  "Yes, Ayn is built for enterprise scale. Faculty and departments contribute evidence directly, while Quality Managers monitor a unified readiness dashboard. This aligns stakeholders and tracks execution velocity long before formal visits.": "نعم، بُنيت عين للتوسع المؤسسي. يضيف أعضاء هيئة التدريس والأقسام الأدلة مباشرة، بينما يتابع مديرو الجودة لوحة جاهزية موحّدة، ما يوحّد أصحاب المصلحة ويتابع سرعة التنفيذ قبل الزيارات الرسمية بوقت طويل.",
  "What security standards do you comply with?": "ما معايير الأمان التي تلتزمون بها؟",
  "Security is a first-class citizen. Ayn implements localized hosting options, end-to-end data encryption (AES-256 in transit and at rest), role-based access control, and complete compliance with local data protection regulations for educational institutions.": "الأمان أولوية أساسية. توفّر عين خيارات استضافة محلية، وتشفيرًا كاملًا للبيانات (AES-256 أثناء النقل والتخزين)، وصلاحيات حسب الدور، والتزامًا كاملًا بأنظمة حماية البيانات المحلية للمؤسسات التعليمية.",
  "Can we customize compliance frameworks or use local rubrics?": "هل يمكن تخصيص أطر الامتثال أو استخدام معايير محلية؟",
  "Yes. While we provide built-in mappings for popular standards like ISO 21001, NCAAA, and ABET, you can define custom templates and criteria checklists directly to map your specific internal frameworks.": "نعم. نوفّر ربطًا جاهزًا لمعايير شائعة مثل ISO 21001 وNCAAA وABET، ويمكنك تعريف قوالب وقوائم معايير خاصة تربط أطرك الداخلية مباشرة.",
  "How long does onboarding typically take for a university?": "كم تستغرق التهيئة عادةً للجامعة؟",
  "We provide guided onboarding. Setting up the platform takes less than a day. Typically, university teams are fully trained and importing active evidence workloads within 1 to 2 weeks, supported by our integration engineers.": "نوفّر تهيئة موجّهة، وإعداد المنصة يستغرق أقل من يوم. عادةً يكتمل تدريب فرق الجامعة واستيراد الأدلة الفعلية في أسبوع إلى أسبوعين، بدعم من مهندسي التكامل لدينا.",
  "Company": "الشركة",
  "Compare": "المقارنة",
  "Get Started": "ابدأ الآن",
  "Contact": "اتصل بنا",
  "Sign up": "إنشاء حساب",
  "Stay in the loop": "ابقَ على اطلاع",
  "Product updates and pilot announcements.": "تحديثات المنتج وإعلانات البرنامج التجريبي.",
  "Subscribe": "اشترك",
  "All rights reserved.": "جميع الحقوق محفوظة.",
  "About Ayn": "عن عين",
  "Compliance shouldn't feel like a solo accreditation project.": "لا ينبغي أن يتحول الامتثال إلى مشروع اعتماد فردي.",
  "Built by educators, for educators": "بناه معلمون، من أجل معلمين",
  "We spent years inside quality departments before writing a line of code. Every feature starts with a real accreditation problem.": "أمضينا سنوات داخل أقسام الجودة قبل كتابة أي سطر برمجي. كل ميزة تبدأ بمشكلة اعتماد حقيقية.",
  "Standards are our language": "المعايير هي لغتنا",
  "ISO 21001, NCAAA, ABET, QS, MOE — we map to the frameworks that matter in your region. No abstractions, no generic compliance.": "ISO 21001 وNCAAA وABET وQS وMOE — نربط أدلتك بالأطر التي تهم في منطقتك. بلا تجريد، بلا امتثال عام.",
  "Privacy isn't a feature, it's a foundation": "الخصوصية ليست ميزة، بل أساس",
  "Your evidence stays yours. Role-based access, per-workspace isolation, and AES-256 encryption at rest are built in from day one.": "تبقى أدلتك ملكك. صلاحيات حسب الدور، وعزل لكل مساحة عمل، وتشفير AES-256 أثناء التخزين، مدمجة من اليوم الأول.",
  "Frameworks mapped": "أطر مغطاة",
  "Core workflow steps": "خطوات سير العمل الأساسية",
  "Traceable audit trail": "سجل تدقيق قابل للتتبع",
  "AES-256 encryption": "تشفير AES-256",
  "Role-based access": "صلاحيات حسب الدور",
  "Full audit trail": "سجل تدقيق كامل",
  "Workspace isolation": "عزل مساحات العمل",
  "Book a demo for your institution": "احجز عرضًا لمؤسستك",
  "Built for quality teams preparing accreditation and compliance workflows": "مصمّم لفرق الجودة التي تحضّر الاعتماد وسير عمل الامتثال",
  "Clear costs without hidden fees or surprise limits": "تكاليف واضحة بلا رسوم خفية أو حدود مفاجئة",
  "Early Access": "وصول مبكر",
  "Guided onboarding for campuses and multi-campus groups": "تهيئة موجّهة للحرم الجامعي والمجموعات متعددة الحرم",
  "Plans shaped around education institutions and growing teams": "خطط مصممة حول المؤسسات التعليمية والفرق النامية",
  "Scoped to evidence volume, audit cycles, and team size": "محدّدة حسب حجم الأدلة ودورات التدقيق وحجم الفريق",
  "See Horus in your workflow": "شاهد حورس داخل سير عملك",
  "Tell us how your quality team works today — we'll walk you through Ayn and align early access to your accreditation timeline.": "أخبرنا كيف يعمل فريق الجودة لديك اليوم — سنستعرض عين معك ونوفّق الوصول المبكر مع جدول الاعتماد لديك.",
  "View Pricing Plans": "عرض خطط الأسعار",
  "We respond within 24 hours": "نرد خلال 24 ساعة",
  "We work with quality offices to match onboarding to real evidence volumes, review cycles, and accreditation timelines.": "نعمل مع مكاتب الجودة لتوفيق التهيئة مع أحجام الأدلة الحقيقية ودورات المراجعة وجداول الاعتماد.",
  "What we cover in the demo": "ما نغطيه في العرض",
  "No manual tagging. No spreadsheets to reconcile. Set your frameworks and Horus does the reading.": "بلا توسيم يدوي. بلا جداول تحتاج تسوية. اضبط أطرك ويقوم حورس بالقراءة.",
  "Ready to operate": "جاهز للعمل",
  "Book a demo for your team": "احجز عرضًا لفريقك",
  "Security & trust": "الأمان والثقة",
  "Read the full framework guides": "اقرأ أدلة الأطر الكاملة",
  "Deploy your compliance": "أطلق بنية الامتثال",
  "infrastructure today.": "لديك اليوم.",
  "Prefer self-serve?": "تفضّل الخدمة الذاتية؟",
  "MOE Frameworks": "أطر وزارة التعليم",
  "Custom Frameworks": "أطر مخصصة",
  "Prefer a walkthrough? Book a demo": "تفضّل جولة إرشادية؟ احجز عرضًا",
  "Privacy Policy": "سياسة الخصوصية",
  "Terms of Service": "شروط الخدمة",
  "Ayn was built inside real quality departments — not in a boardroom. We know the spreadsheets, the late nights, and the accreditation pressure first-hand.": "بُني عين داخل أقسام جودة حقيقية، لا في قاعة اجتماعات. نعرف جداول البيانات والسهرات وضغط الاعتماد عن قرب.",
  "AI-powered quality assurance and compliance platform for educational institutions. Map evidence to standards, close gaps, and stay audit-ready.": "منصة ضمان الجودة والامتثال العاملة بالذكاء الاصطناعي للمؤسسات التعليمية. اربط الأدلة بالمعايير، وأغلق الفجوات، وابقَ جاهزًا للتدقيق.",
  "Ayn was built inside real quality departments — not in a boardroom. We know the spreadsheet fatigue, the late-night gap analysis, the duplicated effort across colleges. So we built the tool we wished existed.": "بُني عين داخل أقسام جودة حقيقية، لا في قاعة اجتماعات. نعرف إجهاد جداول البيانات، وتحليل الفجوات في وقت متأخر، والجهد المكرر بين الكليات. فبنينا الأداة التي كنا نتمناها.",
  "AI-powered quality assurance and compliance platform for educational institutions. Map evidence, identify gaps, and execute actions with minimal effort.": "منصة ضمان الجودة والامتثال العاملة بالذكاء الاصطناعي للمؤسسات التعليمية. اربط الأدلة، وحدّد الفجوات، ونفّذ الإجراءات بأقل جهد.",
  "Prefer a walkthrough? Book a demo →": "تفضّل جولة إرشادية؟ احجز عرضًا ←",
  "Skip to main content": "تخطَّ إلى المحتوى الرئيسي",
  "Illustrative example with sample data": "مثال توضيحي ببيانات تجريبية",
}

/**
 * Flip to true only when every string on the landing has an Arabic entry.
 * Until then the landing stays English for everyone, including anyone whose
 * stored preference is Arabic, so nobody meets a half-translated page.
 */
export const LANDING_AR_READY = true

export function useT() {
  const { isArabic } = useUiLanguage()
  return (en: string): string => (isArabic && LANDING_AR_READY ? AR[en] ?? en : en)
}

/** English strings used on the landing that have no Arabic yet. */
export function missingArabic(strings: string[]): string[] {
  return strings.filter((s) => !(s in AR))
}
