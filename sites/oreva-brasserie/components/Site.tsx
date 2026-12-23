"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MapPin, MessageCircle, Pause, Phone, Play, Star } from "lucide-react";
import brief from "@/brief.json";
import PalmMap from "./PalmMap";
import { Cup, Moon, Spark, Squiggle, Sun } from "./Doodles";
import { copy, hours, type Lang } from "./content";

const tel = "#contact";
const embed = `https://maps.google.com/maps?q=${brief.location.lat},${brief.location.lng}&z=11&output=embed`;
const wrap = "mx-auto w-full max-w-[82rem] px-5 sm:px-8";
const latin = "font-[family-name:var(--f-fraunces)]";

/** Minutes since midnight in Dubai, set only in the browser. */
function useDubaiMinutes() {
  const [min, setMin] = useState<number | null>(null);
  useEffect(() => {
    const read = () => {
      const [h, m] = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dubai", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
        .format(new Date())
        .split(":")
        .map(Number);
      setMin(h * 60 + m);
    };
    read();
    const id = window.setInterval(read, 30000);
    return () => window.clearInterval(id);
  }, []);
  return min;
}

export default function Site() {
  const [lang, setLang] = useState<Lang>("en");
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const t = copy[lang];
  const rtl = lang === "ar";
  const now = useDubaiMinutes();
  // position on the 8 AM to midnight track
  const at = now !== null && now >= 480 ? (now - 480) / 960 : null;
  const clock = now === null ? "" : `${String(Math.floor(now / 60)).padStart(2, "0")}:${String(now % 60).padStart(2, "0")}`;

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".line > span", { yPercent: 115, duration: 1.1, ease: "power4.out", stagger: 0.12 });
        gsap.utils.toArray<SVGPathElement>(".frond").forEach((el, i) => {
          gsap.from(el, { scale: 0, opacity: 0, svgOrigin: el.dataset.origin, duration: 0.9, ease: "back.out(1.3)", delay: 0.25 + Math.floor(i / 2) * 0.09 });
        });
        gsap.from(".palm-crescent", { opacity: 0, scale: 0.9, svgOrigin: "300 300", duration: 1.2, delay: 0.8, ease: "power2.out" });
        gsap.from(".palm-pin", { y: -120, opacity: 0, duration: 0.8, delay: 1.5, ease: "bounce.out" });
        gsap.fromTo(".day-fill", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".day-track", start: "top 90%", end: "top 45%", scrub: true } });
      });
    },
    { scope: root },
  );

  // text length changes between languages, so trigger positions must be recalculated
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [lang]);

  const actions = (dark = false) => (
    <div className="flex flex-wrap gap-3">
      <a href={tel} className={`btn ${dark ? "btn-light" : "btn-ink"}`}>
        <Phone size={18} aria-hidden="true" /> {t.call}
      </a>
      {brief.whatsappUrl && (
        <a href={brief.whatsappUrl} className={`btn ${dark ? "btn-line-light" : ""}`}>
          <MessageCircle size={18} aria-hidden="true" /> {t.whatsapp}
        </a>
      )}
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} lang={lang} dir={rtl ? "rtl" : "ltr"} className="site">
        <a href="#main" className="skip-link btn btn-ink">{t.skip}</a>

        <header className="sticky top-0 z-40 border-b border-espresso/25 bg-paper">
          <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-4 py-2`}>
            <a href="#main" dir="ltr" className="flex min-h-11 items-baseline gap-2">
              <span className={`${latin} text-4xl font-semibold italic leading-none`}>Oreva </span>
              <span className={`${latin} text-sm leading-none text-bark`}>Brasserie Café</span>
            </a>
            <button
              type="button"
              data-lang-toggle
              onClick={() => setLang(rtl ? "en" : "ar")}
              className="min-h-11 min-w-20 rounded-full border-[1.5px] border-espresso px-4 font-semibold md:order-3"
            >
              <span lang={rtl ? "en" : "ar"}>{t.toggle}</span>
            </button>
            <nav aria-label={t.navLabel} className="w-full md:order-2 md:w-auto">
              <ul className="flex justify-between md:justify-center md:gap-3">
                {(Object.keys(t.nav) as (keyof typeof t.nav)[]).map((k) => (
                  <li key={k}>
                    <a href={`#${k}`} className="inline-flex min-h-11 min-w-11 items-center justify-center px-2 font-medium underline-offset-8 hover:underline sm:px-3">
                      {t.nav[k]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>

        <main id="main" tabIndex={-1}>
          {/* hero */}
          <section aria-labelledby="hero-title" className={`${wrap} grid grid-cols-1 items-center gap-10 pb-16 pt-10 lg:grid-cols-[1.02fr_.98fr] lg:pb-24 lg:pt-14`}>
            <div className="min-w-0">
              <h1 id="hero-title" className="display hero-title">
                {t.title.map((line, i) => (
                  <span key={i} className="line">
                    <span>{line} </span>
                  </span>
                ))}
              </h1>
              <Squiggle className="mt-3 h-5 w-56 text-apricot" />
              <p className="mt-5 max-w-md text-lg leading-relaxed text-bark">{t.lead}</p>
              <div className="mt-7">{actions()}</div>
            </div>

            <div className="relative mx-auto w-full min-w-0 max-w-[38rem] pb-24">
              <div className="relative rotate-[1.6deg] bg-sheet p-3 shadow-[0_24px_50px_-28px_rgba(42,26,18,.55)] sm:p-5">
                <span aria-hidden="true" className="tape -top-3 left-6 -rotate-6" />
                <span aria-hidden="true" className="tape -top-3 right-4 rotate-[8deg]" />
                <div className="relative" dir="ltr">
                  <PalmMap />
                  <p dir="auto" className="display absolute left-[55%] top-[73%] -rotate-6 whitespace-nowrap bg-sheet px-2 text-2xl italic sm:text-3xl">{t.pin}</p>
                  <p dir="auto" className="display absolute left-[1%] top-[1%] text-lg italic text-lagoon">{t.sea}</p>
                </div>
                <p className="min-h-12 ps-32 pt-2 text-end text-sm text-bark sm:ps-36">{t.sketch}</p>
              </div>
              <motion.a
                href={brief.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: -7 }}
                whileHover={{ rotate: 3 }}
                transition={{ type: "spring", delay: 0.9 }}
                className="absolute bottom-0 start-0 flex size-36 flex-col items-center justify-center rounded-full bg-apricot p-3 text-center text-espresso shadow-lg sm:size-40"
              >
                <span className="flex items-center gap-1">
                  <bdi className={`${latin} text-4xl font-semibold`}>{brief.rating.value}</bdi>
                  <Star size={20} fill="currentColor" aria-hidden="true" />
                </span>
                <span className="text-[13px] font-semibold leading-tight">{t.rating}</span>
                <span className="text-[13px] leading-tight"><bdi>{brief.rating.count}</bdi> {t.reviews}</span>
              </motion.a>
            </div>
          </section>

          {/* slow strip */}
          <div className="on-dark flex items-center gap-2 bg-espresso py-2 text-sheet" role="region" aria-label={t.marqueeLabel}>
            <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? t.play : t.pause} className="ms-2 grid size-11 shrink-0 place-items-center rounded-full border border-sheet/40 motion-reduce:hidden">
              {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            </button>
            <div dir="ltr" className="marquee-wrap min-w-0 flex-1 overflow-hidden" data-paused={paused}>
              <div className="marquee">
                {[0, 1].map((n) => (
                  <ul key={n} aria-hidden={n === 1} className="flex shrink-0 items-center">
                    {t.categories.map((c, i) => (
                      <li key={i} className="flex items-center">
                        <span dir="auto" className="display whitespace-nowrap px-7 py-2 text-3xl italic">{c}</span>
                        <Spark className="size-5 text-apricot" />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>

          {/* about */}
          <section id="about" aria-labelledby="about-title" className={`${wrap} grid grid-cols-1 gap-10 py-20 md:grid-cols-12 md:py-28`}>
            <h2 id="about-title" className="display h2 md:col-span-7">{t.aboutTitle}</h2>
            <div className="relative md:col-span-4 md:col-start-9 md:mt-28">
              <Cup className="mb-6 w-28 text-lagoon md:absolute md:-top-32 md:end-4" />
              <p className="text-lg leading-relaxed">{t.aboutBody}</p>
              <p className="display mt-6 inline-block -rotate-3 text-3xl italic text-lagoon">{t.aboutNote}</p>
            </div>
          </section>

          {/* hours */}
          <section id="hours" aria-labelledby="hours-title" className="on-dark bg-lagoon py-20 text-sheet md:py-28">
            <div className={`${wrap} grid grid-cols-1 gap-14 lg:grid-cols-[1.15fr_.85fr] lg:gap-20`}>
              <div className="min-w-0">
                <h2 id="hours-title" className="display h2">{t.hoursTitle}</h2>
                <p className="mt-4 text-lg">{t.hoursBody}</p>

                <div className="mt-14">
                  <div className="flex items-end justify-between">
                    <Sun className="w-16 text-apricot sm:w-20" />
                    <Moon className="w-14 text-sheet sm:w-[4.5rem]" />
                  </div>
                  <div className="day-track relative mt-3 h-4 rounded-full border border-sheet/60">
                    <div className="day-fill h-full rounded-full bg-apricot ltr:origin-left rtl:origin-right" />
                    {at !== null && (
                      <span aria-hidden="true" className="absolute -top-1.5 size-7 rounded-full border-4 border-sheet bg-espresso" style={{ insetInlineStart: `calc(${at * 100}% - ${at * 1.75}rem)` }} />
                    )}
                  </div>
                  <div className="display mt-3 flex justify-between gap-4 text-3xl sm:text-5xl">
                    <span>{t.opens}</span>
                    <span>{t.closes}</span>
                  </div>
                  <p className="mt-4 min-h-6 text-center">
                    {now !== null && (<>{t.now}: <bdi dir="ltr" className="font-semibold">{clock}</bdi></>)}
                  </p>
                </div>
              </div>

              <table className="w-full self-end">
                <caption className="sr-only">{t.tableCaption}</caption>
                <tbody>
                  {hours.map((h, i) => (
                    <motion.tr key={h.key} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="border-b border-dashed border-sheet/45">
                      <th scope="row" className="display py-3 pe-3 text-start text-2xl font-medium">{h[lang].day}</th>
                      <td className="py-3 text-end">{h[lang].hours}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* find us */}
          <section id="find" aria-labelledby="find-title" className={`${wrap} grid grid-cols-1 gap-12 py-20 md:py-28 lg:grid-cols-[.8fr_1.2fr]`}>
            <div className="min-w-0">
              <h2 id="find-title" className="display h2">{t.findTitle}</h2>
              <address className="mt-8 flex gap-3 text-xl not-italic leading-relaxed">
                <MapPin className="mt-1 shrink-0 text-lagoon" aria-hidden="true" />
                <span>{t.address}</span>
              </address>
              <a href={brief.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn mt-8">{t.directions}</a>
            </div>
            <div className="relative min-w-0 -rotate-1 bg-sheet p-3 shadow-[0_24px_50px_-28px_rgba(42,26,18,.55)]">
              <span aria-hidden="true" className="tape -top-3 left-1/2 -ml-14 rotate-2" />
              <iframe title={t.mapTitle} src={embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="map-frame block h-[22rem] w-full border-0 md:h-[30rem]" />
            </div>
          </section>

          {/* contact */}
          <section id="contact" aria-labelledby="contact-title" className="on-dark bg-espresso py-20 text-sheet md:py-28">
            <div className={wrap}>
              <h2 id="contact-title" className="display h2 max-w-3xl">{t.contactTitle}</h2>
              <p className="mt-4 text-lg">{t.contactBody}</p>
              <a href={tel} className={`${latin} my-8 inline-block min-h-11 text-[clamp(1.9rem,8vw,5.5rem)] leading-tight text-apricot underline decoration-1 underline-offset-8`}>
                <bdi dir="ltr" className="whitespace-nowrap">{brief.phone}</bdi>
              </a>
              {actions(true)}
            </div>
          </section>
        </main>

        <footer className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-10`}>
          <div>
            <p className="display text-2xl"><bdi>{brief.name}</bdi></p>
            <p className="text-bark">{t.footer}</p>
          </div>
          <a href="#main" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-8">{t.top}</a>
        </footer>
      </div>
    </MotionConfig>
  );
}
