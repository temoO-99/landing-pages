"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MapPin, MessageCircle, Phone, Star } from "lucide-react";
import brief from "@/brief.json";
import { copy, type Lang } from "./copy";
import { Arches, Comb, Pole, RoseGoldDefs, Scissors } from "./Art";

gsap.registerPlugin(useGSAP);

const tel = "#contact";
const embed = `https://maps.google.com/maps?q=${brief.location.lat},${brief.location.lng}&z=11&output=embed`;

type Day = keyof (typeof copy)["en"]["days"];

// "1 to 10 PM" -> [13, 22]; "Closed" -> null
function range(hours: string): [number, number] | null {
  // \D tolerates the narrow or non-breaking spaces that listing data often contains.
  const m = hours.match(/^(\d+)\D+(\d+)\s*PM$/i);
  return m ? [(Number(m[1]) % 12) + 12, (Number(m[2]) % 12) + 12] : null;
}

function useDubaiNow() {
  const [now, setNow] = useState<{ day: string; hour: number } | null>(null);
  useEffect(() => {
    const read = () => {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Dubai", weekday: "long", hour: "numeric", minute: "numeric", hourCycle: "h23",
      }).formatToParts(new Date());
      const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
      setNow({ day: get("weekday"), hour: Number(get("hour")) + Number(get("minute")) / 60 });
    };
    read();
    const id = setInterval(read, 60_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function Tile({ children, className = "", id, delay = 0 }: { children: React.ReactNode; className?: string; id?: string; delay?: number }) {
  return (
    <motion.div
      id={id}
      className={`tile ${className}`}
      initial={{ opacity: 0, y: 70, rotateX: 18, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformPerspective: 1100 }}
    >
      {children}
    </motion.div>
  );
}

export default function Site() {
  const [lang, setLang] = useState<Lang>("en");
  const t = copy[lang];
  const root = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const now = useDubaiNow();

  const todayRange = now ? range(brief.openingHours.find((h) => h.day === now.day)?.hours ?? "") : null;
  const isOpen = !!(now && todayRange && now.hour >= todayRange[0] && now.hour < todayRange[1]);
  const status = !now ? t.checking : isOpen ? t.openNow : t.closedNow;

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-scene]").forEach((scene) => {
          scene.querySelectorAll<HTMLElement>("[data-depth]").forEach((layer) => {
            const d = Number(layer.dataset.depth);
            gsap.fromTo(
              layer,
              { yPercent: -d, rotation: -d / 6 },
              { yPercent: d, rotation: d / 6, ease: "none", scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: 0.6 } },
            );
          });
        });
        gsap.to("[data-pole]", { y: 360, ease: "none", scrollTrigger: { start: 0, end: 1400, scrub: 0.8 } });
      });
    },
    { scope: root },
  );

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [lang]);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (e: PointerEvent) => {
      const el = glow.current;
      if (!el) return;
      el.style.opacity = "1";
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const stars = (
    <div className="flex gap-1" role="img" aria-label={t.stars}>
      {Array.from({ length: Math.round(brief.rating.value) }, (_, i) => (
        <Star key={i} size={20} aria-hidden="true" className="fill-[#e7ad9d] text-[#e7ad9d]" />
      ))}
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="site">
        <RoseGoldDefs />
        <div ref={glow} className="glow" aria-hidden="true" />
        <a href="#main" className="skip">{t.skip}</a>

        <header className="sticky top-0 z-40 border-b border-[#c98d7f]/25 bg-black/90 backdrop-blur">
          <div className="shell flex flex-wrap items-center justify-between gap-x-4 py-2">
            <a href="#top" className="display flex min-h-11 items-center text-xl text-[#f6e9e4]">{t.wordmark}</a>
            <nav aria-label={t.navLabel} className="order-3 flex w-full justify-between md:order-2 md:w-auto md:gap-4">
              {(["about", "hours", "find"] as const).map((k) => (
                <a key={k} href={`#${k}`} className="navlink">{t.nav[k]}</a>
              ))}
            </nav>
            <div className="order-2 flex items-center gap-2 md:order-3">
              <button type="button" data-lang-toggle onClick={() => setLang(lang === "en" ? "ar" : "en")} className="btn btn-line !px-4" aria-label={t.toggleLabel}>
                <span lang={lang === "en" ? "ar" : "en"}>{t.toggle}</span>
              </button>
              <a href={tel} className="btn btn-gold !w-11 !px-0" aria-label={t.callSalon}>
                <Phone size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </header>

        <main id="main">
          <section id="top" data-scene className="shell grid grid-cols-2 gap-3 py-3 md:gap-4 md:py-4 lg:grid-cols-12">
            <Tile className="gloss col-span-2 flex min-h-[34rem] flex-col justify-end p-6 md:min-h-[40rem] md:p-10 lg:col-span-8 lg:min-h-[43rem]">
              <div className="art -end-16 -top-8 h-[30rem] w-[20rem] md:end-8 md:w-[24rem]" data-depth="10"><Arches /></div>
              <div className="art end-4 top-8 h-40 w-40 md:end-24 md:top-6 md:h-52 md:w-52" data-depth="8"><Scissors /></div>
              <div className="art start-6 top-10 h-12 w-48 -rotate-12 opacity-60 md:w-72" data-depth="55"><Comb /></div>
              <h1 className="display hero-title relative">
                <span className="rise block">{t.nameTop}</span>{" "}
                <span className="rise block [animation-delay:.14s]">{t.nameBottom}</span>
              </h1>
              <p className="relative mt-4 max-w-md text-lg text-[#e8d5cf]">{t.lede}</p>
              <div className="relative mt-6 flex flex-wrap gap-3">
                <motion.a href={tel} className="btn btn-gold" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <Phone size={18} aria-hidden="true" />
                  {t.call}
                </motion.a>
                {brief.whatsappUrl && (
                  <motion.a href={brief.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                    <MessageCircle size={18} aria-hidden="true" />
                    {t.whatsapp}
                  </motion.a>
                )}
              </div>
            </Tile>

            <Tile delay={0.12} className="spot col-span-1 row-span-2 min-h-[24rem] lg:col-span-4 lg:row-span-1">
              <div className="absolute inset-3"><Pole /></div>
            </Tile>

            <Tile id="rating" className="rose col-span-1 flex flex-col justify-between gap-3 p-4 md:p-8 lg:col-span-5">
              <p className="font-semibold">{t.ratingName}</p>
              <p className="display text-7xl leading-none md:text-9xl" dir="ltr">{brief.rating.value.toFixed(1)}</p>
              <p className="text-sm"><bdi>{brief.rating.count}</bdi> {t.reviews}</p>
            </Tile>

            <Tile delay={0.1} className="col-span-1 flex flex-col justify-between gap-4 p-4 md:p-8 lg:col-span-7">
              {stars}
              <p className="display flex items-center gap-3 text-3xl md:text-6xl">
                <span className={`dot ${isOpen ? "dot-on" : ""}`} aria-hidden="true" />
                {status}
              </p>
              <div>
                <p className="text-sm text-[#bfa7a0]">{t.byListed}</p>
                <a href="#hours" className="textlink">{t.seeWeek}</a>
              </div>
            </Tile>
          </section>

          <section id="about" data-scene aria-labelledby="about-h" className="shell grid gap-3 py-3 md:grid-cols-12 md:gap-4 md:py-4">
            <Tile className="p-6 md:col-span-7 md:p-12">
              <h2 id="about-h" className="display h2">{t.aboutTitle}</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#e8d5cf]">{t.aboutBody}</p>
            </Tile>
            <Tile delay={0.12} className="spot min-h-72 md:col-span-5">
              <div className="art inset-x-10 inset-y-0" data-depth="8"><Arches /></div>
              <div className="art left-1/2 top-10 -ml-24 h-48 w-48" data-depth="22"><Scissors /></div>
              <div className="art inset-x-8 bottom-10 h-20" data-depth="50"><Comb /></div>
            </Tile>
          </section>

          <section id="hours" aria-labelledby="hours-h" className="shell py-3 md:py-4">
            <Tile className="p-5 md:p-12">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h2 id="hours-h" className="display h2">{t.hoursTitle}</h2>
                <p className="max-w-xs text-sm text-[#bfa7a0]">{t.hoursNote}</p>
              </div>
              <ul className="mt-8">
                {brief.openingHours.map(({ day, hours }) => {
                  const r = range(hours);
                  const today = now?.day === day;
                  return (
                    <li key={day} className={`week-row ${today ? "is-today" : ""}`}>
                      <span className="font-semibold">
                        {t.days[day as Day]}
                        {today && <span className="ms-2 text-xs font-normal text-[#f0bdae]">{t.today}</span>}
                      </span>
                      <span className="track" aria-hidden="true">
                        {r && <span className="bar" style={{ insetInlineStart: `${(r[0] / 24) * 100}%`, width: `${((r[1] - r[0]) / 24) * 100}%` }} />}
                        {today && now && <span className="nowline" style={{ insetInlineStart: `${(now.hour / 24) * 100}%` }} />}
                      </span>
                      <span className={`text-end text-sm ${r ? "text-[#f6e9e4]" : "text-[#bfa7a0]"}`}>{r ? t.open : t.closed}</span>
                    </li>
                  );
                })}
              </ul>
              <div className="week-row !border-0 text-xs text-[#bfa7a0]" aria-hidden="true">
                <span className="hidden md:block" />
                <span className="col-span-2 flex justify-between md:col-span-1">
                  {t.axis.map((a, i) => <span key={i}>{a}</span>)}
                </span>
              </div>
            </Tile>
          </section>

          <section id="find" aria-labelledby="find-h" className="shell grid gap-3 py-3 md:gap-4 md:py-4 lg:grid-cols-12">
            <Tile className="min-h-[24rem] lg:col-span-8">
              <iframe src={embed} title={t.mapTitle} loading="lazy" className="map absolute inset-0 h-full w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
            </Tile>
            <Tile delay={0.1} className="gloss flex flex-col justify-between gap-8 p-6 md:p-8 lg:col-span-4">
              <h2 id="find-h" className="display h2">{t.findTitle}</h2>
              <div>
                <MapPin size={26} aria-hidden="true" className="mb-3 text-[#e7ad9d]" />
                <address className="text-lg not-italic leading-relaxed">{t.address}</address>
              </div>
              <a href={brief.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line self-start">{t.openMaps}</a>
            </Tile>
          </section>

          <section id="contact" data-scene aria-labelledby="contact-h" className="shell py-3 md:py-4">
            <Tile className="rose px-4 py-14 text-center md:py-24">
              <div className="art -start-10 -top-6 h-52 w-52 opacity-25" data-depth="30"><Scissors /></div>
              <div className="art -end-10 bottom-4 h-20 w-72 -rotate-12 opacity-30" data-depth="70"><Comb /></div>
              <h2 id="contact-h" className="display relative text-5xl leading-[1.2] md:text-8xl">{t.contactTitle}</h2>
              <p className="relative mt-4 text-lg">{t.contactBody}</p>
              <a href={tel} className="display relative mt-6 inline-flex min-h-14 items-center whitespace-nowrap text-[1.75rem] underline decoration-1 underline-offset-8 md:text-6xl">
                <bdi dir="ltr">{brief.phone}</bdi>
              </a>
              <div className="relative mt-8 flex flex-wrap justify-center gap-3">
                <a href={tel} className="btn btn-dark"><Phone size={18} aria-hidden="true" />{t.callSalon}</a>
                {brief.whatsappUrl && (
                  <a href={brief.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark"><MessageCircle size={18} aria-hidden="true" />{t.whatsapp}</a>
                )}
              </div>
            </Tile>
          </section>
        </main>

        <footer className="shell pb-10 pt-12 text-center">
          <p className="display text-4xl md:text-6xl">{t.wordmark}</p>
          <p className="mx-auto mt-4 max-w-xl text-sm text-[#bfa7a0]">{t.address}</p>
          <p className="mt-3 text-sm text-[#bfa7a0]">{t.footerNote}</p>
          <a href="#top" className="textlink">{t.top}</a>
        </footer>
      </div>
    </MotionConfig>
  );
}
