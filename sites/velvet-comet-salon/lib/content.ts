import brief from "@/brief.json";

export type Lang = "en" | "ar";

const DAY_AR: Record<string, string> = {
  Monday: "الاثنين",
  Tuesday: "الثلاثاء",
  Wednesday: "الأربعاء",
  Thursday: "الخميس",
  Friday: "الجمعة",
  Saturday: "السبت",
  Sunday: "الأحد",
};

export const dayName = (day: string, lang: Lang) => (lang === "ar" ? DAY_AR[day] ?? day : day);

export const hoursText = (hours: string, lang: Lang) =>
  lang === "ar"
    ? "من " + hours.replace(" to ", " إلى ").replace(/AM/g, "صباحًا").replace(/PM/g, "مساءً")
    : hours;

const n = brief.rating.count;
const score = brief.rating.value.toFixed(1);

export const COPY = {
  en: {
    name: brief.name,
    nameTop: "Velvet Comet",
    nameBottom: "Beauty Salon",
    skip: "Skip to content",
    navLabel: "Page sections",
    nav: { about: "About", hours: "Hours", find: "Find us", contact: "Contact" },
    toggle: "العربية",
    toggleLabel: "العربية – switch to Arabic",
    intro: "A beauty salon in the heart of Muscat.",
    call: "Call the salon",
    whatsapp: "Message on WhatsApp",
    directions: "Get directions",
    ratingLabel: "Sample rating",
    reviews: `${n} reviews`,
    ratingAria: `Sample rating: ${score} out of 5, from ${n} reviews`,
    ratingNote: "Sample figure for this demo.",
    today: "Today’s hours",
    everyDayShort: "Open seven days a week",
    seeWeek: "See the whole week",
    aboutTitle: "Drop in to Velvet Comet",
    aboutBody:
      "Velvet Comet Beauty Salon is a beauty salon in Muscat. Come by during opening hours, or get in touch first if you have a question.",
    askTitle: "Have a question before you visit?",
    askBody: "Ring the salon, or send a message on WhatsApp.",
    hoursTitle: "Opening hours",
    hoursCaption: "Opening hours for each day of the week",
    dayHead: "Day",
    timeHead: "Hours",
    todayTag: "Today",
    weekendTitle: "Friday and Saturday",
    weekendBody: "Doors open an hour later, at 10\u00a0AM.",
    findTitle: "Find us in Muscat",
    addressLabel: "Address",
    address: brief.address,
    landmark: "Look for the striped pole by the door.",
    mapTitle: `Map showing the location of ${brief.name}`,
    openMaps: "Open in Google Maps",
    contactTitle: "See you in Muscat",
    phoneLabel: "Phone",
    footerHours: "Open every day until 9:30 PM.",
    backTop: "Back to top",
  },
  ar: {
    name: "صالون فيلفت كوميت للتجميل",
    nameTop: "فيلفت كوميت",
    nameBottom: "صالون تجميل",
    skip: "انتقل إلى المحتوى",
    navLabel: "أقسام الصفحة",
    nav: { about: "نبذة", hours: "المواعيد", find: "الموقع", contact: "تواصل" },
    toggle: "English",
    toggleLabel: "English – التبديل إلى الإنجليزية",
    intro: "صالون تجميل في قلب مسقط.",
    call: "اتصل بالصالون",
    whatsapp: "راسلنا على واتساب",
    directions: "الاتجاهات",
    ratingLabel: "تقييم تجريبي",
    reviews: `عدد المراجعات: ${n}`,
    ratingAria: `تقييم تجريبي: ‏${score} من 5، وعدد المراجعات ${n}`,
    ratingNote: "رقم تجريبي لهذا العرض.",
    today: "مواعيد اليوم",
    everyDayShort: "مفتوح طوال أيام الأسبوع",
    seeWeek: "مواعيد الأسبوع كاملة",
    aboutTitle: "تفضّل بزيارة فيلفت كوميت",
    aboutBody:
      "صالون فيلفت كوميت للتجميل يقع في مسقط. تفضّل بالزيارة خلال ساعات العمل، أو تواصل معنا أولاً إن كان لديك سؤال.",
    askTitle: "لديك سؤال قبل الزيارة؟",
    askBody: "اتصل بالصالون أو أرسل رسالة عبر واتساب.",
    hoursTitle: "ساعات العمل",
    hoursCaption: "ساعات العمل لكل يوم من أيام الأسبوع",
    dayHead: "اليوم",
    timeHead: "الساعات",
    todayTag: "اليوم",
    weekendTitle: "الجمعة والسبت",
    weekendBody: "تُفتح الأبواب متأخرة ساعة، عند 10\u00a0صباحًا.",
    findTitle: "موقعنا في مسقط",
    addressLabel: "العنوان",
    address: "عنوان تجريبي، مسقط، عُمان",
    landmark: "ابحث عن العمود المخطط بجانب الباب.",
    mapTitle: "خريطة توضّح موقع صالون فيلفت كوميت للتجميل",
    openMaps: "افتح في خرائط Google",
    contactTitle: "نراك في مسقط",
    phoneLabel: "الهاتف",
    footerHours: "مفتوح يوميًا حتى 9:30 مساءً.",
    backTop: "العودة إلى الأعلى",
  },
} as const;
