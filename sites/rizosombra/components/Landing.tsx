"use client";

import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MapPin, Menu, Phone, X } from "lucide-react";
import brief from "@/brief.json";
import { COPY, type Lang } from "./copy";
import { HatArt, LEAF, Sprig } from "./Art";

gsap.registerPlugin(useGSAP);

const IDS = ["about", "hours", "rating", "find"] as const;
const TEL = "#find";
const spring = { type: "spring", stiffness: 260, damping: 18 } as const;
const press = { whileHover: { y: -3, scale: 1.03 }, whileTap: { scale: 0.97 }, transition: spring };

export default function Landing() {
  const [lang, setLang] = useState<Lang>(brief.languages.primary as Lang);
  const [menu, setMenu] = useState(false);
  const [today, setToday] = useState(-1);
  const root = useRef<HTMLDivElement>(null);
  const t = COPY[lang];

  useEffect(() => {
    const day = new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "Europe/Madrid" }).format(new Date());
    setToday(brief.openingHours.findIndex((h) => h.day === day));
  }, []);

  // Cards taller than the screen stick by their bottom edge, so nothing is ever hidden unread.
  useEffect(() => {
    const cards = Array.from(root.current!.querySelectorAll<HTMLElement>(".card"));
    const place = () => {
      cards.forEach((c) => (c.style.top = `${Math.min(64, window.innerHeight - c.offsetHeight)}px`));
      ScrollTrigger.refresh();
    };
    const ro = new ResizeObserver(place);
    cards.forEach((c) => ro.observe(c));
    window.addEventListener("resize", place);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", place);
    };
  }, []);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Signature 1: the hair grows from under the hat, then sprouts leaves.
        gsap
          .timeline({ delay: 0.2 })
          .fromTo(".strand", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, stagger: 0.12, ease: "power2.inOut" })
          .from(".leaf", { scale: 0, svgOrigin: "0 0", duration: 0.7, stagger: 0.07, ease: "back.out(2)" }, "-=0.8");
        // Signature 2: each card opens from a dome as it slides over the previous one.
        IDS.forEach((id) => {
          gsap.fromTo(
            `[data-card="${id}"]`,
            // The dome stays within the card's padding, so it never cuts into text.
            { clipPath: "inset(0px 12px 0px 12px round 50% 50% 0% 0% / 72px 72px 0px 0px)" },
            {
              clipPath: "inset(0px 0px 0px 0px round 0% 0% 0% 0% / 0px 0px 0px 0px)",
              ease: "none",
              scrollTrigger: { trigger: `#${id}`, start: "top bottom", end: "top 40%", scrub: true },
            },
          );
        });
      });
    },
    { scope: root },
  );

  // Keyboard users: bring a focused control out from under a card that covers it.
  const reveal = (e: React.FocusEvent) => {
    const el = e.target as HTMLElement;
    const card = el.closest<HTMLElement>("[data-card]");
    if (!card || !el.matches(":focus-visible")) return;
    const r = el.getBoundingClientRect();
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    if (!hit || !el.contains(hit)) document.getElementById(card.dataset.card!)?.scrollIntoView();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} lang={lang} dir="ltr">
        <a href="#main" className="sr-only z-[60] rounded-full bg-moss px-5 py-3 text-oat focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
          {t.skip}
        </a>

        <header className="sticky top-0 z-50 h-16 bg-oat">
          <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-3 px-4 md:px-8">
            <a href="#top" className="flex min-h-11 items-center font-display text-xl font-semibold">
              {brief.name}
            </a>
            <nav aria-label={t.nav} className="flex items-center gap-2">
              <ul
                id="menu"
                className={`${menu ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col bg-oat px-4 pb-4 shadow-lg md:static md:flex md:flex-row md:p-0 md:shadow-none`}
              >
                {IDS.map((id) => (
                  <li key={id}>
                    <a href={`#${id}`} onClick={() => setMenu(false)} className="flex min-h-11 items-center rounded-full px-3 font-bold hover:bg-mist lg:px-4">
                      {t.links[id]}
                    </a>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                data-lang-toggle
                onClick={() => setLang(lang === "es" ? "en" : "es")}
                aria-label={t.toggle}
                className="grid h-11 min-w-11 cursor-pointer place-items-center rounded-full border-2 border-moss px-3 font-extrabold hover:bg-moss hover:text-oat"
              >
                {t.toggleShort}
              </button>
              <button
                type="button"
                onClick={() => setMenu(!menu)}
                aria-expanded={menu}
                aria-controls="menu"
                aria-label={menu ? t.close : t.menu}
                className="grid size-11 cursor-pointer place-items-center rounded-full bg-moss text-oat md:hidden"
              >
                {menu ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
              </button>
            </nav>
          </div>
        </header>

        <main id="main" onFocus={reveal}>
          <span id="top" className="marker" />
          <section className="card z-0 bg-sage" aria-labelledby="hero-title">
            <div className="mx-auto grid w-full max-w-6xl items-center gap-6 px-5 py-10 md:grid-cols-[1.15fr_1fr] md:px-8">
              <motion.div initial={{ y: 28 }} animate={{ y: 0 }} transition={{ type: "spring", stiffness: 120, damping: 14 }}>
                <h1 id="hero-title" className="text-[clamp(2.5rem,12.5vw,5rem)] font-bold leading-[0.95] tracking-tight md:text-[clamp(3rem,6.4vw,5.25rem)]">
                  Rizo<wbr />sombra
                </h1>
                <p className="mt-6 font-display text-2xl font-medium md:text-3xl">{t.tagline}</p>
                <p className="mt-2 text-lg font-semibold">{t.kind}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <motion.a {...press} href={TEL} className="btn bg-moss text-oat">
                    <Phone size={19} aria-hidden="true" />
                    {t.call}
                  </motion.a>
                  <motion.a {...press} href="#find" className="btn border-2 border-moss">
                    <MapPin size={19} aria-hidden="true" />
                    {t.directions}
                  </motion.a>
                </div>
              </motion.div>
              <div className="mx-auto w-full max-w-[20rem] md:max-w-[min(30rem,64svh)]">
                <HatArt />
              </div>
            </div>
          </section>

          <span id="about" className="marker" />
          <section data-card="about" className="card z-10 rounded-tl-[3rem] rounded-tr-[9rem] bg-oat" aria-labelledby="about-title">
            <Sprig className="float-slow -right-6 bottom-0 h-[45%] text-sage md:right-[6%] md:h-[70%]" />
            <div className="relative mx-auto w-full max-w-6xl px-5 py-20 md:px-8">
              <h2 id="about-title" className="title max-w-3xl">{t.aboutTitle}</h2>
              <p className="mt-8 max-w-xl text-xl leading-relaxed md:text-2xl">{t.aboutText}</p>
              <p className="mt-5 max-w-xl text-lg font-extrabold text-clay">{t.aboutInvite}</p>
            </div>
          </section>

          <span id="hours" className="marker" />
          <section data-card="hours" className="card z-20 rounded-tl-[9rem] rounded-tr-[3rem] bg-moss text-oat" aria-labelledby="hours-title">
            <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.2fr] md:items-center md:px-8">
              <div>
                <h2 id="hours-title" className="title">{t.hoursTitle}</h2>
                <p className="mt-5 text-lg text-sage">{t.hoursNote}</p>
              </div>
              <ul className="grid gap-2">
                {brief.openingHours.map((h, i) => {
                  const open = h.hours !== "Closed";
                  return (
                    <li
                      key={h.day}
                      className={`flex min-h-12 flex-wrap items-center justify-between gap-x-4 rounded-full px-5 py-2 ${open ? "bg-sage font-extrabold text-moss" : "border border-oat/30"} ${i === today ? "ring-4 ring-straw" : ""}`}
                    >
                      <span>
                        {t.days[i]}
                        {i === today && ` (${t.today})`}
                      </span>
                      <span>{open ? t.open : t.closed}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          <span id="rating" className="marker" />
          <section data-card="rating" className="card z-30 rounded-tl-[3rem] rounded-tr-[9rem] bg-clay text-oat" aria-labelledby="rating-title">
            <Sprig className="float -left-16 top-10 h-[50%] -rotate-12 text-oat/25 md:left-[4%]" />
            <Sprig className="float-slow -right-16 bottom-4 h-[40%] rotate-[20deg] text-oat/25 md:right-[6%]" />
            <div className="relative mx-auto w-full max-w-3xl px-5 py-20 text-center">
              <h2 id="rating-title" className="title">{t.ratingTitle}</h2>
              <p className="mt-6 font-display text-[clamp(7rem,28vw,15rem)] font-bold leading-none">{t.score}</p>
              <div className="mt-4 flex justify-center gap-3" role="img" aria-label={t.ratingAlt}>
                {[1, 1, 1, 1, 0.7].map((fill, i) => (
                  <svg key={i} viewBox="-18 -2 36 52" className="h-14 w-9 rotate-[18deg]" aria-hidden="true">
                    <clipPath id={`leaf-${i}`}>
                      <rect x="-18" y="-2" width={36 * fill} height="52" />
                    </clipPath>
                    <path d={LEAF} fill="#efe8d6" clipPath={`url(#leaf-${i})`} />
                    <path d={LEAF} fill="none" stroke="#efe8d6" strokeWidth="2" />
                  </svg>
                ))}
              </div>
              <p className="mt-6 font-display text-3xl font-semibold">{t.reviews}</p>
              <p className="mt-2">{t.ratingNote}</p>
            </div>
          </section>

          <span id="find" className="marker" />
          <section data-card="find" className="card z-40 rounded-tl-[9rem] rounded-tr-[3rem] bg-mist" aria-labelledby="find-title">
            <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-5 py-20 md:grid-cols-2 md:items-center md:px-8">
              <div>
                <h2 id="find-title" className="title">{t.findTitle}</h2>
                <dl className="mt-8 grid gap-5 text-lg">
                  <div>
                    <dt className="font-extrabold text-clay">{t.address}</dt>
                    <dd>
                      <address className="not-italic">{brief.address}</address>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-extrabold text-clay">{t.phone}</dt>
                    <dd>
                      <a href={TEL} className="inline-flex min-h-11 items-center font-display text-3xl font-semibold underline decoration-2 underline-offset-4">
                        {brief.phone}
                      </a>
                    </dd>
                  </div>
                </dl>
                <div className="mt-8 flex flex-wrap gap-3">
                  <motion.a {...press} href={TEL} className="btn bg-moss text-oat">
                    <Phone size={19} aria-hidden="true" />
                    {t.call}
                  </motion.a>
                  <motion.a {...press} href={brief.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn border-2 border-moss">
                    <MapPin size={19} aria-hidden="true" />
                    {t.openMap}
                  </motion.a>
                </div>
              </div>
              <div className="h-[22rem] overflow-hidden rounded-[7rem_2rem_6rem_2rem] border-8 border-oat bg-sage md:h-[30rem]">
                <iframe
                  title={t.mapTitle}
                  src={`https://maps.google.com/maps?q=${brief.location.lat},${brief.location.lng}&z=11&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="size-full border-0"
                />
              </div>
            </div>
          </section>
        </main>

        <footer className="bg-moss px-5 py-12 text-center text-oat">
          <p className="font-display text-4xl font-semibold">{brief.name}</p>
          <p className="mt-3">{t.kind}</p>
          <p className="mt-1">{brief.address}</p>
          <a href={TEL} className="mt-2 inline-flex min-h-11 items-center font-extrabold underline underline-offset-4">
            {brief.phone}
          </a>
        </footer>
      </div>
    </MotionConfig>
  );
}
