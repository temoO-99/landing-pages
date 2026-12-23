"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUp, Clock, MapPin, MessageCircle, Navigation, Phone, Star } from "lucide-react";
import brief from "@/brief.json";
import { COPY, dayName, hoursText, type Lang } from "@/lib/content";
import { BarberPole, Sparkle, StreetScene } from "./Art";

gsap.registerPlugin(useGSAP);

const tel = "#contact";
const { lat, lng } = brief.location;
const mapSrc = `https://maps.google.com/maps?q=${lat},${lng}&z=11&output=embed`;
const score = brief.rating.value.toFixed(1);

// Entrances move transforms only, so text is never faded below contrast.
const drop = (delay: number, rotate = 0) => ({
  initial: { y: 28, rotate, scale: 0.97 },
  animate: { y: 0, rotate: 0, scale: 1 },
  transition: { type: "spring" as const, stiffness: 190, damping: 20, delay },
});
const lift = { whileHover: { y: -4 }, whileTap: { scale: 0.98 } };

export default function Site() {
  const [lang, setLang] = useState<Lang>(brief.languages.primary as Lang);
  const [today, setToday] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const t = COPY[lang];
  const todayRow = brief.openingHours.find((d) => d.day === today);

  useEffect(() => {
    setToday(new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "Asia/Muscat" }).format(new Date()));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [lang]);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<SVGElement>("[data-depth]").forEach((layer) => {
          gsap.to(layer, {
            y: Number(layer.dataset.depth),
            ease: "none",
            scrollTrigger: { trigger: "[data-sign]", start: "top 15%", end: "bottom top", scrub: 0.4 },
          });
        });
        gsap.fromTo(
          "[data-drift]",
          { y: 40, rotate: -25 },
          {
            y: -40,
            rotate: 35,
            ease: "none",
            stagger: 0.05,
            scrollTrigger: { trigger: "#contact", start: "top bottom", end: "bottom top", scrub: 0.6 },
          },
        );
      });
    },
    { scope: root },
  );

  const links = [
    ["#about", t.nav.about],
    ["#hours", t.nav.hours],
    ["#find", t.nav.find],
    ["#contact", t.nav.contact],
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} id="top" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="site">
        <a href="#main" className="skip">
          {t.skip}
        </a>

        <header className="header">
          <div className="stripes" aria-hidden="true" />
          <div className="wrap flex flex-wrap items-center gap-x-4 py-2">
            <a href="#top" className="wordmark">
              <Sparkle className="size-4 text-gold" />
              <span>{t.nameTop}</span>
            </a>
            <button
              type="button"
              data-lang-toggle
              className="lang-btn ms-auto md:order-3 md:ms-0"
              aria-label={t.toggleLabel}
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
            >
              <span lang={lang === "en" ? "ar" : "en"}>{t.toggle}</span>
            </button>
            <nav aria-label={t.navLabel} className="w-full md:ms-auto md:w-auto">
              <ul className="grid grid-cols-4 md:flex md:gap-1">
                {links.map(([href, label]) => (
                  <li key={href}>
                    <a href={href} className="nav-link">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>

        <main id="main" tabIndex={-1}>
          {/* Hero bento */}
          <div className="wrap bento">
            <motion.section {...drop(0)} data-sign className="tile sign col-span-full lg:col-span-8 lg:row-span-3">
              <div className="sign-copy">
                <h1 className="title">
                  <span className="title-top">{t.nameTop}</span> <span className="title-bottom">{t.nameBottom}</span>
                </h1>
                <p className="mx-auto mt-4 max-w-md text-lg md:text-xl">{t.intro}</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a href={tel} className="btn btn-red">
                    <Phone aria-hidden="true" className="size-5" />
                    {t.call}
                  </a>
                  <a href={brief.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                    <Navigation aria-hidden="true" className="size-5" />
                    {t.directions}
                  </a>
                </div>
              </div>
              <StreetScene />
              <div className="awning" aria-hidden="true" />
            </motion.section>

            <motion.div {...drop(0.12)} className="tile tile-red pole-tile col-span-2 lg:row-span-2" aria-hidden="true">
              <BarberPole className="pole-art" />
            </motion.div>

            <motion.div
              {...drop(0.2, 4)}
              id="rating"
              role="group"
              aria-label={t.ratingAria}
              className="tile ticket rating col-span-4 lg:col-span-2 lg:row-span-2"
            >
              <p className="stencil leading-tight">{t.ratingLabel}</p>
              <p className="score" dir="ltr">
                {score}
              </p>
              <div className="flex justify-center gap-0.5 text-red" aria-hidden="true">
                {Array.from({ length: Math.round(brief.rating.value) }, (_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-2 font-semibold">{t.reviews}</p>
              <p className="mt-1 text-sm leading-snug">{t.ratingNote}</p>
            </motion.div>

            <motion.div {...drop(0.28)} className="tile tile-navy col-span-full flex flex-col justify-center lg:col-span-4">
              <p className="stencil flex items-center gap-2 text-gold">
                <Clock aria-hidden="true" className="size-5" />
                {todayRow ? t.today : t.hoursTitle}
              </p>
              <p className="display mt-2 text-2xl md:text-3xl">
                {todayRow ? hoursText(todayRow.hours, lang) : t.everyDayShort}
              </p>
              <a href="#hours" className="text-link mt-1">
                {t.seeWeek}
              </a>
            </motion.div>
          </div>

          {/* About */}
          <section id="about" aria-labelledby="about-h" className="wrap bento">
            <div className="tile col-span-full lg:col-span-7">
              <h2 id="about-h" className="h2">
                {t.aboutTitle}
              </h2>
              <p className="mt-4 max-w-xl text-lg md:text-xl">{t.aboutBody}</p>
            </div>
            <div className="tile tile-red col-span-full flex flex-col justify-between gap-6 lg:col-span-5">
              <div>
                <h3 className="display text-2xl md:text-3xl">{t.askTitle}</h3>
                <p className="mt-3 text-lg">{t.askBody}</p>
              </div>
              <p>
                <bdi dir="ltr" className="phone-big">
                  {brief.phone}
                </bdi>
              </p>
            </div>
          </section>

          {/* Hours */}
          <section id="hours" aria-labelledby="hours-h" className="wrap bento">
            <div className="tile tile-navy col-span-full lg:col-span-8">
              <h2 id="hours-h" className="h2">
                {t.hoursTitle}
              </h2>
              <table className="board">
                <caption className="sr-only">{t.hoursCaption}</caption>
                <thead className="sr-only">
                  <tr>
                    <th scope="col">{t.dayHead}</th>
                    <th scope="col">{t.timeHead}</th>
                  </tr>
                </thead>
                <tbody>
                  {brief.openingHours.map((d) => (
                    <tr key={d.day} data-today={d.day === today || undefined}>
                      <th scope="row">
                        {dayName(d.day, lang)}
                        {d.day === today && <span className="today-tag">{t.todayTag}</span>}
                      </th>
                      <td>{hoursText(d.hours, lang)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="tile ticket col-span-full flex flex-col items-center justify-center lg:col-span-4">
              <Sparkle className="size-12 text-red" />
              <h3 className="display mt-4 text-3xl">{t.weekendTitle}</h3>
              <p className="mt-3 max-w-64 text-lg">{t.weekendBody}</p>
              <div className="stripes mt-6 w-full max-w-56 rounded-full" aria-hidden="true" />
              <p className="stencil mt-6 text-xl">{t.everyDayShort}</p>
            </div>
          </section>

          {/* Find us */}
          <section id="find" aria-labelledby="find-h" className="wrap bento">
            <div className="tile map-tile col-span-full lg:col-span-8 lg:row-span-2">
              <iframe title={t.mapTitle} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <div className="tile col-span-full md:col-span-3 lg:col-span-4">
              <h2 id="find-h" className="h2 h2-small">
                {t.findTitle}
              </h2>
              <h3 className="stencil mt-5 flex items-center gap-2 text-red">
                <MapPin aria-hidden="true" className="size-5" />
                {t.addressLabel}
              </h3>
              <address className="mt-1 text-lg not-italic">{t.address}</address>
            </div>
            <motion.a
              {...lift}
              href={brief.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tile tile-red col-span-full flex flex-col justify-between gap-4 md:col-span-3 lg:col-span-4"
            >
              <Navigation aria-hidden="true" className="size-9 rtl:-scale-x-100" />
              <span>
                <span className="display block text-2xl md:text-3xl">{t.openMaps}</span>
                <span className="mt-2 block">{t.landmark}</span>
              </span>
            </motion.a>
          </section>

          {/* Contact */}
          <section id="contact" aria-labelledby="contact-h" className="wrap bento pb-10 md:pb-16">
            <div className="tile sign-off col-span-full">
              {["start-[6%] top-4 size-6 md:size-8", "end-[6%] top-4 size-8 md:size-12", "start-[18%] bottom-4 size-5 max-md:hidden"].map((c) => (
                <span key={c} data-drift className={`absolute text-gold ${c}`} aria-hidden="true">
                  <Sparkle className="h-full w-full" />
                </span>
              ))}
              <h2 id="contact-h" className="h2 relative">
                {t.contactTitle}
              </h2>
            </div>
            <motion.a
              {...lift}
              href={tel}
              className={`tile ticket action col-span-full ${brief.whatsappUrl ? "md:col-span-3 lg:col-span-6" : ""}`}
            >
              <Phone aria-hidden="true" className="size-9 text-red" />
              <span className="display text-2xl md:text-3xl">{t.call}</span>
              <bdi dir="ltr" className="phone-big">
                {brief.phone}
              </bdi>
            </motion.a>
            {brief.whatsappUrl && (
              <motion.a
                {...lift}
                href={brief.whatsappUrl}
                className="tile tile-navy action col-span-full md:col-span-3 lg:col-span-6"
              >
                <MessageCircle aria-hidden="true" className="size-9 text-gold" />
                <span className="display text-2xl md:text-3xl">{t.whatsapp}</span>
                <span className="text-lg">{t.askTitle}</span>
              </motion.a>
            )}
          </section>
        </main>

        <footer className="footer">
          <div className="stripes" aria-hidden="true" />
          <div className="wrap grid gap-6 py-10 md:grid-cols-[1.4fr_1fr_auto] md:items-start">
            <div>
              <p className="display text-2xl text-gold">{t.name}</p>
              <p className="mt-2 max-w-sm">{t.address}</p>
            </div>
            <div>
              <p>
                <span>{t.phoneLabel}: </span>
                <a href={tel} className="text-link min-w-11">
                  <bdi dir="ltr">{brief.phone}</bdi>
                </a>
              </p>
              <p>{t.footerHours}</p>
            </div>
            <a href="#top" className="btn btn-line justify-self-start">
              <ArrowUp aria-hidden="true" className="size-5" />
              {t.backTop}
            </a>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
