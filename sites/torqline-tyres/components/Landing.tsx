"use client";
import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MapPin, MessageCircle, Phone, Star } from "lucide-react";
import brief from "@/brief.json";
import { clock, copy, days, segments, type Lang } from "./copy";
import Magnetic from "./Magnetic";
import Wheel from "./Wheel";

const TEL = "#contact";
const MAP = `https://maps.google.com/maps?q=${brief.location.lat},${brief.location.lng}&z=11&output=embed`;
const AXIS_FROM = 6;
const AXIS_TO = 24;
const pct = (h: number) => ((h - AXIS_FROM) / (AXIS_TO - AXIS_FROM)) * 100;
const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const external = { target: "_blank", rel: "noopener noreferrer" };

export default function Landing() {
  const [lang, setLang] = useState<Lang>("en");
  const [today, setToday] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const t = copy[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    setToday(new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "Asia/Dubai" }).format(new Date()));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    ScrollTrigger.refresh();
  }, [lang, dir]);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Signature moment 1: the lights come up on the wheel, then it turns as you scroll.
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from("[data-wheel]", { opacity: 0, scale: 0.86, duration: 1.6 })
          .from("[data-streak]", { xPercent: -140, opacity: 0, duration: 1.4, stagger: 0.16 }, 0.2);
        gsap.to("[data-spin]", {
          rotation: 140,
          svgOrigin: "0 0",
          ease: "none",
          scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: 0.6 },
        });
        // Signature moment 2: opening hours light up across the week.
        gsap.from(".bar", {
          scaleX: 0,
          duration: 0.9,
          ease: "power3.inOut",
          stagger: 0.07,
          scrollTrigger: { trigger: "[data-week]", start: "top 80%", once: true },
        });
      });
    },
    { scope: root },
  );

  const links = [
    ["about", t.nav.about],
    ["hours", t.nav.hours],
    ["find", t.nav.find],
    ["contact", t.nav.contact],
  ];
  const ticker = [t.name, t.category, t.place, brief.phone];

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} lang={lang} dir={dir} className="site">
        <a href="#main" className="btn btn-volt sr-only z-50 focus:not-sr-only focus:fixed focus:start-3 focus:top-3">
          {t.skip}
        </a>

        <header className="sticky top-0 z-40 border-b border-steel bg-carbon/90 backdrop-blur">
          <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6`}>
            <a href="#top" className="flex min-h-14 items-center gap-2.5 text-lg font-extrabold">
              <span aria-hidden="true" className="size-4 rounded-full border-[3px] border-volt" />
              {t.first}
            </a>
            <nav aria-label={t.navLabel} className="order-3 w-full md:order-none md:w-auto">
              <ul className="flex justify-between md:gap-6">
                {links.map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`} className="flex min-h-11 min-w-11 items-center justify-center text-[15px] text-mist hover:text-chalk">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <button
              type="button"
              data-lang-toggle
              lang={lang === "en" ? "ar" : "en"}
              aria-label={t.switchLabel}
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="btn-glass min-h-11 min-w-20 cursor-pointer rounded-full px-4 text-sm font-semibold"
            >
              {t.switchTo}
            </button>
          </div>
        </header>

        <main id="main">
          <span id="top" />
          <section data-hero className="relative flex min-h-[max(40rem,88svh)] flex-col items-center justify-center overflow-hidden px-5 pt-12 pb-32 text-center">
            <div aria-hidden="true" className="absolute inset-0 overflow-hidden" dir="ltr">
              <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_42%,#10254d_0%,transparent_70%)]" />
              <div data-wheel className="absolute top-1/2 left-1/2 size-[min(150vw,58rem)] -translate-x-1/2 -translate-y-1/2">
                <Wheel />
              </div>
              <div className="absolute inset-0 bg-[radial-gradient(48%_30%_at_50%_46%,rgb(7_8_10/0.9)_35%,transparent_100%)]" />
              <div className="absolute top-[17%] -left-[10%] -rotate-6"><span data-streak className="streak !relative block !w-[70vw]" /></div>
              <div className="absolute top-[72%] left-[30%] -rotate-6"><span data-streak className="streak !relative block !w-[80vw]" /></div>
              <div className="absolute top-[79%] -left-[5%] -rotate-6 opacity-50"><span data-streak className="streak !relative block !w-[55vw]" /></div>
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-carbon to-transparent" />
              <div className="grain" />
            </div>

            <motion.div
              className="relative flex max-w-4xl flex-col items-center"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="display">
                <span className="gloss block text-[clamp(3.6rem,15vw,10.5rem)]">{t.first}</span>{" "}
                <span className="mt-2 block text-[clamp(1.35rem,4.4vw,2.75rem)] font-semibold">{t.rest}</span>
              </h1>
              <p className="mt-5 text-lg text-ice">
                {t.category}
                <span className="mt-1 block text-mist">{t.place}</span>
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Magnetic href={TEL} className="btn-volt">
                  <Phone aria-hidden="true" size={19} />
                  {t.callNow}
                </Magnetic>
                <Magnetic href={brief.mapsUrl} className="btn-glass" {...external}>
                  <MapPin aria-hidden="true" size={19} />
                  {t.directions}
                </Magnetic>
              </div>
            </motion.div>

            <a href="#about" className="absolute bottom-3 flex min-h-11 min-w-24 flex-col items-center gap-2 text-sm text-mist">
              {t.scroll}
              <span aria-hidden="true" className="cue-line block h-10 w-px bg-ice" />
            </a>
          </section>

          <div aria-hidden="true" dir="ltr" className="relative overflow-hidden border-y border-volt/40 bg-gradient-to-b from-graphite to-carbon py-4">
            <div className="ticker flex w-max">
              {[0, 1].map((half) => (
                <div key={half} className="flex shrink-0">
                  {[...ticker, ...ticker].map((item, i) => (
                    <span key={i} className="flex items-center gap-7 pe-7 text-2xl font-bold whitespace-nowrap sm:text-3xl">
                      <bdi>{item}</bdi>
                      <svg width="26" height="22" viewBox="0 0 26 22" className="text-volt">
                        <path d="M0 0h7l8 11-8 11H0l8-11zM11 0h7l8 11-8 11h-7l8-11z" fill="currentColor" />
                      </svg>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <section id="about" className={`${wrap} grid gap-10 py-24 md:grid-cols-[1.35fr_1fr] md:items-end md:py-36`}>
            <h2 className="display text-[clamp(2.25rem,6vw,4.5rem)]">{t.aboutTitle}</h2>
            <div className="max-w-md space-y-5 text-lg leading-relaxed text-mist">
              <p className="text-chalk">{t.aboutBody}</p>
              <p>{t.aboutAsk}</p>
            </div>
          </section>

          <section id="hours" className="border-y border-steel bg-graphite py-24">
            <div className={wrap}>
              <h2 className="display text-[clamp(2rem,5vw,3.75rem)]">{t.hoursTitle}</h2>
              <p className="mt-4 text-lg text-mist">{t.hoursNote}</p>
              <ul data-week className="mt-12">
                {brief.openingHours.map(({ day, hours }) => {
                  const isToday = day === today;
                  const segs = segments(hours);
                  return (
                    <li key={day} className={`grid gap-x-6 gap-y-2 border-t border-steel py-4 md:grid-cols-[9rem_1fr_17rem] md:items-center ${isToday ? "bg-volt/10" : ""}`}>
                      <p className="flex items-center gap-3 px-2 text-lg font-bold">
                        {lang === "ar" ? days[day] : day}
                        {isToday && <span className="rounded-full bg-ice px-2.5 py-0.5 text-xs font-bold text-carbon">{t.today}</span>}
                      </p>
                      <div aria-hidden="true" className="relative mx-2 h-3 overflow-hidden rounded-full bg-carbon">
                        {segs.map(([a, b]) => (
                          <span
                            key={a}
                            className="bar absolute inset-y-0 rounded-full bg-gradient-to-b from-ice via-volt to-[#1250c4]"
                            style={{ insetInlineStart: `${pct(a)}%`, width: `${pct(b) - pct(a)}%` }}
                          />
                        ))}
                      </div>
                      <p className="px-2 text-mist md:text-end">
                        {segs.map(([a, b]) => (
                          <span key={a} className="block">
                            {lang === "ar" ? `من ${clock(a, lang)} إلى ${clock(b, lang)}` : `${clock(a, lang)} to ${clock(b, lang)}`}
                          </span>
                        ))}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          <section id="rating" className={`${wrap} py-24 text-center md:py-32`}>
            <h2 className="text-2xl font-bold">{t.ratingLabel}</h2>
            <p className="display gloss mt-2 text-[clamp(8rem,32vw,20rem)]" dir="ltr">{brief.rating.value}</p>
            <div role="img" aria-label={t.ratingAlt} className="flex justify-center gap-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="relative block size-8 sm:size-10">
                  <Star aria-hidden="true" className="absolute inset-0 size-full text-steel" fill="currentColor" />
                  <span className="absolute inset-y-0 start-0 overflow-hidden" style={{ width: `${Math.min(1, Math.max(0, brief.rating.value - i)) * 100}%` }}>
                    <Star aria-hidden="true" className="size-8 max-w-none text-volt sm:size-10 rtl:-scale-x-100" fill="currentColor" />
                  </span>
                </span>
              ))}
            </div>
            <p className="mt-6 text-xl">{t.ratingCount}</p>
            <p className="mt-2 text-mist">{t.ratingWhen}</p>
          </section>

          <section id="find" className={`${wrap} pb-24 md:pb-32`}>
            <div className="grid overflow-hidden rounded-3xl border border-steel bg-graphite lg:grid-cols-[1fr_1.4fr]">
              <div className="flex flex-col items-start justify-center gap-6 p-7 sm:p-10">
                <h2 className="display text-[clamp(1.9rem,4vw,3rem)]">{t.findTitle}</h2>
                <address className="text-lg leading-relaxed text-mist not-italic">{t.address}</address>
                <Magnetic href={brief.mapsUrl} className="btn-volt" {...external}>
                  <MapPin aria-hidden="true" size={19} />
                  {t.openMaps}
                </Magnetic>
              </div>
              <iframe
                src={MAP}
                title={t.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[22rem] w-full border-0 bg-steel lg:h-[30rem]"
              />
            </div>
          </section>

          <section id="contact" className="relative overflow-hidden border-t border-steel py-24 text-center md:py-36">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(55%_70%_at_50%_100%,#123068_0%,transparent_75%)]" />
            <div aria-hidden="true" className="grain" />
            <div className={`${wrap} relative`}>
              <h2 className="display mx-auto max-w-3xl text-[clamp(2rem,5vw,3.75rem)]">{t.contactTitle}</h2>
              <a href={TEL} dir="ltr" className="display gloss mt-10 inline-block min-h-11 text-[clamp(1.75rem,7.6vw,5.25rem)] whitespace-nowrap">
                {brief.phone}
              </a>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Magnetic href={TEL} className="btn-volt">
                  <Phone aria-hidden="true" size={19} />
                  {t.call}
                </Magnetic>
                {brief.whatsappUrl && (
                  <Magnetic href={brief.whatsappUrl} className="btn-glass">
                    <MessageCircle aria-hidden="true" size={19} />
                    {t.whatsapp}
                  </Magnetic>
                )}
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-steel bg-carbon py-12">
          <div className={`${wrap} flex flex-col gap-3 text-mist md:flex-row md:items-end md:justify-between`}>
            <div>
              <p className="display text-2xl text-chalk">{t.name}</p>
              <p className="mt-3">{t.category}</p>
            </div>
            <p className="max-w-md md:text-end">{t.address}</p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
