const LABELS: Record<string, string> = {
  Trigger: "المُشغِّل",
  Analyze: "تحليل",
  Tag: "وسم",
  Notify: "إشعار",
  Review: "مراجعة",
  Link: "ربط",
  Log: "تسجيل",
  Scan: "فحص",
  Report: "تقرير",
  Store: "تخزين",
  Schedule: "جدولة",
  Collect: "جمع",
  Summarize: "تلخيص",
  Send: "إرسال",
  Detect: "كشف",
  Route: "توجيه",
  Track: "متابعة",
}

const DETAILS: Record<string, string> = {
  "Evidence uploaded": "تم رفع دليل",
  "Horus scans content": "يفحص حورس المحتوى",
  "Apply standard labels": "تطبيق وسوم المعايير",
  "Alert document owner": "تنبيه مالك المستند",
  "Evidence record changed": "تغيّر سجل الدليل",
  "Flag for human review": "وسم للمراجعة البشرية",
  "Re-link to criteria": "إعادة الربط بالمعايير",
  "Update coverage score": "تحديث درجة التغطية",
  "Analysis requested": "طُلب تحليل",
  "Run gap analysis": "تشغيل تحليل الفجوات",
  "Generate summary": "إنشاء ملخص",
  "Save results": "حفظ النتائج",
  "New evidence uploaded": "تم رفع دليل جديد",
  "Horus scans content against standards": "يفحص حورس المحتوى مقابل المعايير",
  "Apply matching standard labels": "تطبيق وسوم المعايير المطابقة",
  "Every Monday at 09:00": "كل اثنين الساعة 09:00",
  "Aggregate scores and gaps": "تجميع الدرجات والفجوات",
  "Generate digest report": "إنشاء تقرير ملخص",
  "Deliver to stakeholders": "إرسال إلى أصحاب المصلحة",
  "Gap analysis completed": "اكتمل تحليل الفجوات",
  "Identify new or worsened gaps": "تحديد الفجوات الجديدة أو المتفاقمة",
  "Assign gaps to owners": "إسناد الفجوات إلى المسؤولين",
  "Monitor remediation progress": "متابعة تقدم المعالجة",
}

const TRIGGERS: Record<string, string> = {
  "On Upload": "عند الرفع",
  "On Evidence Update": "عند تحديث الدليل",
  "On Analysis Request": "عند طلب التحليل",
  "Manual run": "تشغيل يدوي",
}

export function arStep<T extends { label: string; detail: string }>(step: T, isArabic: boolean): T {
  if (!isArabic) return step
  return { ...step, label: LABELS[step.label] ?? step.label, detail: DETAILS[step.detail] ?? step.detail }
}

export function arTrigger(trigger: string, isArabic: boolean): string {
  return isArabic ? TRIGGERS[trigger] ?? trigger : trigger
}

export const TEMPLATE_COPY: Record<string, { title: string; description: string }> = {
  "auto-tag": {
    title: "وسم الأدلة تلقائياً",
    description: "يضع وسوماً على الأدلة الجديدة تلقائياً بحسب تغطية المعايير.",
  },
  "weekly-summary": {
    title: "ملخص الامتثال الأسبوعي",
    description: "ينشئ ملخصاً أسبوعياً بفروق الدرجات والتنبيهات.",
  },
  "gap-watch": {
    title: "رصد الفجوات",
    description: "يرصد الفجوات المكتشفة حديثاً ويوجهها إلى المسؤولين.",
  },
}

export function arTemplate<T extends { id: string; title: string; description: string; steps: { label: string; detail: string }[] }>(
  template: T,
  isArabic: boolean,
): T {
  if (!isArabic) return template
  const copy = TEMPLATE_COPY[template.id]
  return {
    ...template,
    title: copy?.title ?? template.title,
    description: copy?.description ?? template.description,
    steps: template.steps.map((step) => arStep(step, true)),
  }
}

const CATEGORIES: Record<string, string> = {
  all: "الكل",
  Evidence: "الأدلة",
  Reporting: "التقارير",
  Gaps: "الفجوات",
}

export function arCategory(category: string, isArabic: boolean): string {
  return isArabic ? CATEGORIES[category] ?? category : category
}
