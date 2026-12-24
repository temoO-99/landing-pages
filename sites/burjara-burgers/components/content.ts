// All copy. Facts come only from brief.json; everything else is a generic invitation.
import brief from "@/brief.json";

export type Lang = "ar" | "en";

const DAYS_AR: Record<string, string> = {
  Monday: "الاثنين",
  Tuesday: "الثلاثاء",
  Wednesday: "الأربعاء",
  Thursday: "الخميس",
  Friday: "الجمعة",
  Saturday: "السبت",
  Sunday: "الأحد",
};

/** "12 PM" -> 12, "4 AM" -> 4 */
const to24 = (t: string) => {
  // Listing times may use a narrow no-break space before AM/PM.
  const [h, m] = t.trim().split(/\s+/);
  return (Number(h) % 12) + (m === "PM" ? 12 : 0);
};

export const HOURS = brief.openingHours.map(({ day, hours }) => {
  const [from, to] = hours.split(" to ");
  const open = to24(from);
  const close = to24(to);
  const arTime = (h: number) => `${h % 12 || 12} ${h >= 12 ? "ظهراً" : "فجراً"}`;
  return {
    day,
    open,
    close,
    label: {
      en: { day, hours: `${from} to ${to}` },
      ar: { day: DAYS_AR[day], hours: `من ${arTime(open)} إلى ${arTime(close)}` },
    },
  };
});

export const COPY = {
  ar: {
    skip: "تخطَّ إلى المحتوى",
    toggle: "English",
    toggleLabel: "Switch to English",
    navLabel: "أقسام الصفحة",
    nav: { about: "المكان", hours: "الأوقات", find: "الموقع", contact: "تواصل" },
    wordmark: "برجارا",
    branch: "برجر في جدة",
    lead: "مطعم برجر في جدة. حيّاك، تجد هنا أوقات العمل والطريق إلينا.",
    call: "اتصل بنا",
    whatsapp: "راسلنا على واتساب",
    directions: "افتح في خرائط Google",
    aboutTitle: "المكان",
    aboutBig: "إذا اشتهيت البرجر وأنت في جدة، فهذا عنوان تقصده.",
    aboutBody: [
      `${brief.name} مطعم برجر في مدينة جدة، المملكة العربية السعودية.`,
      "جمعنا لك هنا ما تحتاجه قبل الزيارة: أوقات العمل، وموقع المطعم على الخريطة، ورقم الهاتف. مرّ علينا متى ناسبك، أو اتصل قبل أن تخرج.",
    ],
    hoursTitle: "أوقات العمل",
    hoursBig: "الأبواب مفتوحة من الظهر حتى الرابعة فجراً.",
    hoursNote: "يوم الجمعة يبدأ العمل الساعة 1 ظهراً.",
    today: "اليوم",
    openNow: "مفتوح الآن حسب الأوقات المدرجة",
    closedNow: "مغلق الآن حسب الأوقات المدرجة",
    axis: ["12 ظهراً", "6 مساءً", "12 ليلاً", "6 صباحاً", "12 ظهراً"],
    ratingTitle: "التقييم",
    ratingBig: "تقييم تجريبي لهذا العرض.",
    ratingSource: "تقييم تجريبي",
    ratingCount: `من ${brief.rating.count} مراجعة`,
    ratingOutOf: `${brief.rating.value} من 5`,
    ratingWhen: "رقم تجريبي لهذا العرض.",
    findTitle: "الموقع",
    findBig: "الطريق إلى برجارا.",
    address: "عنوان تجريبي، جدة، المملكة العربية السعودية",
    mapTitle: `خريطة موقع ${brief.name}`,
    contactTitle: "تواصل",
    contactBig: "اتصل أو راسلنا قبل زيارتك.",
    phoneLabel: "الهاتف",
    waLabel: "واتساب",
    waText: "ابدأ محادثة",
    footer: "مطعم برجر في جدة",
    top: "العودة إلى الأعلى",
  },
  en: {
    skip: "Skip to content",
    toggle: "العربية",
    toggleLabel: "التبديل إلى العربية",
    navLabel: "Page sections",
    nav: { about: "The place", hours: "Hours", find: "Find us", contact: "Contact" },
    wordmark: "BURJARA",
    branch: "Burgers, Jeddah",
    lead: "A hamburger restaurant in Jeddah. Come by: this page shows you when to visit and how to get there.",
    call: "Call us",
    whatsapp: "Message on WhatsApp",
    directions: "Open in Google Maps",
    aboutTitle: "The place",
    aboutBig: "Craving a burger in Jeddah? Here is an address to head for.",
    aboutBody: [
      `${brief.name} is a hamburger restaurant in Jeddah, Saudi Arabia.`,
      "What you need before a visit is gathered here: opening hours, the spot on the map and the phone number. Drop in when it suits you, or call before you set out.",
    ],
    hoursTitle: "Opening hours",
    hoursBig: "Doors open from midday until 4 in the morning.",
    hoursNote: "On Friday, opening is at 1 PM.",
    today: "Today",
    openNow: "Open now, going by the listed hours",
    closedNow: "Closed now, going by the listed hours",
    axis: ["12 PM", "6 PM", "12 AM", "6 AM", "12 PM"],
    ratingTitle: "Rating",
    ratingBig: "A sample rating for this demo.",
    ratingSource: "Sample rating",
    ratingCount: `from ${brief.rating.count} reviews`,
    ratingOutOf: `${brief.rating.value} out of 5`,
    ratingWhen: "Sample figure for this demo.",
    findTitle: "Find us",
    findBig: "The way to Burjara.",
    address: brief.address,
    mapTitle: `Map showing ${brief.name}`,
    contactTitle: "Contact",
    contactBig: "Call or message before you visit.",
    phoneLabel: "Phone",
    waLabel: "WhatsApp",
    waText: "Start a chat",
    footer: "Hamburger restaurant in Jeddah",
    top: "Back to top",
  },
} as const;
