// Copy for the Ayn marketing surface, English and Arabic.
// One object per language so every section reads from the same place and the
// two languages cannot drift apart.

export type Lang = "en" | "ar"

export const copy = {
  en: {
    dir: "ltr" as const,
    wordmark: "Ayn",
    nav: {
      product: "Product",
      how: "How it works",
      standards: "Standards",
      security: "Security",
      pricing: "Pricing",
      login: "Log in",
      demo: "Book a demo",
      menu: "Menu",
      close: "Close",
      lang: "العربية",
      langLabel: "Switch to Arabic",
    },
    hero: {
      eyebrow: "Quality assurance for universities and colleges",
      title: ["Every standard.", "Every criterion.", "One evidence trail."],
      lede: "Ayn turns your accreditation standards into working criteria, files every document against the right one, and shows your team exactly what is still missing, months before the review visit.",
      primary: "Book a demo",
      secondary: "See the workspace",
      frameworks: "ISO 21001 · NAQAAE · NCAAA · ABET · EFQM · WSCUC",
      note: "Built for quality offices, programme coordinators and accreditation committees.",
    },
    board: {
      workspace: "Quality office",
      framework: "ISO 21001:2018",
      cycle: "2026 review cycle",
      readiness: "Readiness",
      readinessValue: "72",
      readinessUnit: "%",
      covered: "Criteria covered",
      coveredValue: "87",
      coveredOf: "of 104",
      missing: "Missing evidence",
      missingValue: "12",
      openActions: "Open actions",
      openActionsValue: "9",
      progress: "Coverage by framework",
      progressRows: [
        ["ISO 21001:2018", 68],
        ["NAQAAE — programmes", 54],
        ["ABET — engineering", 41],
      ],
      gaps: "Needs evidence",
      gapRows: [
        ["6.3", "Curriculum mapping document", "Critical"],
        ["7.1.2", "Facilities maintenance records", "High"],
        ["8.2", "Assessment rubric alignment", "High"],
      ],
      horusLabel: "Horus",
      horusNote: "Drafted 3 requests and assigned the owners. Waiting for your approval.",
    },
    proof: {
      eyebrow: "Standards",
      title: "Built around the frameworks you already report against.",
      body: "Ayn does not replace your framework. It turns the document you are audited against into criteria your team can work on every week.",
      items: ["ISO 21001", "NAQAAE", "NCAAA", "ABET", "EFQM", "WSCUC", "ISO 9001", "AUN-QA", "QS", "CBUAE"],
    },
    showcase: {
      eyebrow: "The workspace",
      title: "The whole review, on one screen.",
      body: "Standards, criteria, evidence and gaps live in the same place, so anyone who opens the workspace can see where the institution actually stands.",
      items: [
        {
          label: "01",
          title: "Standards library",
          body: "Every framework you report against, with coverage counted from the evidence attached to each criterion, not from a spreadsheet someone last updated in March.",
        },
        {
          label: "02",
          title: "Criterion detail",
          body: "Open any criterion to see the requirement in full, the files behind it, the reviewer's note, and what is still missing.",
        },
        {
          label: "03",
          title: "Gap analysis",
          body: "Horus ranks the gaps that would cost you in the visit and drafts the action for each one, with an owner and a date.",
        },
      ],
      criteria: {
        crumb: "ISO 21001:2018 / Clause 6 / 6.3",
        title: "6.3 Curriculum design and development",
        requirement: "Requirement",
        requirementBody: "The organisation shall plan and control the design and development of educational products and services.",
        evidence: "Evidence attached",
        evidenceRows: [
          ["Curriculum mapping 2026.xlsx", "Mapped", "12 Feb"],
          ["Programme specification — Mechatronics.pdf", "Mapped", "03 Mar"],
          ["Course file — Control Systems.pdf", "Needs review", "11 Mar"],
        ],
        missingLabel: "Still missing",
        missingBody: "Signed curriculum committee minutes for the 2026 revision.",
        action: "Request from the programme coordinator",
      },
      standardsPanel: {
        title: "Standards",
        rows: [
          ["ISO 21001:2018", "104 criteria", "68%"],
          ["NAQAAE — programmes", "96 criteria", "54%"],
          ["ABET — engineering", "41 criteria", "41%"],
        ],
      },
      gapPanel: {
        title: "Gap analysis",
        rows: [
          ["Curriculum mapping document", "Critical", "Owner: Q. committee"],
          ["Assessment rubric alignment", "High", "Owner: Dr. H. Fahmy"],
          ["Facilities maintenance records", "High", "Owner: Operations"],
        ],
        footer: "3 actions drafted by Horus",
      },
    },
    capabilities: {
      eyebrow: "What it does",
      title: "Four jobs, done in one place.",
      items: [
        {
          title: "Evidence vault",
          body: "Drop in policies, course files, minutes and records. Each file is tagged to the criteria it satisfies and stays traceable to its source.",
        },
        {
          title: "Horus mapping",
          body: "Horus reads across the evidence, matches it to criteria, and names the ones with nothing behind them.",
        },
        {
          title: "Gap actions",
          body: "Every gap becomes an owner, a date and a traceable action instead of a line in a spreadsheet nobody owns.",
        },
        {
          title: "Review pack",
          body: "Export readiness by programme or by framework, in the shape the committee asks for, on the day they ask for it.",
        },
      ],
    },
    how: {
      eyebrow: "How it works",
      title: "From the standard document to a review-ready file.",
      steps: [
        {
          n: "01",
          title: "Load the standard",
          body: "Import the framework you are audited against. Ayn turns it into numbered criteria your team can work against.",
        },
        {
          n: "02",
          title: "Attach the evidence",
          body: "Files are tagged to criteria as they land, and every tag can be reviewed by a person before it counts.",
        },
        {
          n: "03",
          title: "Work the gaps",
          body: "Horus ranks what is missing and drafts the request or the action, with an owner and a date attached.",
        },
        {
          n: "04",
          title: "Stay ready",
          body: "Readiness is recalculated as evidence arrives, so the visit confirms what you already know.",
        },
      ],
    },
    horus: {
      eyebrow: "Horus",
      title: "Horus reads the evidence so your team can review it.",
      body: "The assistant works inside the workspace, on your files, with the framework open. It proposes; a person decides.",
      points: [
        "Answers cite the criterion and the file they came from.",
        "Drafts the follow-up request and names the owner.",
        "Never changes a record without leaving a trace in the log.",
      ],
      chat: {
        who: "Quality team",
        question: "What is missing for ISO 21001 criterion 6.3 before our review?",
        answer:
          "Three gaps. Curriculum mapping document is critical; assessment rubric alignment is high. Draft actions are ready for your approval.",
        meta: "3 criteria · 2 files cited",
      },
    },
    compare: {
      eyebrow: "Before and after",
      title: "The same work, without the chase.",
      without: "Without Ayn",
      with: "With Ayn",
      rows: [
        ["Mapping the standard", "Copy criteria into a spreadsheet and keep it by hand.", "Criteria imported once and kept current."],
        ["Collecting evidence", "Email folders, shared drives, missing attachments.", "Every file tagged to a criterion and traceable."],
        ["Finding gaps", "Discovered in the last two weeks before the visit.", "Visible the week the evidence lands."],
        ["Preparing the visit", "A scramble of decks, printouts and calls.", "A readiness report exported on demand."],
        ["Reporting upward", "Numbers rebuilt by hand for each committee.", "Live figures, per programme or per framework."],
      ],
    },
    security: {
      eyebrow: "Security",
      title: "Evidence stays with the people it belongs to.",
      items: [
        ["Evidence isolation", "Each institution's files are separated at rest, not just filtered in the interface."],
        ["Encryption", "Encrypted in transit and at rest, with keys rotated on a schedule."],
        ["Access by role", "Deans, coordinators and reviewers see their own scope and nothing else."],
        ["Audit trail", "Every upload, tag and change is logged with who, what and when."],
      ],
    },
    plans: {
      eyebrow: "Plans",
      title: "Start with one programme, grow to the whole institution.",
      body: "Pricing is set with the institution, because it depends on how many programmes and frameworks you run. A pilot takes one programme and one framework.",
      items: [
        {
          name: "Pilot",
          for: "One programme, one framework",
          points: ["Up to 3 users", "Evidence vault and mapping", "Gap analysis and review pack", "Setup with your framework document"],
          cta: "Book a demo",
        },
        {
          name: "Institution",
          for: "Every college, every framework",
          points: ["Unlimited programmes", "Horus on all frameworks", "Roles per college and programme", "Quarterly readiness reporting"],
          cta: "Book a demo",
          featured: "Most institutions start here",
        },
        {
          name: "Group",
          for: "Universities and ministries",
          points: ["Multiple institutions", "Cross-institution benchmarks", "Single sign-on", "Named support"],
          cta: "Talk to us",
        },
      ],
    },
    faq: {
      eyebrow: "Questions",
      title: "The things quality offices ask first.",
      items: [
        ["Which frameworks does Ayn support?", "ISO 21001, NAQAAE, NCAAA, ABET, EFQM, WSCUC and institutional frameworks you load yourself. Any standard written as clauses or criteria can be imported."],
        ["Do we have to move our files?", "No. You attach the files you already keep. Ayn tags them to criteria and leaves the originals where they are."],
        ["How does Horus decide a criterion is covered?", "It reads the attached evidence against the criterion and proposes a match with the file and page it came from. A person confirms it, and the confirmation is logged."],
        ["Can we keep our current review process?", "Yes. Ayn produces the readiness view and the review pack; the committee still meets, reviews and signs off the way it does today."],
        ["Who can see a college's evidence?", "Only the roles you give access to. Evidence is separated per institution, and access is scoped by college and programme."],
        ["How long does it take to start?", "A pilot is usually live in two weeks: one framework imported, one programme's evidence attached, and the first readiness view in front of the coordinator."],
      ],
    },
    closing: {
      title: "Be ready before the visit, not the week of it.",
      body: "Send us the framework you are audited against and we will show you the workspace with your own criteria in it.",
      primary: "Book a demo",
      secondary: "Create an account",
    },
    footer: {
      line: "Quality assurance software for universities and colleges.",
      columns: [
        { title: "Product", links: ["Workspace", "Horus", "Standards", "Security"] },
        { title: "Company", links: ["About", "Contact", "Pricing", "FAQ"] },
        { title: "Legal", links: ["Privacy", "Terms", "Security policy"] },
      ],
      rights: "© 2026 Ayn. All rights reserved.",
      built: "Built by Thinker",
    },
  },
  ar: {
    dir: "rtl" as const,
    wordmark: "عين",
    nav: {
      product: "المنصّة",
      how: "كيف تعمل",
      standards: "المعايير",
      security: "الأمان",
      pricing: "الأسعار",
      login: "تسجيل الدخول",
      demo: "اطلب عرضًا",
      menu: "القائمة",
      close: "إغلاق",
      lang: "English",
      langLabel: "التبديل إلى الإنجليزية",
    },
    hero: {
      eyebrow: "ضمان الجودة للجامعات والكليات",
      title: ["كل معيار.", "كل بند.", "مسار أدلة واحد."],
      lede: "عين تحوّل معايير الاعتماد إلى بنود عمل، وتربط كل مستند بالبند الذي يخدمه، وتُظهر لفريقك ما ينقص بالضبط قبل زيارة المراجعة بأشهر.",
      primary: "اطلب عرضًا",
      secondary: "شاهد مساحة العمل",
      frameworks: "ISO 21001 · NAQAAE · NCAAA · ABET · EFQM · WSCUC",
      note: "مصمّمة لمكاتب ضمان الجودة ومنسّقي البرامج ولجان الاعتماد.",
    },
    board: {
      workspace: "مكتب ضمان الجودة",
      framework: "ISO 21001:2018",
      cycle: "دورة مراجعة 2026",
      readiness: "الجاهزية",
      readinessValue: "٧٢",
      readinessUnit: "٪",
      covered: "بنود مغطّاة",
      coveredValue: "٨٧",
      coveredOf: "من ١٠٤",
      missing: "أدلة ناقصة",
      missingValue: "١٢",
      openActions: "إجراءات مفتوحة",
      openActionsValue: "٩",
      progress: "التغطية حسب الإطار",
      progressRows: [
        ["ISO 21001:2018", 68],
        ["NAQAAE — البرامج", 54],
        ["ABET — الهندسة", 41],
      ],
      gaps: "تحتاج أدلة",
      gapRows: [
        ["6.3", "وثيقة مطابقة المناهج", "حرج"],
        ["7.1.2", "سجلات صيانة المرافق", "مرتفع"],
        ["8.2", "مواءمة معايير التقييم", "مرتفع"],
      ],
      horusLabel: "حورس",
      horusNote: "أعدّ ٣ طلبات وحدّد المسؤولين، وينتظر موافقتك.",
    },
    proof: {
      eyebrow: "المعايير",
      title: "مبنية على الأطر التي تُراجَع عليها بالفعل.",
      body: "عين لا تستبدل إطارك، بل تحوّل الوثيقة التي تُراجَع عليها إلى بنود يعمل عليها فريقك كل أسبوع.",
      items: ["ISO 21001", "NAQAAE", "NCAAA", "ABET", "EFQM", "WSCUC", "ISO 9001", "AUN-QA", "QS", "CBUAE"],
    },
    showcase: {
      eyebrow: "مساحة العمل",
      title: "المراجعة كاملة على شاشة واحدة.",
      body: "المعايير والبنود والأدلة والفجوات في مكان واحد، فأي شخص يفتح مساحة العمل يرى أين تقف المؤسسة فعلًا.",
      items: [
        {
          label: "٠١",
          title: "مكتبة المعايير",
          body: "كل إطار تُراجَع عليه، والتغطية محسوبة من الأدلة المرفوعة على كل بند، لا من ملف يحدّثه أحدهم في مارس.",
        },
        {
          label: "٠٢",
          title: "تفصيل البند",
          body: "افتح أي بند لترى نص المتطلب كاملًا، والملفات التي تسنده، وملاحظة المراجع، وما لا يزال ناقصًا.",
        },
        {
          label: "٠٣",
          title: "تحليل الفجوات",
          body: "حورس يرتّب الفجوات التي ستكلّفك في الزيارة، ويصوغ إجراءً لكل واحدة بمسؤول وموعد.",
        },
      ],
      criteria: {
        crumb: "ISO 21001:2018 / البند 6 / 6.3",
        title: "6.3 تصميم المناهج وتطويرها",
        requirement: "المتطلب",
        requirementBody: "على المؤسسة أن تخطّط وتضبط تصميم وتطوير المنتجات والخدمات التعليمية.",
        evidence: "الأدلة المرفوعة",
        evidenceRows: [
          ["مطابقة المناهج 2026.xlsx", "مربوط", "١٢ فبراير"],
          ["مواصفات برنامج — ميكاترونكس.pdf", "مربوط", "٣ مارس"],
          ["ملف مقرر — أنظمة التحكم.pdf", "يحتاج مراجعة", "١١ مارس"],
        ],
        missingLabel: "لا يزال ناقصًا",
        missingBody: "محضر لجنة المناهج الموقّع لتعديل 2026.",
        action: "اطلبه من منسّق البرنامج",
      },
      standardsPanel: {
        title: "المعايير",
        rows: [
          ["ISO 21001:2018", "١٠٤ بنود", "٦٨٪"],
          ["NAQAAE — البرامج", "٩٦ بندًا", "٥٤٪"],
          ["ABET — الهندسة", "٤١ بندًا", "٤١٪"],
        ],
      },
      gapPanel: {
        title: "تحليل الفجوات",
        rows: [
          ["وثيقة مطابقة المناهج", "حرج", "المسؤول: لجنة الجودة"],
          ["مواءمة معايير التقييم", "مرتفع", "المسؤول: د. هـ. فهمي"],
          ["سجلات صيانة المرافق", "مرتفع", "المسؤول: التشغيل"],
        ],
        footer: "٣ إجراءات أعدّها حورس",
      },
    },
    capabilities: {
      eyebrow: "ما تفعله",
      title: "أربع مهام في مكان واحد.",
      items: [
        {
          title: "مستودع الأدلة",
          body: "ارفع السياسات وملفات المقررات والمحاضر والسجلات. كل ملف يُربط بالبنود التي يخدمها ويبقى قابلًا للتتبّع إلى مصدره.",
        },
        {
          title: "ربط حورس",
          body: "حورس يقرأ الأدلة، يطابقها بالبنود، ويسمّي البنود التي لا يسندها شيء.",
        },
        {
          title: "إجراءات الفجوات",
          body: "كل فجوة تصبح مسؤولًا وموعدًا وإجراءً قابلًا للتتبّع، لا سطرًا في ملف بلا صاحب.",
        },
        {
          title: "حزمة المراجعة",
          body: "صدّر الجاهزية بحسب البرنامج أو الإطار، بالشكل الذي تطلبه اللجنة، في اليوم الذي تطلبه.",
        },
      ],
    },
    how: {
      eyebrow: "كيف تعمل",
      title: "من وثيقة المعيار إلى ملف جاهز للمراجعة.",
      steps: [
        {
          n: "٠١",
          title: "ارفع المعيار",
          body: "استورد الإطار الذي تُراجَع عليه، وستحوّله عين إلى بنود مرقّمة يعمل عليها فريقك.",
        },
        {
          n: "٠٢",
          title: "أرفق الأدلة",
          body: "الملفات تُربط بالبنود عند رفعها، وكل ربط يستطيع شخص مراجعته قبل أن يُحتسب.",
        },
        {
          n: "٠٣",
          title: "عالج الفجوات",
          body: "حورس يرتّب الناقص ويصوغ الطلب أو الإجراء، مع مسؤول وموعد.",
        },
        {
          n: "٠٤",
          title: "ابقَ جاهزًا",
          body: "تُحتسب الجاهزية من جديد مع كل دليل يصل، فتأتي الزيارة لتؤكّد ما تعرفه مسبقًا.",
        },
      ],
    },
    horus: {
      eyebrow: "حورس",
      title: "حورس يقرأ الأدلة ليراجعها فريقك.",
      body: "المساعد يعمل داخل مساحة العمل، على ملفاتك، والإطار مفتوح أمامه. يقترح، والقرار لشخص.",
      points: [
        "كل إجابة تذكر البند والملف الذي جاءت منه.",
        "يصوغ طلب المتابعة ويحدّد المسؤول.",
        "لا يغيّر سجلًا دون أن يترك أثرًا في السجل.",
      ],
      chat: {
        who: "فريق الجودة",
        question: "ما الناقص في البند 6.3 من ISO 21001 قبل مراجعتنا؟",
        answer:
          "ثلاث فجوات: وثيقة مطابقة المناهج حرجة، ومواءمة معايير التقييم مرتفعة. الإجراءات جاهزة لموافقتك.",
        meta: "٣ بنود · استشهاد بملفين",
      },
    },
    compare: {
      eyebrow: "قبل وبعد",
      title: "نفس العمل، بلا مطاردة.",
      without: "بدون عين",
      with: "مع عين",
      rows: [
        ["مطابقة المعيار", "نسخ البنود في ملف يدوي وتحديثه باليد.", "البنود تُستورد مرة وتبقى محدّثة."],
        ["جمع الأدلة", "مجلدات بريد ومشاركات ومرفقات ناقصة.", "كل ملف مربوط ببند وقابل للتتبّع."],
        ["اكتشاف الفجوات", "تظهر في الأسبوعين الأخيرين قبل الزيارة.", "تظهر في الأسبوع الذي يصل فيه الدليل."],
        ["التحضير للزيارة", "عرض تقديمي وطباعات ومكالمات في اللحظة الأخيرة.", "تقرير جاهزية يُصدَّر عند الطلب."],
        ["التقرير للإدارة", "أرقام تُعاد يدويًا لكل لجنة.", "أرقام حيّة بحسب البرنامج أو الإطار."],
      ],
    },
    security: {
      eyebrow: "الأمان",
      title: "الأدلة تبقى مع من تخصّه.",
      items: [
        ["عزل الأدلة", "ملفات كل مؤسسة منفصلة عند التخزين، لا مفلترة في الواجهة فقط."],
        ["التشفير", "تشفير أثناء النقل وأثناء التخزين، مع تدوير للمفاتيح وفق جدول."],
        ["صلاحيات حسب الدور", "العميد والمنسّق والمراجع يرى نطاقه فقط."],
        ["سجل تدقيق", "كل رفع وربط وتعديل مسجّل بمن وماذا ومتى."],
      ],
    },
    plans: {
      eyebrow: "الخطط",
      title: "ابدأ ببرنامج واحد، وامتدّ إلى المؤسسة كلها.",
      body: "السعر يُحدَّد مع المؤسسة لأنه يعتمد على عدد البرامج والأطر. التجربة تبدأ ببرنامج واحد وإطار واحد.",
      items: [
        {
          name: "تجربة",
          for: "برنامج واحد وإطار واحد",
          points: ["حتى ٣ مستخدمين", "مستودع الأدلة والربط", "تحليل الفجوات وحزمة المراجعة", "التهيئة على وثيقة إطارك"],
          cta: "اطلب عرضًا",
        },
        {
          name: "مؤسسة",
          for: "كل كلية وكل إطار",
          points: ["برامج غير محدودة", "حورس على كل الأطر", "صلاحيات لكل كلية وبرنامج", "تقرير جاهزية ربع سنوي"],
          cta: "اطلب عرضًا",
          featured: "معظم المؤسسات تبدأ من هنا",
        },
        {
          name: "مجموعة",
          for: "الجامعات والوزارات",
          points: ["أكثر من مؤسسة", "مقارنات بين المؤسسات", "دخول موحّد", "دعم مخصّص"],
          cta: "تواصل معنا",
        },
      ],
    },
    faq: {
      eyebrow: "أسئلة",
      title: "ما يسأله مكاتب الجودة أولًا.",
      items: [
        ["ما الأطر التي تدعمها عين؟", "ISO 21001 وNAQAAE وNCAAA وABET وEFQM وWSCUC والأطر المؤسسية التي ترفعها بنفسك. أي معيار مكتوب كبنود أو معايير يمكن استيراده."],
        ["هل علينا نقل ملفاتنا؟", "لا. ترفع الملفات التي تحتفظ بها أصلًا، وتربطها عين بالبنود، وتبقى النسخ الأصلية في مكانها."],
        ["كيف يقرّر حورس أن بندًا مغطّى؟", "يقرأ الأدلة المرفوعة مقابل البند ويقترح مطابقة مع الملف والصفحة التي جاء منها. شخص يؤكّد، والتأكيد يُسجَّل."],
        ["هل نحافظ على عملية المراجعة الحالية؟", "نعم. عين تُخرج صورة الجاهزية وحزمة المراجعة، واللجنة تجتمع وتراجع وتعتمد كما تفعل اليوم."],
        ["من يرى أدلة الكلية؟", "فقط الأدوار التي تمنحها الصلاحية. الأدلة معزولة لكل مؤسسة، والصلاحية محدّدة بالكلية والبرنامج."],
        ["كم يستغرق البدء؟", "التجربة عادة تكون جاهزة في أسبوعين: إطار مستورد، وأدلة برنامج واحد مرفوعة، وأول صورة جاهزية أمام المنسّق."],
      ],
    },
    closing: {
      title: "كن جاهزًا قبل الزيارة، لا في أسبوعها.",
      body: "أرسل لنا الإطار الذي تُراجَع عليه، ونعرض عليك مساحة العمل ببنودك أنت.",
      primary: "اطلب عرضًا",
      secondary: "أنشئ حسابًا",
    },
    footer: {
      line: "برمجيات ضمان الجودة للجامعات والكليات.",
      columns: [
        { title: "المنصّة", links: ["مساحة العمل", "حورس", "المعايير", "الأمان"] },
        { title: "الشركة", links: ["من نحن", "تواصل", "الأسعار", "الأسئلة"] },
        { title: "قانوني", links: ["الخصوصية", "الشروط", "سياسة الأمان"] },
      ],
      rights: "© ٢٠٢٦ عين. جميع الحقوق محفوظة.",
      built: "بُنيت بواسطة Thinker",
    },
  },
}

export type Copy = (typeof copy)["en"]
