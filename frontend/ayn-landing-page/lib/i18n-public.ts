// Copy for the public marketing pages (nav, footer, pricing).
// FAQ, privacy, security and terms keep their own per-page dictionaries.

export type Plan = {
  name: string
  badge: string
  desc: string
  price: string
  billing: string
  cta: string
  popular: boolean
  features: string[]
}

export type CompareRow = { name: string; pilot: string | boolean; faculty: string | boolean; enterprise: string | boolean }
export type CompareGroup = { category: string; items: CompareRow[] }

export const PUBLIC_COPY = {
  en: {
    nav: {
      home: "Home",
      product: "Product",
      pricing: "Pricing",
      faq: "FAQ",
      security: "Security",
    },
    login: "Log in",
    demo: "Book a demo",
    menu: "Menu",
    close: "Close menu",
    footer: {
      blurb: "AI-powered quality assurance and compliance platform for educational institutions.",
      product: "Product",
      standards: "Standards",
      company: "Company",
      horus: "Horus",
      features: "Features",
      how: "How it works",
      pricing: "Pricing",
      privacy: "Privacy",
      terms: "Terms",
      security: "Security",
      login: "Log in",
      rights: "© 2026 Ayn Platform. All rights reserved.",
      builtBy: "Built by Thinker",
    },
    pricing: {
      eyebrow: "Pricing",
      title: "Simple, transparent pricing.",
      lede: "Pick the plan that matches how much evidence you track. No hidden fees, no surprise limits, and a real person on the other end.",
      mostPopular: "Most chosen",
      compareEyebrow: "Compare",
      compareTitle: "What each plan covers.",
      compareLede: "The detail behind the three cards above.",
      included: "What is included",
      features: "Features",
      plans: ["Pilot", "Faculty", "Enterprise"] as string[],
      ctaEyebrow: "Start",
      ctaTitle: "Bring your next review forward.",
      ctaDemo: "Book a demo",
      ctaSignup: "Create account",
      plansData: [
        {
          name: "Pilot",
          badge: "By request",
          desc: "For individuals or small evaluation teams.",
          price: "By request",
          billing: "Scope agreed before we start",
          cta: "Request access",
          popular: false,
          features: [
            "Basic evidence mapping",
            "Horus questions within the agreed scope",
            "A first accreditation workflow",
            "Support during the pilot",
          ],
        },
        {
          name: "Faculty",
          badge: "Most chosen",
          desc: "For departments or a single campus.",
          price: "Volume based",
          billing: "Priced on the size of your institution",
          cta: "Get a quote",
          popular: true,
          features: [
            "Advanced evidence mapping",
            "Horus questions included",
            "Multiple workflows",
            "Custom frameworks",
            "Email support",
          ],
        },
        {
          name: "Enterprise",
          badge: "Custom",
          desc: "For multi-campus universities and large institutions.",
          price: "Custom",
          billing: "Built for scale",
          cta: "Contact sales",
          popular: false,
          features: [
            "Dedicated infrastructure on request",
            "Custom model tuning on request",
            "Workflows scaled to your institution",
            "SSO and advanced RBAC on request",
            "Named support on request",
          ],
        },
      ] as Plan[],
      groups: [
        {
          category: "Core features",
          items: [
            { name: "Evidence mapping", pilot: "Basic", faculty: "Advanced", enterprise: "Advanced" },
            { name: "Workflows", pilot: "Single", faculty: "Multiple", enterprise: "Multiple" },
            { name: "Custom frameworks", pilot: false, faculty: true, enterprise: true },
            { name: "File storage", pilot: "Included", faculty: "Expanded", enterprise: "Expanded" },
          ],
        },
        {
          category: "Horus AI",
          items: [
            { name: "AI questions", pilot: "Within scope", faculty: "Included", enterprise: "Included" },
            { name: "Document analysis", pilot: true, faculty: true, enterprise: true },
            { name: "Mock audits", pilot: false, faculty: "On request", enterprise: "On request" },
            { name: "Custom tuning", pilot: false, faculty: false, enterprise: "On request" },
          ],
        },
        {
          category: "Security and support",
          items: [
            { name: "Data encryption", pilot: true, faculty: true, enterprise: true },
            { name: "SSO", pilot: false, faculty: false, enterprise: "On request" },
            { name: "Dedicated infrastructure", pilot: false, faculty: false, enterprise: "On request" },
            { name: "Support", pilot: "Pilot support", faculty: "Email", enterprise: "Named, on request" },
          ],
        },
      ] as CompareGroup[],
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      product: "المنتج",
      pricing: "الأسعار",
      faq: "الأسئلة الشائعة",
      security: "الأمان",
    },
    login: "تسجيل الدخول",
    demo: "احجز عرضًا",
    menu: "القائمة",
    close: "إغلاق القائمة",
    footer: {
      blurb: "منصة ضمان الجودة والامتثال بالذكاء الاصطناعي للمؤسسات التعليمية.",
      product: "المنتج",
      standards: "المعايير",
      company: "الشركة",
      horus: "حورس",
      features: "الميزات",
      how: "كيف يعمل",
      pricing: "الأسعار",
      privacy: "الخصوصية",
      terms: "الشروط",
      security: "الأمان",
      login: "تسجيل الدخول",
      rights: "© 2026 منصة عين. جميع الحقوق محفوظة.",
      builtBy: "بُني بواسطة Thinker",
    },
    pricing: {
      eyebrow: "الأسعار",
      title: "تسعير بسيط وواضح.",
      lede: "اختر الخطة التي تناسب حجم الأدلة التي تتابعها. بلا رسوم خفية أو حدود مفاجئة، ومعك شخص حقيقي في الطرف الآخر.",
      mostPopular: "الأكثر اختيارًا",
      compareEyebrow: "المقارنة",
      compareTitle: "ما تشمله كل خطة.",
      compareLede: "التفصيل الكامل خلف البطاقات الثلاث.",
      included: "ما تشمله الخطة",
      features: "الميزات",
      plans: ["البداية", "الكليات", "المؤسسات"] as string[],
      ctaEyebrow: "ابدأ",
      ctaTitle: "قدّم مراجعتك القادمة.",
      ctaDemo: "احجز عرضًا",
      ctaSignup: "إنشاء حساب",
      plansData: [
        {
          name: "البداية",
          badge: "بالطلب",
          desc: "للأفراد أو فرق التقييم الصغيرة.",
          price: "بالطلب",
          billing: "نحدد النطاق قبل البدء",
          cta: "اطلب الوصول",
          popular: false,
          features: [
            "ربط أساسي للأدلة",
            "أسئلة لحورس ضمن النطاق المتفق عليه",
            "مسار اعتماد أول",
            "دعم خلال التجربة",
          ],
        },
        {
          name: "الكليات",
          badge: "الأكثر اختيارًا",
          desc: "للأقسام أو حرم جامعي واحد.",
          price: "حسب الحجم",
          billing: "يُحدد وفق حجم مؤسستك",
          cta: "اطلب عرضًا",
          popular: true,
          features: [
            "ربط متقدم للأدلة",
            "أسئلة حورس مشمولة",
            "مسارات عمل متعددة",
            "أطر مخصصة",
            "دعم بالبريد الإلكتروني",
          ],
        },
        {
          name: "المؤسسات",
          badge: "مخصص",
          desc: "للجامعات متعددة الفروع والمؤسسات الكبيرة.",
          price: "مخصص",
          billing: "مصمم للتوسع",
          cta: "تواصل مع المبيعات",
          popular: false,
          features: [
            "بنية تحتية مخصصة عند الطلب",
            "ضبط مخصص للنموذج عند الطلب",
            "مسارات عمل بحسب حجم مؤسستك",
            "تسجيل موحد وصلاحيات متقدمة عند الطلب",
            "دعم مخصص عند الطلب",
          ],
        },
      ] as Plan[],
      groups: [
        {
          category: "الميزات الأساسية",
          items: [
            { name: "ربط الأدلة", pilot: "أساسي", faculty: "متقدم", enterprise: "متقدم" },
            { name: "مسارات العمل", pilot: "واحد", faculty: "متعدد", enterprise: "متعدد" },
            { name: "أطر مخصصة", pilot: false, faculty: true, enterprise: true },
            { name: "مساحة الملفات", pilot: "مشمولة", faculty: "موسّعة", enterprise: "موسّعة" },
          ],
        },
        {
          category: "حورس للذكاء الاصطناعي",
          items: [
            { name: "أسئلة الذكاء الاصطناعي", pilot: "ضمن النطاق", faculty: "مشمولة", enterprise: "مشمولة" },
            { name: "تحليل المستندات", pilot: true, faculty: true, enterprise: true },
            { name: "تدقيقات تجريبية", pilot: false, faculty: "عند الطلب", enterprise: "عند الطلب" },
            { name: "ضبط مخصص", pilot: false, faculty: false, enterprise: "عند الطلب" },
          ],
        },
        {
          category: "الأمان والدعم",
          items: [
            { name: "تشفير البيانات", pilot: true, faculty: true, enterprise: true },
            { name: "تسجيل الدخول الموحد", pilot: false, faculty: false, enterprise: "عند الطلب" },
            { name: "بنية تحتية مخصصة", pilot: false, faculty: false, enterprise: "عند الطلب" },
            { name: "الدعم", pilot: "خلال التجربة", faculty: "بريد إلكتروني", enterprise: "مخصص عند الطلب" },
          ],
        },
      ] as CompareGroup[],
    },
  },
}

export type PublicCopy = typeof PUBLIC_COPY.en

export function publicCopy(isArabic: boolean): PublicCopy {
  return (isArabic ? PUBLIC_COPY.ar : PUBLIC_COPY.en) as unknown as PublicCopy
}
