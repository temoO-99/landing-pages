"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUp, MapPin, MessageCircle, Navigation, Phone, Star as RatingStar } from "lucide-react";
import brief from "@/brief.json";
import { Arch, Star } from "./Art";

type Lang = "ar" | "en";
const [NAME_AR, NAME_EN] = brief.name.split("|").map((s) => s.trim());
const tel = "#contact";
const { lat, lng } = brief.location;
const embed = `https://maps.google.com/maps?q=${lat},${lng}&z=11&output=embed`;

const T = {
  ar: {
    name: NAME_AR,
    switchTo: "English",
    switchLabel: "English – التبديل إلى الإنجليزية",
    skip: "انتقل إلى المحتوى",
    navLabel: "أقسام الصفحة",
    nav: { about: "عن المكان", hours: "الأوقات", find: "الموقع", contact: "تواصل" },
    heroLine: "مقهى على الواجهة البحرية بالدمام. مرّ علينا، وخذ وقتك مع قهوتك.",
    call: "اتصل بنا",
    directions: "الاتجاهات",
    aboutTitle: "عن المكان",
    aboutLead: `${NAME_AR} مقهى في الدمام، تجده على الواجهة البحرية.`,
    aboutA: "إذا كنت تبحث عن وجهة لقهوتك القادمة، فالطريق إلينا سهل. افتح الخريطة، أو اتصل بنا قبل أن تنطلق.",
    aboutB: "تعال وحدك أو مع من تحب. ستجد أوقات العمل والموقع ورقم الهاتف في هذه الصفحة.",
    ratingName: "تقييم تجريبي",
    ratingCount: `من ${brief.rating.count} مراجعة، رقم تجريبي لهذا العرض`,
    outOf: "من 5",
    hoursTitle: "أوقات العمل",
    hoursLead: "الأسبوع كاملاً، من الصباح حتى آخر المساء.",
    today: "اليوم",
    findTitle: "موقعنا",
    address: "عنوان تجريبي، الدمام، المملكة العربية السعودية",
    openMap: "افتح في خرائط Google",
    mapTitle: `خريطة موقع ${NAME_AR}`,
    contactTitle: "تواصل معنا",
    contactLead: "اختر الطريقة التي تناسبك.",
    callCard: "مكالمة هاتفية",
    wa: "راسلنا على واتساب",
    waSub: "محادثة على الرقم نفسه",
    mapCard: "الطريق إلينا",
    mapSub: "الواجهة البحرية، الدمام",
    top: "العودة إلى الأعلى",
    place: "مقهى، الدمام، المملكة العربية السعودية",
  },
  en: {
    name: NAME_EN,
    switchTo: "العربية",
    switchLabel: "العربية – switch to Arabic",
    skip: "Skip to content",
    navLabel: "Page sections",
    nav: { about: "About", hours: "Hours", find: "Find us", contact: "Contact" },
    heroLine: "A coffee shop on the Dammam seafront. Come by and take your time over your cup.",
    call: "Call us",
    directions: "Directions",
    aboutTitle: "About",
    aboutLead: `${NAME_EN} is a coffee shop in Dammam, on the seafront.`,
    aboutA: "If you are looking for where to have your next coffee, getting here is simple. Open the map, or give us a call before you set off.",
    aboutB: "Come on your own or bring someone along. The opening hours, location and phone number are all on this page.",
    ratingName: "Sample rating",
    ratingCount: `from ${brief.rating.count} reviews, for this demo`,
    outOf: "out of 5",
    hoursTitle: "Opening hours",
    hoursLead: "The whole week, from morning to late evening.",
    today: "Today",
    findTitle: "Find us",
    address: brief.address,
    openMap: "Open in Google Maps",
    mapTitle: `Map showing ${NAME_EN}`,
    contactTitle: "Contact",
    contactLead: "Choose whichever suits you.",
    callCard: "Phone call",
    wa: "Message on WhatsApp",
    waSub: "Chat on the same number",
    mapCard: "Get here",
    mapSub: "Seafront, Dammam",
    top: "Back to top",
    place: "Coffee shop, Dammam, Saudi Arabia",
  },
} as const;

const DAY_AR: Record<string, string> = {
  Sunday: "الأحد",
  Monday: "الاثنين",
  Tuesday: "الثلاثاء",
  Wednesday: "الأربعاء",
  Thursday: "الخميس",
  Friday: "الجمعة",
  Saturday: "السبت",
};
const WEEK = Object.keys(DAY_AR);

// Hours as minutes since midnight, for the day-long bars (axis runs 6:00 to midnight).
function toMinutes(text: string, fallback: string) {
  const [, h, m = "0", mer = fallback] = text.match(/(\d+)(?::(\d+))?\s*(AM|PM)?/)!;
  return ((Number(h) % 12) + (mer === "PM" ? 12 : 0)) * 60 + Number(m);
}
const AXIS_START = 6 * 60;
const AXIS = 18 * 60;
const HOURS = WEEK.flatMap((day) => {
  const found = brief.openingHours.find((o) => o.day === day);
  if (!found) return [];
  const [a, b] = found.hours.split(" to ");
  const end = toMinutes(b, "PM");
  const start = toMinutes(a, b.includes("PM") ? "PM" : "AM");
  const ar = found.hours
    .replace(" to ", " – ")
    .replace(/^12:30(?= –)/, "12:30 ظهراً")
    .replace(/AM/g, "صباحاً")
    .replace(/PM/g, "مساءً");
  return [{ day, en: found.hours, ar, from: (start - AXIS_START) / AXIS, size: (end - start) / AXIS }];
});

const reveal = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.14 } } };

function TiltCard({ href, external, className, children }: { href: string; external?: boolean; className: string; children: React.ReactNode }) {
  const rx = useSpring(0, { stiffness: 220, damping: 20 });
  const ry = useSpring(0, { stiffness: 220, damping: 20 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(14rem circle at ${gx}% ${gy}%, rgb(246 183 60 / .28), transparent 70%)`;
  return (
    <motion.div variants={reveal} className="[perspective:900px]">
      <motion.a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        style={{ rotateX: rx, rotateY: ry }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          const r = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          gx.set(px * 100);
          gy.set(py * 100);
          ry.set((px - 0.5) * 12);
          rx.set((0.5 - py) * 12);
        }}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
        className={`group relative flex h-full min-h-52 flex-col items-center justify-between gap-8 overflow-hidden rounded-b-3xl rounded-t-[5rem] p-6 pt-8 text-center ${className}`}
      >
        <motion.span aria-hidden="true" style={{ background: glow }} className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100" />
        {children}
      </motion.a>
    </motion.div>
  );
}

export default function Site() {
  const [lang, setLang] = useState<Lang>(brief.languages.primary as Lang);
  const [today, setToday] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const t = T[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  const mx = useMotionValue(-600);
  const my = useMotionValue(-600);
  const sx = useSpring(mx, { stiffness: 90, damping: 20 });
  const sy = useSpring(my, { stiffness: 90, damping: 20 });

  useEffect(() => {
    setToday(new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "Asia/Riyadh" }).format(new Date()));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [lang, dir]);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".tile", { scale: 0, transformOrigin: "50% 50%", duration: 0.5, stagger: { each: 0.035, from: "center", grid: [3, 6] } })
          .from(".sun-orbit", { rotation: -80, svgOrigin: "200 300", duration: 1.6, ease: "power2.inOut" }, 0)
          .from(".rays", { scale: 0.4, svgOrigin: "0 0", opacity: 0, duration: 0.7 }, 1.2)
          .from(".intro", { y: 32, opacity: 0, duration: 0.7, stagger: 0.12, clearProps: "transform,opacity" }, 0.2);
        gsap.from(".bar", {
          scaleX: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.09,
          clearProps: "transform",
          scrollTrigger: { trigger: ".week", start: "top 80%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} lang={lang} dir={dir}>
        <a href="#main" className="sr-only z-50 rounded-full bg-deep px-5 py-3 text-white focus:not-sr-only focus:fixed focus:start-3 focus:top-3">
          {t.skip}
        </a>

        <header className="sticky top-0 z-40 border-b-2 border-cobalt/15 bg-glaze">
          <div className="mx-auto flex max-w-[78rem] flex-wrap items-center justify-between gap-x-4 px-4 py-2 md:px-8">
            <a href="#top" className="flex min-h-11 items-center gap-2 font-display text-xl font-extrabold text-cobalt">
              <Star size={26} />
              {t.name}
            </a>
            <nav aria-label={t.navLabel} className="order-3 w-full md:order-none md:w-auto">
              <ul className="grid grid-cols-4 gap-1 md:flex">
                {(["about", "hours", "find", "contact"] as const).map((id) => (
                  <li key={id}>
                    <a href={`#${id}`} className="flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm font-medium hover:bg-sky/60">
                      {t.nav[id]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <button
              type="button"
              data-lang-toggle
              onClick={() => setLang(lang === "ar" ? "en" : "ar")}
              aria-label={t.switchLabel}
              className="min-h-11 min-w-20 cursor-pointer rounded-full bg-cobalt px-4 text-sm font-medium text-white hover:bg-deep"
            >
              {t.switchTo}
            </button>
          </div>
        </header>

        <main id="main" tabIndex={-1}>
          <section
            id="top"
            aria-labelledby="title"
            onPointerMove={(e) => {
              if (e.pointerType !== "mouse") return;
              const r = e.currentTarget.getBoundingClientRect();
              mx.set(e.clientX - r.left - 260);
              my.set(e.clientY - r.top - 260);
            }}
            className="on-dark relative overflow-hidden bg-cobalt text-white"
          >
            <motion.div
              aria-hidden="true"
              style={{ x: sx, y: sy }}
              className="pointer-events-none absolute left-0 top-0 size-[520px] rounded-full bg-[radial-gradient(circle,rgb(246_183_60/.3),transparent_65%)] motion-reduce:hidden"
            />
            <div className="relative mx-auto grid max-w-[78rem] grid-cols-1 items-end gap-10 px-5 pt-12 md:grid-cols-[1.25fr_1fr] md:px-8 md:pt-16">
              <div className="min-w-0 self-center md:pb-16">
                <h1 id="title" className="intro font-display text-[clamp(3.75rem,10vw,8.5rem)] font-extrabold leading-[1.12]">
                  {t.name}
                </h1>
                <p className="intro mt-5 max-w-md text-lg leading-relaxed text-sky md:text-xl">{t.heroLine}</p>
                <div className="intro mt-8 flex flex-wrap gap-3">
                  <a href={tel} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-sun px-6 font-medium text-deep hover:bg-white">
                    <Phone size={18} aria-hidden="true" />
                    {t.call}
                  </a>
                  <a href={brief.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-white/70 px-6 font-medium hover:bg-white hover:text-deep">
                    <Navigation size={18} aria-hidden="true" />
                    {t.directions}
                  </a>
                </div>
                <p className="intro mt-6 flex flex-wrap items-center gap-2 text-sky">
                  <RatingStar size={18} className="fill-sun text-sun" aria-hidden="true" />
                  <strong className="text-white">{brief.rating.value}</strong>
                  <span>
                    {t.ratingName} ({brief.rating.count})
                  </span>
                </p>
              </div>
              <div className="mx-auto w-full max-w-[26rem]">
                <Arch />
              </div>
            </div>
          </section>
          <div aria-hidden="true" className="tile-band" />

          <section id="about" aria-labelledby="about-h" className="editorial">
            <div className="side">
              <h2 id="about-h">{t.aboutTitle}</h2>
              <Star size={44} fill="#a8431f" />
            </div>
            <div>
              <p className="font-display text-3xl font-semibold leading-snug md:text-5xl md:leading-[1.3]">{t.aboutLead}</p>
              <div className="mt-8 grid gap-6 text-lg leading-loose lg:grid-cols-2 lg:gap-10">
                <p>{t.aboutA}</p>
                <p>{t.aboutB}</p>
              </div>
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={reveal}
                className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 rounded-e-3xl rounded-s-[4rem] bg-clay px-8 py-7 text-white md:px-12"
              >
                <p className="flex items-baseline gap-2">
                  <span className="font-display text-8xl font-extrabold leading-none">{brief.rating.value}</span>
                  <span className="text-lg">{t.outOf}</span>
                </p>
                <div>
                  <div aria-hidden="true" className="flex gap-1">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <span key={i} className="relative inline-block size-6">
                        <RatingStar size={24} className="absolute inset-0 text-sun" />
                        {/* each star is filled by its share of the rating */}
                        <span className="absolute inset-y-0 start-0 overflow-hidden" style={{ width: `${Math.max(0, Math.min(1, brief.rating.value - i)) * 100}%` }}>
                          <RatingStar size={24} className="max-w-none fill-sun text-sun" />
                        </span>
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 text-xl font-medium">{t.ratingName}</p>
                  <p>{t.ratingCount}</p>
                </div>
              </motion.div>
            </div>
          </section>

          <section id="hours" aria-labelledby="hours-h" className="bg-white">
            <div className="editorial">
              <div className="side">
                <h2 id="hours-h">{t.hoursTitle}</h2>
                <Star size={44} />
              </div>
              <div>
                <p className="mb-8 text-xl leading-relaxed">{t.hoursLead}</p>
                <ul className="week">
                  {HOURS.map((h) => {
                    const isToday = h.day === today;
                    return (
                      <li key={h.day} aria-current={isToday ? "date" : undefined} className={`rounded-2xl px-3 py-4 md:px-5 ${isToday ? "bg-sky/55" : ""}`}>
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                          <p className="font-display text-xl font-bold">
                            {lang === "ar" ? DAY_AR[h.day] : h.day}
                            {isToday && <span className="ms-3 rounded-full bg-clay px-3 py-0.5 font-sans text-sm font-medium text-white">{t.today}</span>}
                          </p>
                          <p className="tabular-nums">{lang === "ar" ? h.ar : h.en}</p>
                        </div>
                        <div aria-hidden="true" className="relative mt-2 h-3 rounded-full bg-cobalt/10">
                          <div className="absolute inset-y-0" style={{ insetInlineStart: `${h.from * 100}%`, width: `${h.size * 100}%` }}>
                            <div className={`bar size-full rounded-full ${h.day === "Friday" || h.day === "Saturday" ? "bg-clay" : "bg-cobalt"}`} />
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </section>

          <section id="find" aria-labelledby="find-h" className="editorial">
            <div className="side">
              <h2 id="find-h">{t.findTitle}</h2>
              <Star size={44} fill="#a8431f" />
            </div>
            <div>
              <address className="flex gap-3 text-2xl not-italic leading-relaxed">
                <MapPin aria-hidden="true" className="mt-2 shrink-0 text-clay" />
                <span className="min-w-0 break-words">{t.address}</span>
              </address>
              <div className="mt-8 overflow-hidden rounded-b-3xl rounded-t-[7rem] border-[10px] border-cobalt bg-sky">
                <iframe src={embed} title={t.mapTitle} loading="lazy" className="block h-[26rem] w-full border-0" />
              </div>
              <a href={brief.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-cobalt px-6 font-medium text-white hover:bg-deep">
                <Navigation size={18} aria-hidden="true" />
                {t.openMap}
              </a>
            </div>
          </section>

          <section id="contact" aria-labelledby="contact-h" className="bg-sky/55">
            <div className="editorial">
              <div className="side">
                <h2 id="contact-h">{t.contactTitle}</h2>
                <Star size={44} />
              </div>
              <div>
                <p className="mb-8 text-xl leading-relaxed">{t.contactLead}</p>
                <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                  <TiltCard href={tel} className="on-dark bg-cobalt text-white">
                    <Phone size={36} aria-hidden="true" />
                    <span>
                      <span className="block font-display text-2xl font-bold">{t.callCard}</span>
                      <bdi dir="ltr" className="mt-1 block">{brief.phone}</bdi>
                    </span>
                  </TiltCard>
                  {brief.whatsappUrl && (
                    <TiltCard href={brief.whatsappUrl} className="bg-white text-ink">
                      <MessageCircle size={36} aria-hidden="true" className="text-cobalt" />
                      <span>
                        <span className="block font-display text-2xl font-bold">{t.wa}</span>
                        <span className="mt-1 block">{t.waSub}</span>
                      </span>
                    </TiltCard>
                  )}
                  <TiltCard href={brief.mapsUrl} external className="on-dark bg-clay text-white">
                    <MapPin size={36} aria-hidden="true" />
                    <span>
                      <span className="block font-display text-2xl font-bold">{t.mapCard}</span>
                      <span className="mt-1 block">{t.mapSub}</span>
                    </span>
                  </TiltCard>
                </motion.div>
              </div>
            </div>
          </section>
        </main>

        <div aria-hidden="true" className="tile-band" />
        <footer className="on-dark bg-deep text-white">
          <div className="mx-auto flex max-w-[78rem] flex-wrap items-end justify-between gap-6 px-5 py-12 md:px-8">
            <div>
              <p className="font-display text-4xl font-extrabold leading-snug">{t.name}</p>
              <p className="text-sky">{t.place}</p>
              <a href={tel} className="mt-2 inline-flex min-h-11 items-center underline underline-offset-4">
                <bdi dir="ltr">{brief.phone}</bdi>
              </a>
            </div>
            <a href="#top" className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-white/60 px-5 hover:bg-white hover:text-deep">
              <ArrowUp size={18} aria-hidden="true" />
              {t.top}
            </a>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
