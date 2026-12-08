// Copy for the landing page (ThinkerLanding), English and Arabic.
// Nav and footer strings mirror lib/i18n-public.ts so the landing and the
// secondary public pages read the same.

export type LandingStep = {
  id: string
  label: string
  title: string
  body: string
  points: string[]
}

export type LedgerRow = {
  code: string
  text: string
  state: "covered" | "partial" | "missing"
}

export const LANDING_COPY = {
  en: {
    brandHome: "Ayn home",
    brandSub: "Quality platform",
    login: "Log in",
    demo: "Book a demo",
    createAccount: "Create account",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    navLabel: "Sections",
    language: "Language",
    nav: {
      readiness: "Readiness",
      standards: "Standards",
      how: "How it works",
      horus: "Horus",
      product: "Product",
      faq: "FAQ",
    },
    hero: {
      eyebrow: "For universities preparing for accreditation",
      titleTop: "Audit-ready,",
      titleBottom: "all year.",
      lede: "Every document, every criterion, one place. Horus does the mapping and drafts the follow-up. Your team reviews instead of chasing files.",
      sample: "Sample data",
      panelLabel: "Readiness",
      ringLabel: "Overall readiness",
      ringNote: "Across the standards this institution tracks.",
      meterLabel: "Evidence indexed",
      meterUnit: "files",
      meterUsed: "used",
      ledgerLabel: "Criteria to look at",
      filterAll: "All",
      states: { covered: "Covered", partial: "Partial", missing: "No evidence" },
      ledger: [
        { code: "7.5", text: "Documented information", state: "missing" },
        { code: "9.1", text: "Monitoring and measurement", state: "partial" },
        { code: "8.2", text: "Requirements for products and services", state: "covered" },
      ] as LedgerRow[],
      facts: [
        { value: "52", label: "criteria in the ISO 21001 library" },
        { value: "4", label: "frameworks mapped out of the box" },
        { value: "0", label: "changes made without a person approving them" },
      ],
    },
    product: {
      eyebrow: "The product",
      title: "This is the actual workspace, not a mockup.",
      shots: [
        {
          title: "Standard detail",
          note: "Every criterion of a standard, the evidence attached to it, and the clause it proves.",
          alt: "Ayn standard detail: the ISO 21001 criteria with their attached evidence",
          path: "aynplatform.app/standards/iso-21001",
        },
        {
          title: "Dashboard",
          note: "Readiness across tracked standards.",
          alt: "Ayn dashboard: readiness score, evidence items, compliance health",
          path: "aynplatform.app/dashboard",
        },
        {
          title: "Standards hub",
          note: "Weakest framework surfaced first.",
          alt: "Ayn standards hub: every framework in one library, sorted by weakest coverage first",
          path: "aynplatform.app/standards",
        },
      ],
    },
    standards: {
      eyebrow: "Standards",
      title: "One library, every framework you answer to.",
      selectLabel: "Active framework",
      panelLabel: "Coverage by standard",
      note: "Sample data",
      frameworks: [
        { value: "iso", label: "ISO 21001" },
        { value: "ncaaa", label: "NCAAA" },
        { value: "nagae", label: "NAQAAE" },
        { value: "msc", label: "MSC Framework" },
        { value: "own", label: "Your own framework" },
      ],
      rows: [
        { id: "iso", name: "ISO 21001", category: "Quality management", progress: 82 },
        { id: "ncaaa", name: "NCAAA", category: "National accreditation", progress: 64 },
        { id: "nagae", name: "NAQAAE", category: "Institutional review", progress: 71 },
        { id: "msc", name: "MSC Framework", category: "Programme standards", progress: 45 },
        { id: "custom", name: "Custom framework", category: "Your own criteria", progress: 38 },
      ],
    },
    how: {
      eyebrow: "How it works",
      title: "One loop from document to decision.",
      tabsLabel: "How Ayn works",
      steps: [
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
          body: "Documents map to the criteria of ISO 21001, NCAAA, NAQAAE or your own framework, with the source kept attached.",
          points: [
            "ISO 21001, NCAAA, NAQAAE and custom frameworks",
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
      ] as LandingStep[],
    },
    artifacts: {
      upload: {
        label: "Intake",
        tag: "3 files",
        drop: "Drop files here",
        dropHint: "PDF · Word · scans",
        files: [
          { name: "Strategic plan 2026 (signed).pdf", meta: "42 pp", state: "Indexed" },
          { name: "Programme review 2025.docx", meta: "18 pp", state: "Reading" },
          { name: "Council minutes, Nov.pdf", meta: "6 pp", state: "Queued" },
        ],
      },
      map: {
        label: "Mapping",
        tag: "ISO 21001",
        docName: "Strategic plan 2026 (signed).pdf",
        docMeta: "42 pages",
        note: "Proposed by Horus, confirmed by the quality office.",
      },
      gaps: {
        label: "Gaps",
        tag: "Ranked by risk",
        rows: [
          { code: "7.5", text: "Documented information", state: "missing", owner: "QO" },
          { code: "9.2", text: "Internal audit", state: "missing", owner: "QA" },
          { code: "8.2", text: "Requirements for products", state: "partial", owner: "PD" },
          { code: "9.1", text: "Monitoring and measurement", state: "partial", owner: "QA" },
        ],
      },
      act: {
        label: "Draft",
        tag: "Awaiting approval",
        to: "Quality office",
        subject: "Evidence request · clause 7.5",
        body: "Please upload the signed strategic plan for clause 7.5 before the review window opens. The file is linked to the criterion once it lands.",
        approve: "Approve and send",
        edit: "Edit first",
        note: "Nothing leaves Ayn until a person approves it.",
      },
    },
    horus: {
      eyebrow: "Horus",
      title: "An assistant that knows your records.",
      askLabel: "Ask",
      inputLabel: "What do you need?",
      placeholder: "Which criteria still have no evidence?",
      inputDesc: "Ask in Arabic or English. Horus answers from your documents.",
      askButton: "Ask Horus",
      answerLabel: "Answer",
      answerTitle: "Three criteria still have no evidence",
      gapTitle: "Three criteria still have no evidence",
      gapDesc: "Clause 7.5, strategic plan has no signature, and two audit reports are missing.",
      draftLabel: "Draft",
      draftTitle: "Evidence request",
      draftBody: "To: Quality office. Please upload the signed strategic plan for clause 7.5 before the review window opens.",
      approveTitle: "Nothing is sent until you approve",
      approveDesc: "Horus prepares the request and the assignment. You review, then it goes out.",
      approveButton: "Approve draft",
    },
    mapping: {
      eyebrow: "Mapping",
      title: "One document, split across the criteria it proves.",
      docName: "Strategic plan 2026 (signed).pdf",
      docMeta: "42 pages · uploaded 14 Nov",
      covered: "covered",
      partial: "partial",
      criteria: [
        { code: "1.2", text: "Mission and strategic direction" },
        { code: "1.3", text: "Governance and accountability" },
        { code: "2.1", text: "Planning implementation" },
      ],
      noticeTitle: "Horus proposes the mapping, you confirm it",
      noticeDesc: "Each criterion keeps the page it came from, so a reviewer can open the source in one click.",
    },
    comparison: {
      eyebrow: "Before and after",
      title: "What changes when the evidence lives in one place.",
      without: "Without Ayn",
      with: "With Ayn",
      bad: [
        "Evidence scattered across drives and email",
        "Gaps found the week before the audit",
        "Spreadsheets to track every criterion",
        "Follow-up chased by hand",
      ],
      good: [
        "One vault, linked to the criteria",
        "Gaps flagged the day evidence changes",
        "Live coverage per standard",
        "Horus drafts and assigns the follow-up",
      ],
    },
    security: {
      eyebrow: "Security",
      title: "Built for institutions that answer to auditors.",
      noticeTitle: "Built for institutions that answer to auditors",
      noticeDesc: "Encrypted in transit and at rest, role-based access for deans, quality leads and reviewers, and nothing changes without a person approving it.",
      facts: [
        { title: "Encrypted in transit and at rest", desc: "TLS on every request, encryption at rest for every stored document." },
        { title: "Access by role", desc: "Deans, quality leads and reviewers each see the part of the record their role covers." },
        { title: "Approval before change", desc: "Horus drafts. Nothing is sent, moved or edited until a person approves it." },
        { title: "Every change recorded", desc: "Each mapping, approval and edit is written against the person who made it." },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "What quality teams ask first.",
      items: [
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
            "ISO 21001, NCAAA, NAQAAE and the MSC framework come mapped. You can also load a custom framework and define its criteria yourself.",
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
      ],
    },
    cta: {
      eyebrow: "Start",
      title: "Walk into the next review already ready.",
      pricing: "See pricing",
    },
    footer: {
      blurb: "AI-powered quality assurance and compliance platform for educational institutions.",
      product: "Product",
      standards: "Standards",
      company: "Company",
      readiness: "Readiness",
      horus: "Horus",
      pricing: "Pricing",
      privacy: "Privacy",
      terms: "Terms",
      security: "Security",
      login: "Log in",
      rights: "© 2026 Ayn Platform. All rights reserved.",
      builtBy: "Built by Thinker",
    },
    dockLabel: "Jump to a section",
    dock: { readiness: "Readiness", product: "Product", standards: "Standards", horus: "Horus" },
  },
  ar: {
    brandHome: "عين، الصفحة الرئيسية",
    brandSub: "منصة الجودة",
    login: "تسجيل الدخول",
    demo: "احجز عرضًا",
    createAccount: "إنشاء حساب",
    menuOpen: "فتح القائمة",
    menuClose: "إغلاق القائمة",
    navLabel: "الأقسام",
    language: "اللغة",
    nav: {
      readiness: "الجاهزية",
      standards: "المعايير",
      how: "كيف يعمل",
      horus: "حورس",
      product: "المنتج",
      faq: "الأسئلة الشائعة",
    },
    hero: {
      eyebrow: "للجامعات والكليات التي تستعد للاعتماد",
      titleTop: "جاهزون للتدقيق،",
      titleBottom: "طوال العام.",
      lede: "كل مستند، وكل معيار، في مكان واحد. يتولى حورس الربط ويصوغ المتابعة، وفريقك يراجع بدل أن يجري خلف الملفات.",
      sample: "بيانات تجريبية",
      panelLabel: "الجاهزية",
      ringLabel: "الجاهزية الإجمالية",
      ringNote: "عبر المعايير التي تتابعها المؤسسة.",
      meterLabel: "أدلة مفهرسة",
      meterUnit: "ملف",
      meterUsed: "مستخدم",
      ledgerLabel: "معايير تستحق النظر",
      filterAll: "الكل",
      states: { covered: "مغطى", partial: "جزئي", missing: "بلا دليل" },
      ledger: [
        { code: "7.5", text: "المعلومات الموثقة", state: "missing" },
        { code: "9.1", text: "الرصد والقياس", state: "partial" },
        { code: "8.2", text: "متطلبات المنتجات والخدمات", state: "covered" },
      ] as LedgerRow[],
      facts: [
        { value: "52", label: "معيارًا في مكتبة ISO 21001" },
        { value: "4", label: "أطر مربوطة وجاهزة" },
        { value: "0", label: "تغيير يحدث بلا موافقة شخص" },
      ],
    },
    product: {
      eyebrow: "المنتج",
      title: "هذه مساحة العمل الفعلية، لا نموذج تجريبي.",
      shots: [
        {
          title: "تفاصيل المعيار",
          note: "كل بند في المعيار، والدليل المرتبط به، والنص الذي يثبته.",
          alt: "تفاصيل معيار في عين: ISO 21001 باثنين وخمسين معيارًا و43 مغطى وتغطية 83%",
          path: "aynplatform.app/standards/iso-21001",
        },
        {
          title: "لوحة التحكم",
          note: "الجاهزية عبر المعايير المتابعة.",
          alt: "لوحة تحكم عين: درجة الجاهزية وعناصر الأدلة وصحة الامتثال",
          path: "aynplatform.app/dashboard",
        },
        {
          title: "مركز المعايير",
          note: "الإطار الأضعف يظهر أولًا.",
          alt: "مركز معايير عين: كل الأطر في مكتبة واحدة مرتبة بحسب أضعف تغطية",
          path: "aynplatform.app/standards",
        },
      ],
    },
    standards: {
      eyebrow: "المعايير",
      title: "مكتبة واحدة، لكل إطار تلتزم به.",
      selectLabel: "الإطار النشط",
      panelLabel: "التغطية حسب المعيار",
      note: "بيانات تجريبية",
      frameworks: [
        { value: "iso", label: "ISO 21001" },
        { value: "ncaaa", label: "NCAAA" },
        { value: "nagae", label: "NAQAAE" },
        { value: "msc", label: "إطار MSC" },
        { value: "own", label: "إطارك الخاص" },
      ],
      rows: [
        { id: "iso", name: "ISO 21001", category: "إدارة الجودة", progress: 82 },
        { id: "ncaaa", name: "NCAAA", category: "اعتماد وطني", progress: 64 },
        { id: "nagae", name: "NAQAAE", category: "مراجعة مؤسسية", progress: 71 },
        { id: "msc", name: "إطار MSC", category: "معايير البرامج", progress: 45 },
        { id: "custom", name: "إطار مخصص", category: "معاييرك الخاصة", progress: 38 },
      ],
    },
    how: {
      eyebrow: "كيف يعمل",
      title: "حلقة واحدة من المستند إلى القرار.",
      tabsLabel: "كيف تعمل عين",
      steps: [
        {
          id: "upload",
          label: "رفع",
          title: "أضف السياسات وملفات المقررات والتقارير",
          body: "يقرأ حورس كل مستند، ويحدد ما يثبته، ويُبقي الملف الأصلي على بعد نقرة.",
          points: [
            "ملفات PDF وWord والمستندات الممسوحة",
            "يبقى الأصل مرتبطًا بمعياره",
            "لا شيء يُعدّل أو يُعاد كتابته عند الإدخال",
          ],
        },
        {
          id: "map",
          label: "ربط",
          title: "كل ملف يصل إلى معياره",
          body: "تُربط المستندات بمعايير ISO 21001 أو NCAAA أو NAQAAE أو إطارك الخاص، مع الاحتفاظ بالمصدر.",
          points: [
            "ISO 21001 وNCAAA وNAQAAE والأطر المخصصة",
            "كل إثبات يعود إلى الملف والصفحة",
            "تؤكد الربط أو تنقله في أي وقت",
          ],
        },
        {
          id: "gaps",
          label: "كشف الفجوات",
          title: "شاهد التغطية الضعيفة قبل المراجعة الخارجية",
          body: "تظهر الأدلة الناقصة والضعيفة في قائمة مرتبة، ليرى فريق المراجعة ما لم يُغطَّ بعد.",
          points: [
            "المعايير بلا أدلة تأتي أولًا",
            "التغطية الضعيفة تُوسم منفصلة عن الناقصة",
            "تتحرك الجاهزية مع وصول الأدلة",
          ],
        },
        {
          id: "act",
          label: "تنفيذ",
          title: "يصوغ حورس المتابعة",
          body: "يكتب الطلب ويحدد المسؤول ويستأذن قبل أي تغيير. أنت توافق، وهو يسجّل.",
          points: [
            "طلب جاهز للأدلة الناقصة",
            "المسؤول والموعد محددان",
            "لا يُرسل إلا بعد موافقتك",
          ],
        },
      ] as LandingStep[],
    },
    artifacts: {
      upload: {
        label: "الاستلام",
        tag: "3 ملفات",
        drop: "أفلت الملفات هنا",
        dropHint: "PDF · Word · ممسوحة",
        files: [
          { name: "الخطة الاستراتيجية 2026 (موقعة).pdf", meta: "42 ص", state: "مفهرس" },
          { name: "مراجعة البرنامج 2025.docx", meta: "18 ص", state: "قيد القراءة" },
          { name: "محضر المجلس، نوفمبر.pdf", meta: "6 ص", state: "في الانتظار" },
        ],
      },
      map: {
        label: "الربط",
        tag: "ISO 21001",
        docName: "الخطة الاستراتيجية 2026 (موقعة).pdf",
        docMeta: "42 صفحة",
        note: "يقترحه حورس ويؤكده مكتب الجودة.",
      },
      gaps: {
        label: "الفجوات",
        tag: "مرتبة بحسب الخطر",
        rows: [
          { code: "7.5", text: "المعلومات الموثقة", state: "missing", owner: "جودة" },
          { code: "9.2", text: "التدقيق الداخلي", state: "missing", owner: "تأهيل" },
          { code: "8.2", text: "متطلبات المنتجات", state: "partial", owner: "برامج" },
          { code: "9.1", text: "الرصد والقياس", state: "partial", owner: "تأهيل" },
        ],
      },
      act: {
        label: "مسودة",
        tag: "بانتظار الموافقة",
        to: "مكتب الجودة",
        subject: "طلب أدلة · البند 7.5",
        body: "يُرجى رفع الخطة الاستراتيجية الموقعة للبند 7.5 قبل فتح نافذة المراجعة. يُربط الملف بالمعيار فور وصوله.",
        approve: "اعتمد وأرسل",
        edit: "عدّل أولًا",
        note: "لا شيء يخرج من عين قبل موافقة شخص.",
      },
    },
    horus: {
      eyebrow: "حورس",
      title: "مساعد يعرف سجلاتك.",
      askLabel: "اسأل",
      inputLabel: "ما الذي تحتاجه؟",
      placeholder: "أي المعايير ما زالت بلا أدلة؟",
      inputDesc: "اسأل بالعربية أو الإنجليزية. يجيب حورس من مستنداتك.",
      askButton: "اسأل حورس",
      answerLabel: "الإجابة",
      answerTitle: "ثلاثة معايير ما زالت بلا أدلة",
      gapTitle: "ثلاثة معايير ما زالت بلا أدلة",
      gapDesc: "البند 7.5، الخطة الاستراتيجية بلا توقيع، وتقريرا تدقيق مفقودان.",
      draftLabel: "مسودة",
      draftTitle: "طلب أدلة",
      draftBody: "إلى: مكتب الجودة. يُرجى رفع الخطة الاستراتيجية الموقعة للبند 7.5 قبل فتح نافذة المراجعة.",
      approveTitle: "لا يُرسل شيء قبل موافقتك",
      approveDesc: "يجهّز حورس الطلب والتكليف. أنت تراجع، ثم يُرسل.",
      approveButton: "اعتمد المسودة",
    },
    mapping: {
      eyebrow: "الربط",
      title: "مستند واحد، موزّع على المعايير التي يثبتها.",
      docName: "الخطة الاستراتيجية 2026 (موقعة).pdf",
      docMeta: "42 صفحة · رُفع 14 نوفمبر",
      covered: "مغطى",
      partial: "جزئي",
      criteria: [
        { code: "1.2", text: "الرسالة والتوجه الاستراتيجي" },
        { code: "1.3", text: "الحوكمة والمساءلة" },
        { code: "2.1", text: "تنفيذ التخطيط" },
      ],
      noticeTitle: "يقترح حورس الربط، وأنت تؤكده",
      noticeDesc: "يحتفظ كل معيار بالصفحة التي جاء منها، ليفتح المراجع المصدر بنقرة.",
    },
    comparison: {
      eyebrow: "قبل وبعد",
      title: "ما الذي يتغير حين تعيش الأدلة في مكان واحد.",
      without: "بدون عين",
      with: "مع عين",
      bad: [
        "أدلة مبعثرة بين الأقراص والبريد",
        "الفجوات تُكتشف في الأسبوع الذي يسبق التدقيق",
        "جداول لتتبع كل معيار",
        "متابعة تُلاحق يدويًا",
      ],
      good: [
        "خزانة واحدة مرتبطة بالمعايير",
        "الفجوات تُوسم يوم تتغير الأدلة",
        "تغطية حية لكل معيار",
        "حورس يصوغ المتابعة ويحدد المسؤول",
      ],
    },
    security: {
      eyebrow: "الأمان",
      title: "مبنية لمؤسسات تُحاسَب أمام المدققين.",
      noticeTitle: "مبنية لمؤسسات تُحاسَب أمام المدققين",
      noticeDesc: "تشفير أثناء النقل والتخزين، وصلاحيات حسب الدور للعمداء ومسؤولي الجودة والمراجعين، ولا شيء يتغير دون موافقة شخص.",
      facts: [
        { title: "تشفير أثناء النقل والتخزين", desc: "TLS على كل طلب، وتشفير عند التخزين لكل مستند محفوظ." },
        { title: "صلاحيات حسب الدور", desc: "العمداء ومسؤولو الجودة والمراجعون يرى كل منهم ما يغطيه دوره." },
        { title: "موافقة قبل أي تغيير", desc: "حورس يصوغ فقط. لا شيء يُرسل أو يُنقل أو يُعدّل قبل موافقة شخص." },
        { title: "كل تغيير مسجّل", desc: "كل ربط وموافقة وتعديل يُكتب باسم من قام به." },
      ],
    },
    faq: {
      eyebrow: "الأسئلة الشائعة",
      title: "ما تسأله فرق الجودة أولًا.",
      items: [
        {
          id: "accreditation",
          title: "هل تستبدل عين مستشاري الاعتماد لدينا؟",
          content:
            "لا. هي تُلغي عمل الجداول حولهم: الربط والملاحقة وحالة التقدم. ويبقى القرار المهني لفريقك.",
        },
        {
          id: "standards",
          title: "أي المعايير يمكننا تشغيلها؟",
          content:
            "ISO 21001 وNCAAA وNAQAAE وإطار MSC تأتي مربوطة. ويمكنك أيضًا رفع إطار مخصص وتحديد معاييره بنفسك.",
        },
        {
          id: "approval",
          title: "هل يغيّر حورس أي شيء من تلقاء نفسه؟",
          content:
            "هو يصوغ فقط. كل طلب أو تكليف أو تعديل ينتظر موافقة شخص، ويُسجَّل التغيير باسمه.",
        },
        {
          id: "arabic",
          title: "هل تعمل بالعربية؟",
          content:
            "نعم. تتحول مساحة العمل إلى العربية بتخطيط من اليمين إلى اليسار، ويجيب حورس باللغة التي تسأل بها.",
        },
        {
          id: "migration",
          title: "كم يستغرق تشغيل المنصة؟",
          content:
            "تبدأ معظم المؤسسات ببرنامج واحد أو معيار واحد، وترفع الأدلة الموجودة لديها، ثم تتوسع من هناك.",
        },
      ],
    },
    cta: {
      eyebrow: "ابدأ",
      title: "ادخل المراجعة القادمة وأنت جاهز.",
      pricing: "شاهد الأسعار",
    },
    footer: {
      blurb: "منصة ضمان الجودة والامتثال بالذكاء الاصطناعي للمؤسسات التعليمية.",
      product: "المنتج",
      standards: "المعايير",
      company: "الشركة",
      readiness: "الجاهزية",
      horus: "حورس",
      pricing: "الأسعار",
      privacy: "الخصوصية",
      terms: "الشروط",
      security: "الأمان",
      login: "تسجيل الدخول",
      rights: "© 2026 منصة عين. جميع الحقوق محفوظة.",
      builtBy: "بُني بواسطة Thinker",
    },
    dockLabel: "انتقل إلى قسم",
    dock: { readiness: "الجاهزية", product: "المنتج", standards: "المعايير", horus: "حورس" },
  },
}

export type LandingCopy = typeof LANDING_COPY.en

export function landingCopy(isArabic: boolean): LandingCopy {
  return (isArabic ? LANDING_COPY.ar : LANDING_COPY.en) as unknown as LandingCopy
}
