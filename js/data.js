// Project data. Loaded first: js/projects.js reads PROJECTS and
// PROJECT_TOPICS to build the cards and the filter buttons.
// Kept as a .js file rather than .json because fetching local JSON is blocked
// when the page is opened straight from disk (file://).
//
// The array order is the "Featured" sort order.
//
// Fields
//   id          unique, stable key
//   name        project name shown as the card heading
//   nameNative  optional name in its original language, with its lang code
//   year        year of the event or work, used by the "Newest" sort
//   event       where it was built or shown, shown before the result
//   result      placement or status
//   description one or two short sentences
//   tags        technologies used, shown as chips and searched
//   topics      filter groups, each one must be listed in PROJECT_TOPICS
//   ar          optional Arabic for event, result and description, used
//               when the page is in Arabic; a missing field shows English

// Filter buttons appear in this order, after "All".
const PROJECT_TOPICS = ["AI", "Web", "Hackathon", "Games"];

const PROJECTS = [
  {
    id: "bayn",
    name: "Bayn",
    year: 2026,
    event: "MASAR",
    result: "Final phase, top 60 of 6,000",
    description:
      "A B2B platform for requesting quotes. A business owner describes, in their own " +
      "words, what they need to fit out a space. The platform turns that into structured " +
      "specs, finds verified suppliers, and returns one comparison table, so the owner " +
      "doesn't have to chase quotes one by one.",
    tags: ["React", "TypeScript", "Tailwind", "Zod", "Gemini Flash", "Wathq API"],
    topics: ["AI", "Web"],
    ar: {
      event: "مسار",
      result: "المرحلة النهائية، ضمن أفضل ٦٠ من أصل ٦٬٠٠٠",
      description: "منصة لطلب عروض الأسعار بين المنشآت. يكتب صاحب المنشأة بأسلوبه ما يحتاجه لتجهيز مكانه، فتحوّل المنصة طلبه إلى مواصفات واضحة، وتختار له موردين موثّقين، ثم تعرض العروض في جدول مقارنة واحد، فلا يحتاج إلى ملاحقة الموردين بنفسه."
    }
  },
  {
    id: "tahseel",
    name: "Tahseel",
    year: 2026,
    event: "VentureX",
    result: "Finalist, top 20 of 1,600+",
    description: "A prototype built on Google OR-Tools, an optimization library. It reached the VentureX final.",
    tags: ["Google OR-Tools"],
    topics: ["AI", "Web", "Hackathon"],
    ar: {
      event: "VentureX",
      result: "التأهل للنهائيات، ضمن أفضل ٢٠ من أكثر من ١٬٦٠٠",
      description: "نموذج أولي يعتمد على Google OR-Tools، وهي مكتبة لحل مسائل التحسين، ووصل إلى نهائيات VentureX."
    }
  },
  {
    id: "nahj",
    name: "Nahj",
    year: 2026,
    event: "Farq Hackathon",
    result: "Finalist, top 20 of 650+",
    description: "A prototype built on UniTime, an open source system for university timetables. It reached the Farq Hackathon final.",
    tags: ["UniTime"],
    topics: ["AI", "Web", "Hackathon"],
    ar: {
      event: "هاكاثون فرق",
      result: "التأهل للنهائيات، ضمن أفضل ٢٠ من أكثر من ٦٥٠",
      description: "نموذج أولي يعتمد على UniTime، وهو نظام مفتوح المصدر لإعداد الجداول الدراسية في الجامعات، ووصل إلى نهائيات هاكاثون فرق."
    }
  },
  {
    id: "rasd",
    name: "RASD",
    nameNative: { text: "رصد", lang: "ar" },
    year: 2026,
    event: "Sharqiyah Province Hackathon",
    result: "1st place",
    description:
      "A dashboard that collects complaints about government services, classifies each " +
      "one against 6 standard performance indicators, and flags high-risk issues before " +
      "they escalate. It has a live heatmap of complaints, a ranking of ministries, and " +
      "a root-cause breakdown for each issue.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Leaflet"],
    topics: ["AI", "Web", "Hackathon"],
    ar: {
      event: "هاكاثون المنطقة الشرقية",
      result: "المركز الأول",
      description: "لوحة معلومات تجمع الشكاوى المقدَّمة على الخدمات الحكومية، وتصنّف كل شكوى وفق ٦ مؤشرات أداء معيارية، وتنبّه إلى القضايا عالية الخطورة قبل تفاقمها. وتعرض خريطة حرارية للشكاوى فور ورودها، وترتيبًا للوزارات، وتحليلًا لأسباب كل قضية."
    }
  },
  {
    id: "ai-file-manager",
    name: "AI File Manager",
    year: 2026,
    event: "Personal project",
    result: "In progress",
    description: "A desktop file manager that uses the Claude API for its AI features. I'm still building it.",
    tags: ["Electron", "React", "Node.js", "Claude API"],
    topics: ["AI"],
    ar: {
      event: "مشروع شخصي",
      result: "قيد التطوير",
      description: "مدير ملفات لسطح المكتب يستخدم Claude API لتقديم مزايا الذكاء الاصطناعي، وما زلت أعمل عليه."
    }
  },
  {
    id: "swarm-satellite-tracking",
    name: "Swarm Satellite Tracking",
    year: 2026,
    event: "OAG Hackathon",
    result: "2nd place",
    description: "A hackathon prototype that uses swarm AI to track satellites.",
    tags: ["AI", "Python", "JavaScript"],
    topics: ["AI", "Hackathon"],
    ar: {
      event: "هاكاثون OAG",
      result: "المركز الثاني",
      description: "نموذج أولي بُني في هاكاثون، ويستخدم ذكاء السرب لتتبّع الأقمار الصناعية."
    }
  },
  {
    id: "qattapay",
    name: "QattaPay",
    year: 2025,
    event: "Streamathon",
    result: "Live demo to judges",
    description: "A group payment system built on the Stream API and demoed live to the judges.",
    tags: ["JavaScript", "Stream API", "Node.js"],
    topics: ["Web", "Hackathon"],
    ar: {
      event: "Streamathon",
      result: "عرض مباشر أمام لجنة التحكيم",
      description: "نظام للدفع الجماعي مبني على Stream API، وعُرض مباشرة أمام لجنة التحكيم."
    }
  },
  {
    id: "verdant",
    name: "Verdant",
    year: 2025,
    event: "Saudi game developer expo",
    result: "Presented",
    description:
      "A task-based survival game made in PICO-8 with Lua. It is now being ported to " +
      "Unity for release on Steam.",
    tags: ["PICO-8", "Lua", "Unity"],
    topics: ["Games"],
    ar: {
      event: "معرض مطوري الألعاب السعودي",
      result: "عُرضت في المعرض",
      description: "لعبة بقاء قائمة على المهام، صُنعت في PICO-8 بلغة Lua، ويجري الآن نقلها إلى Unity لإصدارها على Steam."
    }
  },
  {
    id: "abra-ca-burger",
    name: "Abra-Ca-Burger",
    year: 2026,
    event: "ByteVectors internship",
    result: "Game mechanics lead",
    description: "A game built in Godot during my internship at ByteVectors, where I led the work on the game mechanics.",
    tags: ["Godot", "GDScript"],
    topics: ["Games"],
    ar: {
      event: "التدريب في ByteVectors",
      result: "قائد تطوير آليات اللعب",
      description: "لعبة طُوّرت بمحرك Godot خلال تدريبي في ByteVectors، وتولّيت فيها قيادة تطوير آليات اللعب."
    }
  }
];
