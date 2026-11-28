// Arabic text for the whole page. Loaded before js/ui.js and js/i18n.js.
//
// Keys used in the HTML (data-i18n and data-i18n-attr) have their English
// in index.html. Keys used in scripts have their English as the second
// argument to UI.t() where they are used. A key missing here falls back to
// that English, so a gap shows English rather than breaking anything.
//
// Placeholders in braces, like {name}, are filled in by UI.t(). Numbers
// passed in are already in Arabic-Indic digits (UI.number). Numbers written
// in the text itself use Arabic-Indic digits too.
//
// Kept as a .js file rather than .json for the same reason as js/data.js:
// fetching local JSON is blocked when the page is opened from disk.

const STRINGS_AR = {
  // ---------- Page ----------
  "meta.title": "عاصم عسيري | طالب هندسة برمجيات",
  "skip": "انتقل إلى المحتوى",
  "wordmark": "عاصم",
  "common.refresh": "تحديث",
  "common.retry": "حاول مرة أخرى",
  "common.fullStop": ".",
  "common.comma": "، ",

  // ---------- Header ----------
  "nav.label": "التنقل الرئيسي",
  "nav.about": "نبذة",
  "nav.skills": "المهارات",
  "nav.projects": "المشاريع",
  "nav.contact": "تواصل",
  "lang.switch": "عرض الصفحة بالإنجليزية",
  "lang.on": "تم التبديل إلى العربية.",
  "lang.notSaved": "تم التبديل إلى العربية، لكن تعذّر حفظ اختيارك لأن متصفحك يمنع التخزين، لذلك ستعود الصفحة إلى لغتها الأولى عند إعادة التحميل.",
  "theme.toLight": "التبديل إلى الوضع الفاتح",
  "theme.toDark": "التبديل إلى الوضع الداكن",
  "theme.lightOn": "تم تفعيل الوضع الفاتح.",
  "theme.darkOn": "تم تفعيل الوضع الداكن.",
  "theme.notSaved": "تعذّر حفظه لأن متصفحك يمنع التخزين، لذلك سيعود عند إعادة التحميل.",

  // ---------- Hero ----------
  "hero.welcome": "، أهلًا بك في معرض أعمالي",
  "greeting.morning": "صباح الخير",
  "greeting.afternoon": "طاب يومك",
  "greeting.evening": "مساء الخير",
  "visitor.label": "اسمك",
  "visitor.save": "حفظ",
  "visitor.not": "لست",
  "visitor.question": "؟",
  "visitor.clear": "مسح الاسم",
  "visitor.empty": "يرجى كتابة اسمك.",
  "visitor.long": "اجعل الاسم {max} حرفًا أو أقل (عدد أحرفه الآن {count}).",
  "visitor.saved": "تم الحفظ. أهلًا {name}.",
  "visitor.notSaved": "أهلًا {name}. متصفحك يمنع التخزين، لذلك لن نتذكر اسمك بعد هذه الزيارة.",
  "visitor.cleared": "تم مسح الاسم.",
  "visitor.notCleared": "تم مسح الاسم لهذه الزيارة، لكن متصفحك يمنع التخزين، لذلك قد يعود الاسم المحفوظ بعد إعادة التحميل.",
  "hero.title": "أبني الأشياء، ثم أكتشف الباقي.",
  "hero.intro": "أنا طالب هندسة برمجيات في جامعة الملك فهد للبترول والمعادن (دفعة ٢٠٢٧)، أركّز على الذكاء الاصطناعي الوكيلي وتطوير الويب المتكامل، ولدي خبرة عملية في بناء منتجات الذكاء الاصطناعي وتطوير الألعاب ومشاريع البيانات.",
  "hero.outside": "خارج الدراسة أمارس التصميم الجرافيكي والتصوير، وأساهم في إدارة نادي الحاسب في الجامعة، حيث نظّمت أكثر من ٣٥ فعالية في الذكاء الاصطناعي وهندسة البرمجيات والتقنية المالية والأمن السيبراني لأكثر من ٢٬٥٠٠ حاضر.",
  "hero.viewProjects": "استعرض المشاريع",
  "hero.cv": "تحميل السيرة الذاتية",
  "hero.contact": "تواصل معي",
  "hero.photoAlt": "عاصم عسيري بثوب أبيض وبطاقة فعالية، يعمل على حاسوب محمول على طاولة مشتركة، وخلفه مشاركون آخرون وشاشة عرض",

  // ---------- Skills ----------
  "skills.number": "٠١",
  "skills.languages": "لغات البرمجة",
  "skills.frameworks": "أطر العمل والمحركات",
  "skills.ai": "الذكاء الاصطناعي وتعلّم الآلة",
  "skills.aiList": "تعلّم الآلة · التعلّم العميق · الشبكات العصبية · الذكاء الاصطناعي الوكيلي · هندسة الأوامر",
  "skills.design": "التصميم",
  "skills.tools": "الأدوات",

  // ---------- Projects ----------
  "projects.number": "٠٢",
  "projects.searchLabel": "ابحث في المشاريع",
  "projects.searchPlaceholder": "ابحث في المشاريع أو التقنيات",
  "projects.clearSearch": "مسح البحث",
  "projects.sort": "الترتيب",
  "projects.sortFeatured": "المميّزة",
  "projects.sortNewest": "الأحدث",
  "projects.sortAlpha": "أبجديًا",
  "projects.filterLabel": "تصفية المشاريع حسب المجال",
  "projects.reset": "عرض كل المشاريع",
  "projects.tech": "التقنيات",
  "projects.count": "المشاريع المعروضة: {shown} من {total}",
  "projects.noMatch": "لا توجد مشاريع تطابق «{query}».",
  "projects.noMatchIn": "لا توجد مشاريع تطابق «{query}» في {topic}.",
  "projects.noneYet": "لا توجد مشاريع بعد.",
  "projects.noneIn": "لا توجد مشاريع في {topic} بعد.",
  "projects.missing": "تعذّر تحميل قائمة المشاريع. يرجى تحديث الصفحة. إن تكرر ذلك، فسيرتي الذاتية تتضمن أهم المشاريع.",
  "projects.none": "لا توجد مشاريع لعرضها الآن. يرجى العودة لاحقًا.",
  "topic.All": "الكل",
  "topic.AI": "ذكاء اصطناعي",
  "topic.Web": "ويب",
  "topic.Hackathon": "هاكاثون",
  "topic.Games": "ألعاب",

  // ---------- GitHub ----------
  "github.number": "٠٣",
  "github.loading": "جارٍ تحميل المستودعات من GitHub…",
  "github.errorTitle": "تعذّر تحميل مستودعاتي على GitHub",
  "github.noteBefore": "تُجلب من واجهة",
  "github.noteAfter": "العامة، وتُحفظ في متصفحك لمدة ١٠ دقائق.",
  "github.profile": "زر حسابي على GitHub",
  "github.count": "المستودعات العامة: {count}",
  "github.empty": "لا توجد مستودعات عامة في هذا الحساب بعد.",
  "github.fork": "نسخة متفرعة",
  "github.noDescription": "لا يوجد وصف على GitHub.",
  "github.stars": "النجوم: {count}",
  "github.updated": "آخر تحديث {when}",
  "github.justNow": "الآن",
  "github.live": "مباشرة من GitHub، تم التحقق الآن.",
  // {when} comes from Intl.RelativeTimeFormat and already says "ago"
  // ("قبل ساعتين"), so no "منذ" here.
  "github.savedCopy": "نسخة محفوظة {when}.",
  "github.pressRefresh": "اضغط «تحديث» للتحقق من GitHub مرة أخرى.",
  "github.notUpdated": "تعذّر تحديثها:",
  "github.offline": "جهازك غير متصل بالإنترنت. اتصل بالإنترنت ثم حاول مرة أخرى.",
  "github.timeout": "استغرق GitHub أكثر من ٨ ثوانٍ للرد. حاول مرة أخرى بعد قليل.",
  "github.network": "تعذّر الوصول إلى GitHub. تحقق من اتصالك، فقد تكون هناك أداة تصفية في الشبكة تحجبه.",
  "github.ratelimit": "يسمح GitHub بـ ٦٠ طلبًا في الساعة من الشبكة الواحدة دون تسجيل الدخول، وقد بلغت هذا الحد.",
  "github.notfound": "تعذّر العثور على حساب GitHub.",
  "github.http": "حدثت مشكلة لدى GitHub. حاول مرة أخرى بعد قليل.",
  "github.data": "أرسل GitHub ردًا لا تستطيع هذه الصفحة قراءته.",
  "github.retryAt": "حاول مرة أخرى بعد الساعة {time}.",
  "github.retrySoon": "حاول مرة أخرى بعد بضع دقائق.",

  // ---------- Today ----------
  "today.number": "٠٤",
  "today.title": "اليوم",
  "today.loading": "جارٍ تحويل تاريخ اليوم…",
  "today.errorTitle": "تعذّر تحميل التاريخ الهجري لليوم",
  "today.noteBefore": "يُحوَّل مباشرة من تاريخ جهازك عبر واجهة",
  "today.noteAfter": "البرمجية العامة المجانية.",
  "hijri.offline": "جهازك غير متصل بالإنترنت. اتصل بالإنترنت ثم حاول مرة أخرى.",
  "hijri.timeout": "استغرقت خدمة التاريخ أكثر من ٨ ثوانٍ للرد. قد تكون مشغولة، فحاول مرة أخرى بعد قليل.",
  "hijri.network": "تعذّر الوصول إلى خدمة التاريخ. تحقق من اتصالك، فقد تكون هناك أداة تصفية في الشبكة تحجبها.",
  "hijri.http": "حدثت مشكلة لدى خدمة التاريخ. حاول مرة أخرى بعد قليل.",
  "hijri.data": "أرسلت خدمة التاريخ ردًا لا تستطيع هذه الصفحة قراءته، لذلك لم يُعرض أي تاريخ.",

  // ---------- Contact ----------
  "contact.number": "٠٥",
  "contact.intro": "لديك مشروع أو فكرة، أو تريد أن تلقي التحية فقط؟ أرسل رسالة، أو راسلني مباشرة.",
  "contact.name": "الاسم",
  "contact.email": "البريد الإلكتروني",
  "contact.message": "الرسالة",
  "contact.send": "إرسال الرسالة",
  "contact.demoBefore": "هذا النموذج تجريبي في الواجهة فقط، لذلك لم يُرسل شيء. للتواصل معي راسلني على",
  "contact.demoAfter": "مباشرة.",
  "contact.nameEmpty": "يرجى كتابة اسمك.",
  "contact.emailEmpty": "يرجى كتابة بريدك الإلكتروني.",
  "contact.emailInvalid": "لا يبدو هذا بريدًا إلكترونيًا. تأكد أنه يحتوي على @ ونطاق، مثل name@example.com.",
  "contact.messageEmpty": "يرجى كتابة رسالة.",
  "contact.messageShort": "يجب ألا تقل الرسالة عن {min} أحرف (عدد أحرفها الآن {count}).",
  "contact.fixOne": "يوجد حقل واحد يحتاج إلى تصحيح.",
  "contact.fixMany": "الحقول التي تحتاج إلى تصحيح: {count}",
  "contact.thanks": "شكرًا يا {name}.",

  // ---------- Footer ----------
  "footer.copyright": "© ٢٠٢٦ عاصم عسيري",
  "footer.timer": "الوقت في هذه الصفحة:",
  "footer.course": "SWE 363، الواجب الرابع",
  "timer.h": " س",
  "timer.m": " د",
  "timer.s": " ث"
};
