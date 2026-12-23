import brief from "@/brief.json";

export type Lang = "en" | "ar";

export const copy = {
  en: {
    switchTo: "العربية",
    switchLabel: "التبديل إلى العربية",
    skip: "Skip to content",
    name: brief.name,
    first: "Torqline",
    rest: "Tyre Centre",
    category: "Auto repair shop",
    place: "Abu Dhabi, UAE",
    address: brief.address,
    navLabel: "Page sections",
    nav: { about: "About", hours: "Hours", find: "Find us", contact: "Contact" },
    call: "Call",
    callNow: "Call the shop",
    whatsapp: "WhatsApp",
    directions: "Get directions",
    scroll: "Scroll",
    aboutTitle: "Your stop on the road through Abu Dhabi.",
    aboutBody:
      "Torqline Tyre Centre is an auto repair shop in Abu Dhabi.",
    aboutAsk: "Have a question about your car? Call or send a WhatsApp message before you set out.",
    hoursTitle: "Open every day of the week",
    hoursNote: "Friday has a break between 12 PM and 4 PM.",
    today: "Today",
    ratingLabel: "Sample rating",
    ratingCount: `from ${brief.rating.count} reviews`,
    ratingWhen: "Sample figure for this demo.",
    ratingAlt: `Rated ${brief.rating.value} out of 5, sample rating`,
    findTitle: "Find us in Abu Dhabi",
    mapTitle: `Map showing the location of ${brief.name}`,
    openMaps: "Open in Google Maps",
    contactTitle: "Talk to us before you drive over",
  },
  ar: {
    switchTo: "English",
    switchLabel: "Switch to English",
    skip: "انتقل إلى المحتوى",
    name: "مركز توركلاين للإطارات",
    first: "توركلاين",
    rest: "مركز الإطارات",
    category: "ورشة تصليح سيارات",
    place: "أبوظبي، الإمارات",
    address: "عنوان تجريبي، أبوظبي، الإمارات العربية المتحدة",
    navLabel: "أقسام الصفحة",
    nav: { about: "نبذة", hours: "الأوقات", find: "الموقع", contact: "تواصل" },
    call: "اتصال",
    callNow: "اتصل بالورشة",
    whatsapp: "واتساب",
    directions: "الاتجاهات",
    scroll: "مرّر للأسفل",
    aboutTitle: "محطتك على الطريق في أبوظبي.",
    aboutBody: "مركز توركلاين للإطارات ورشة لتصليح السيارات في أبوظبي.",
    aboutAsk: "لديك سؤال عن سيارتك؟ اتصل أو أرسل رسالة عبر واتساب قبل أن تنطلق.",
    hoursTitle: "نفتح كل أيام الأسبوع",
    hoursNote: "يوم الجمعة توجد استراحة من 12 ظهرًا حتى 4 عصرًا.",
    today: "اليوم",
    ratingLabel: "تقييم تجريبي",
    ratingCount: `من ${brief.rating.count} مراجعة`,
    ratingWhen: "رقم تجريبي لهذا العرض.",
    ratingAlt: `التقييم ${brief.rating.value} من 5، تقييم تجريبي`,
    findTitle: "تجدنا في أبوظبي",
    mapTitle: "خريطة توضح موقع مركز توركلاين للإطارات",
    openMaps: "افتح في خرائط Google",
    contactTitle: "تواصل معنا قبل أن تأتي",
  },
} as const;

export const days: Record<string, string> = {
  Monday: "الاثنين",
  Tuesday: "الثلاثاء",
  Wednesday: "الأربعاء",
  Thursday: "الخميس",
  Friday: "الجمعة",
  Saturday: "السبت",
  Sunday: "الأحد",
};

/** "8 AM to 12 PM, 4 to 10 PM" -> [[8, 12], [16, 22]] */
export function segments(hours: string): [number, number][] {
  return hours.split(",").map((part) => {
    const [a, b] = part.split(" to ").map((s) => s.trim());
    const end = b.match(/AM|PM/)![0];
    const to24 = (s: string) => (parseInt(s, 10) % 12) + ((s.match(/AM|PM/)?.[0] ?? end) === "PM" ? 12 : 0);
    return [to24(a), to24(b)];
  });
}

export function clock(h: number, lang: Lang) {
  const n = h % 12 || 12;
  if (lang === "en") return `${n} ${h % 24 < 12 ? "AM" : "PM"}`;
  return `${n} ${h < 12 ? "صباحًا" : h === 12 ? "ظهرًا" : h < 18 ? "عصرًا" : "مساءً"}`;
}
