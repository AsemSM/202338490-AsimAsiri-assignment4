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
// Wording follows the Microsoft Arabic localization style guide: "تعذّر"
// for "could not", the plain imperative for instructions (not "قم بـ"),
// the verbal noun for buttons, no word-for-word translation, the dual for
// two of something, and the Arabic comma and question mark.
//
// Kept as a .js file rather than .json for the same reason as js/data.js:
// fetching local JSON is blocked when the page is opened from disk.

const STRINGS_AR = {
  // ---------- Page ----------
  "meta.title": "عاصم عسيري | طالب هندسة برمجيات",
  "skip": "تخطَّ إلى المحتوى",
  "wordmark": "عاصم",
  "common.refresh": "تحديث",
  "common.retry": "إعادة المحاولة",
  "common.fullStop": ".",

  // ---------- Header ----------
  "nav.label": "القائمة الرئيسية",
  "nav.about": "نبذة عني",
  "nav.skills": "المهارات",
  "nav.projects": "المشاريع",
  "nav.contact": "التواصل",
  "lang.switch": "عرض الصفحة بالإنجليزية",
  "lang.on": "الصفحة الآن بالعربية.",
  "lang.notSaved": "الصفحة الآن بالعربية، لكن المتصفح يمنع حفظ هذا الاختيار، لذا سيُلغى عند إعادة تحميل الصفحة.",
  "theme.toLight": "التبديل إلى الوضع الفاتح",
  "theme.toDark": "التبديل إلى الوضع الداكن",
  "theme.lightOn": "الوضع الفاتح مفعّل.",
  "theme.darkOn": "الوضع الداكن مفعّل.",
  "theme.notSaved": "المتصفح يمنع حفظ هذا الاختيار، لذا سيُلغى عند إعادة تحميل الصفحة.",

  // ---------- Hero ----------
  "greeting.morning": "صباح الخير",
  "greeting.afternoon": "طاب يومك",
  "greeting.evening": "مساء الخير",
  "greeting.withName": "{hello} يا {name}",
  "hero.welcome": "، وأهلًا بك في موقعي",
  "visitor.label": "اسمك",
  "visitor.save": "حفظ",
  "visitor.not": "لست",
  "visitor.question": "؟",
  "visitor.clear": "مسح الاسم",
  "visitor.empty": "اكتب اسمك أولًا.",
  "visitor.long": "يجب ألا يزيد الاسم على {max} حرفًا، وعدد أحرفه الآن {count}.",
  "visitor.saved": "أهلًا يا {name}، حُفظ اسمك.",
  "visitor.notSaved": "أهلًا يا {name}. المتصفح يمنع التخزين، لذا لن يُحفظ اسمك بعد هذه الزيارة.",
  "visitor.cleared": "مُسح الاسم.",
  "visitor.notCleared": "مُسح الاسم من هذه الزيارة، لكن المتصفح يمنع التخزين، لذا قد يظهر الاسم المحفوظ مجددًا بعد إعادة تحميل الصفحة.",
  "hero.title": "أبني أولًا، وأتعلّم الباقي في الطريق.",
  "hero.intro": "أنا طالب هندسة برمجيات في جامعة الملك فهد للبترول والمعادن، وأتخرج عام ٢٠٢٧. أهتم بوكلاء الذكاء الاصطناعي وتطوير تطبيقات الويب بواجهتيها الأمامية والخلفية، وعملت على منتجات تعتمد على الذكاء الاصطناعي، وعلى ألعاب ومشاريع بيانات.",
  "hero.outside": "خارج الدراسة أمارس التصميم الجرافيكي والتصوير. وأشارك في إدارة نادي الحاسب الآلي في الجامعة، ونظّمت فيه أكثر من ٣٥ فعالية في الذكاء الاصطناعي وهندسة البرمجيات والتقنية المالية والأمن السيبراني، حضرها أكثر من ٢٬٥٠٠ شخص.",
  "hero.viewProjects": "عرض المشاريع",
  "hero.cv": "تنزيل السيرة الذاتية",
  "hero.contact": "تواصل معي",
  "hero.photoAlt": "عاصم عسيري بثوب أبيض وبطاقة تعريف معلّقة على صدره، يعمل على حاسوب محمول إلى طاولة مشتركة، وخلفه مشاركون آخرون وشاشة عرض",

  // ---------- Skills ----------
  "skills.number": "٠١",
  "skills.languages": "لغات البرمجة",
  "skills.frameworks": "أطر العمل ومحركات الألعاب",
  "skills.ai": "الذكاء الاصطناعي وتعلّم الآلة",
  "skills.aiList": "تعلّم الآلة · التعلّم العميق · الشبكات العصبية · وكلاء الذكاء الاصطناعي · هندسة الأوامر",
  "skills.design": "التصميم",
  "skills.tools": "الأدوات",

  // ---------- Projects ----------
  "projects.number": "٠٢",
  "projects.searchLabel": "البحث في المشاريع",
  "projects.searchPlaceholder": "ابحث باسم المشروع أو التقنية",
  "projects.clearSearch": "مسح البحث",
  "projects.sort": "ترتيب حسب",
  "projects.sortFeatured": "الأبرز",
  "projects.sortNewest": "الأحدث",
  "projects.sortAlpha": "أبجديًا",
  "projects.filterLabel": "تصفية المشاريع حسب المجال",
  "projects.reset": "عرض جميع المشاريع",
  "projects.tech": "التقنيات المستخدمة",
  "projects.count": "المشاريع المعروضة: {shown} من {total}",
  "projects.noMatch": "لا توجد مشاريع تطابق «{query}».",
  "projects.noMatchIn": "لا توجد مشاريع في مجال «{topic}» تطابق «{query}».",
  "projects.noneYet": "لا توجد مشاريع حتى الآن.",
  "projects.noneIn": "لا توجد مشاريع في مجال «{topic}» حتى الآن.",
  "projects.missing": "تعذّر تحميل قائمة المشاريع. أعد تحميل الصفحة، وإذا تكررت المشكلة فستجد أهم مشاريعي في سيرتي الذاتية.",
  "projects.none": "لا توجد مشاريع لعرضها حاليًا.",
  "topic.All": "الكل",
  "topic.AI": "الذكاء الاصطناعي",
  "topic.Web": "الويب",
  "topic.Hackathon": "الهاكاثونات",
  "topic.Games": "الألعاب",

  // ---------- GitHub ----------
  "github.number": "٠٣",
  "github.loading": "جارٍ تحميل المستودعات من GitHub…",
  "github.errorTitle": "تعذّر تحميل مستودعاتي من GitHub",
  "github.noteBefore": "تأتي القائمة من واجهة",
  "github.noteAfter": "العامة، وتُحفظ في متصفحك مدة ١٠ دقائق.",
  "github.profile": "زُر حسابي على GitHub",
  "github.count": "المستودعات العامة: {count}",
  "github.empty": "لا توجد مستودعات عامة في هذا الحساب حتى الآن.",
  "github.fork": "نسخة متفرّعة",
  "github.noDescription": "لا يوجد وصف لهذا المستودع.",
  "github.stars": "النجوم: {count}",
  "github.updated": "آخر تحديث {when}",
  "github.justNow": "قبل لحظات",
  "github.live": "حُمّلت القائمة من GitHub قبل لحظات.",
  // {when} comes from Intl.RelativeTimeFormat and already says "ago"
  // ("قبل ساعتين"), so no "منذ" here.
  "github.savedCopy": "هذه نسخة محفوظة {when}.",
  "github.pressRefresh": "لجلب أحدث نسخة، اضغط «تحديث».",
  "github.notUpdated": "تعذّر تحديثها للسبب التالي:",
  "github.offline": "جهازك غير متصل بالإنترنت. اتصل بالإنترنت، ثم أعد المحاولة.",
  "github.timeout": "لم يردّ GitHub خلال ٨ ثوانٍ. أعد المحاولة بعد قليل.",
  "github.network": "تعذّر الوصول إلى GitHub. تحقّق من اتصالك بالإنترنت، فإن كان يعمل فقد تكون الشبكة تحجب الموقع.",
  "github.ratelimit": "بلغت هذه الشبكة الحد الذي يسمح به GitHub للزوار غير المسجّلين، وهو ٦٠ طلبًا في الساعة.",
  "github.notfound": "تعذّر العثور على حساب GitHub.",
  "github.http": "حدثت مشكلة في خوادم GitHub. أعد المحاولة بعد قليل.",
  "github.data": "وصل من GitHub ردّ غير متوقع تعذّرت قراءته.",
  "github.retryAt": "أعد المحاولة بعد الساعة {time}.",
  "github.retrySoon": "أعد المحاولة بعد بضع دقائق.",

  // ---------- Today ----------
  "today.number": "٠٤",
  "today.title": "اليوم",
  "today.loading": "جارٍ تحويل تاريخ اليوم…",
  "today.errorTitle": "تعذّر عرض التاريخ الهجري لهذا اليوم",
  "today.noteBefore": "يُحوَّل تاريخ جهازك إلى الهجري عبر واجهة",
  "today.noteAfter": "البرمجية العامة المجانية.",
  "hijri.offline": "جهازك غير متصل بالإنترنت. اتصل بالإنترنت، ثم أعد المحاولة.",
  "hijri.timeout": "لم تردّ خدمة التاريخ خلال ٨ ثوانٍ، وقد تكون مشغولة. أعد المحاولة بعد قليل.",
  "hijri.network": "تعذّر الوصول إلى خدمة التاريخ. تحقّق من اتصالك بالإنترنت، فإن كان يعمل فقد تكون الشبكة تحجب الخدمة.",
  "hijri.http": "حدثت مشكلة في خدمة التاريخ. أعد المحاولة بعد قليل.",
  "hijri.data": "وصل من خدمة التاريخ ردّ غير متوقع، لذا لم يُعرض التاريخ.",

  // ---------- Contact ----------
  "contact.number": "٠٥",
  "contact.intro": "إن كان لديك سؤال أو فكرة مشروع، فراسلني على بريدي الإلكتروني.",
  "contact.name": "الاسم",
  "contact.email": "البريد الإلكتروني",
  "contact.message": "الرسالة",
  "contact.send": "إرسال الرسالة",
  "contact.demoBefore": "هذا النموذج للعرض فقط، لذا لم تُرسل رسالتك. للتواصل معي، راسلني على",
  "contact.demoAfter": ".",
  "contact.nameEmpty": "اكتب اسمك.",
  "contact.emailEmpty": "اكتب بريدك الإلكتروني.",
  "contact.emailInvalid": "صيغة البريد الإلكتروني غير صحيحة. اكتبه بهذا الشكل: name@example.com",
  "contact.messageEmpty": "اكتب رسالتك.",
  "contact.messageShort": "يجب ألا تقل الرسالة عن {min} أحرف، وعدد أحرفها الآن {count}.",
  "contact.fixOne": "حقل واحد يحتاج إلى تصحيح.",
  "contact.fixTwo": "حقلان يحتاجان إلى تصحيح.",
  "contact.fixMany": "{count} حقول تحتاج إلى تصحيح.",
  "contact.thanks": "شكرًا يا {name}.",

  // ---------- Footer ----------
  "footer.copyright": "© ٢٠٢٦ عاصم عسيري",
  "footer.timer": "مدة بقائك في الصفحة:",
  "footer.course": "مقرر SWE 363، الواجب الرابع",
  "timer.h": " س",
  "timer.m": " د",
  "timer.s": " ث"
};
