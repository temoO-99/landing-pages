import brief from "@/brief.json";

export type Lang = "en" | "ar";

/** "9 AM" / "11:30 PM" → minutes after midnight */
function toMinutes(t: string) {
  const [, h, m = "0", ap] = t.trim().match(/^(\d+)(?::(\d+))?\s*(AM|PM)$/i)!;
  return ((Number(h) % 12) + (ap.toUpperCase() === "PM" ? 12 : 0)) * 60 + Number(m);
}

const clockAr = (t: string) => t.replace(/\s*AM/i, " صباحًا").replace(/\s*PM/i, " مساءً");

export const week = brief.openingHours.map(({ day, hours }) => {
  const [from, to] = hours.split(" to ");
  return {
    day,
    start: toMinutes(from),
    end: toMinutes(to),
    from: { en: from, ar: clockAr(from) },
    to: { en: to, ar: clockAr(to) },
  };
});

const dayAr: Record<string, string> = {
  Monday: "الاثنين",
  Tuesday: "الثلاثاء",
  Wednesday: "الأربعاء",
  Thursday: "الخميس",
  Friday: "الجمعة",
  Saturday: "السبت",
  Sunday: "الأحد",
};

const en = {
  skip: "Skip to content",
  switchTo: "العربية",
  switchLabel: "العربية, view this site in Arabic",
  navLabel: "Main",
  menu: "Menu",
  close: "Close menu",
  nav: { about: "About", hours: "Hours", rating: "Rating", find: "Find us", contact: "Contact" },
  mark: "Luminasa",
  nameTop: "Luminasa",
  nameBottom: "Philippine Restaurant",
  lede: "A Filipino restaurant in Salalah, Oman.",
  call: "Call",
  whatsapp: "WhatsApp",
  directions: "Open in Google Maps",
  aboutTitle: "Filipino, in Salalah",
  aboutBody: "Luminasa Philippine Restaurant is a Filipino restaurant in the centre of Salalah.",
  aboutInvite: "Check the hours, give the number a ring, or follow the map and come by.",
  hoursTitle: "Seven days a week",
  hoursNote: "Opening hours. Friday starts at 11 AM, every other day at 9 AM.",
  today: "Today",
  opens: "Opens",
  closes: "Closes",
  days: Object.fromEntries(Object.keys(dayAr).map((d) => [d, d])) as Record<string, string>,
  ratingTitle: "Sample rating",
  ratingBody: "From 120 reviews, for this demo.",
  ratingAlt: "4.8 out of 5",
  findTitle: "Find us in Salalah",
  address: brief.address,
  mapTitle: "Map showing Luminasa Philippine Restaurant in Salalah",
  contactTitle: "Say hello",
  contactBody: "Ring or send a WhatsApp message before you set out.",
  footer: "Filipino restaurant, Salalah",
  top: "Back to top",
};

const ar: typeof en = {
  skip: "انتقل إلى المحتوى",
  switchTo: "English",
  switchLabel: "English، اعرض الموقع بالإنجليزية",
  navLabel: "التنقل الرئيسي",
  menu: "القائمة",
  close: "إغلاق القائمة",
  nav: { about: "عن المطعم", hours: "المواعيد", rating: "التقييم", find: "الموقع", contact: "تواصل" },
  mark: "لوميناسا",
  nameTop: "لوميناسا",
  nameBottom: "المطعم الفلبيني",
  lede: "مطعم فلبيني في مدينة صلالة، سلطنة عُمان.",
  call: "اتصل",
  whatsapp: "واتساب",
  directions: "افتح في خرائط جوجل",
  aboutTitle: "مطعم فلبيني في صلالة",
  aboutBody: "مطعم لوميناسا الفلبيني مطعم يقع في وسط مدينة صلالة.",
  aboutInvite: "اطّلع على المواعيد، أو اتصل بالرقم، أو اتبع الخريطة وتفضّل بالزيارة.",
  hoursTitle: "طوال أيام الأسبوع",
  hoursNote: "مواعيد العمل. يوم الجمعة من 11 صباحًا، وبقية الأيام من 9 صباحًا.",
  today: "اليوم",
  opens: "يفتح",
  closes: "يغلق",
  days: dayAr,
  ratingTitle: "تقييم تجريبي",
  ratingBody: "من 120 مراجعة، رقم تجريبي.",
  ratingAlt: "4.8 من 5",
  findTitle: "تجدنا في صلالة",
  address: "عنوان تجريبي، صلالة، سلطنة عُمان",
  mapTitle: "خريطة تبيّن موقع مطعم لوميناسا الفلبيني في صلالة",
  contactTitle: "تواصل معنا",
  contactBody: "اتصل أو أرسل رسالة واتساب قبل أن تنطلق.",
  footer: "مطعم فلبيني، صلالة",
  top: "العودة إلى الأعلى",
};

export const copy = { en, ar };
export type Copy = typeof en;
