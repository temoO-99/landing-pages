"use client";

import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig, type Variants } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Clock, MapPin, MessageCircle, Moon, Navigation, Phone, Star as StarIcon, Sun, Sunrise, Sunset } from "lucide-react";
import brief from "@/brief.json";
import { COPY, type Lang } from "./copy";
import { HeroArt, Keys, Star } from "./Art";

const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const pop: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 320, damping: 17 } },
};
const press = { whileHover: { y: -3, rotate: -1.5 }, whileTap: { y: 5, scale: 0.97 } };
const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.2 } } as const;

const NAV = ["about", "hours", "rating", "find", "contact"] as const;
const TEL = "#contact";
const MAP = `https://maps.google.com/maps?q=${brief.location.lat},${brief.location.lng}&z=11&output=embed`;
const WRAP = "mx-auto w-full max-w-7xl px-5 sm:px-8";

export default function Site() {
  const [lang, setLang] = useState<Lang>(brief.languages.primary as Lang);
  const root = useRef<HTMLDivElement>(null);
  const t = COPY[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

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
        // Split headline: each word slot drops in like a struck key. Text is swapped by React, spans stay.
        gsap.from("[data-word]", {
          yPercent: 60,
          rotate: 7,
          scale: 0.6,
          opacity: 0,
          duration: 0.9,
          ease: "back.out(2.2)",
          stagger: 0.14,
          scrollTrigger: { trigger: "[data-title]", start: "top 95%", once: true },
        });
        // Piano roll plays once when it comes into view, then stays filled.
        gsap.from(".roll-bar", {
          scaleX: 0,
          duration: 1.1,
          ease: "power2.inOut",
          stagger: 0.12,
          scrollTrigger: { trigger: "[data-roll]", start: "top 80%", once: true },
        });
      });
    },
    { scope: root },
  );

  const phone = (
    <bdi dir="ltr" className="whitespace-nowrap">
      {brief.phone}
    </bdi>
  );
  const name = (
    <bdi dir="ltr" lang="en">
      {brief.name}
    </bdi>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} lang={lang} dir={dir} className="overflow-x-clip bg-paper">
        <a href="#main" className="btn sr-only !fixed start-3 top-3 z-50 bg-sun focus:not-sr-only">
          {t.skip}
        </a>

        <header className="sticky top-0 z-40 border-b-4 border-ink bg-paper">
          <div className={`${WRAP} flex flex-wrap items-center gap-x-4 py-2`}>
            <a href="#main" className="display flex min-h-11 items-center gap-2 !leading-none text-2xl">
              <span aria-hidden="true" className="holes block h-9 w-9 rounded-full border-[3px] border-ink bg-tangerine !bg-[length:11px_100%]" />
              {name}
            </a>
            <nav aria-label={t.navLabel} className="order-last w-full lg:order-none lg:ms-auto lg:w-auto">
              <ul className="flex justify-between lg:gap-2">
                {NAV.map((id) => (
                  <li key={id}>
                    <a href={`#${id}`} className="flex min-h-11 min-w-11 items-center justify-center rounded-full px-2 text-sm font-medium hover:bg-sun lg:px-4 lg:text-base">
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
              aria-label={t.toggleLabel}
              className="ms-auto min-h-11 min-w-20 cursor-pointer rounded-full border-[3px] border-ink bg-mint px-4 font-semibold lg:ms-2"
            >
              {t.toggle}
            </button>
          </div>
        </header>

        <main id="main">
          {/* HERO */}
          <section aria-labelledby="hero-title" className="relative bg-cobalt text-white">
            <div className={`${WRAP} grid items-center gap-8 py-12 md:grid-cols-2 md:py-16`}>
              <div>
                <h1 id="hero-title" data-title className="display hero-title">
                  {t.hero.map((word, i) => (
                    <span key={i} className="block">
                      <span data-word className={`inline-block ${i === 2 ? "text-sun" : ""}`}>
                        {word}
                      </span>{" "}
                    </span>
                  ))}
                </h1>
                <motion.div variants={stagger} initial="hidden" animate="show">
                  <motion.p variants={pop} className="mt-6 max-w-md text-lg leading-relaxed">
                    {t.heroSub}
                  </motion.p>
                  <motion.div variants={pop} className="mt-8 flex flex-wrap gap-4">
                    <motion.a {...press} href={TEL} className="btn bg-sun">
                      <Phone aria-hidden="true" size={20} />
                      {t.call}
                    </motion.a>
                    <motion.a {...press} href={brief.mapsUrl} target="_blank" rel="noreferrer" className="btn bg-white">
                      <Navigation aria-hidden="true" size={20} />
                      {t.directions}
                    </motion.a>
                  </motion.div>
                </motion.div>
              </div>
              <div className="relative mx-auto w-full max-w-[36rem]">
                <HeroArt />
                <motion.div
                  initial={{ scale: 0, rotate: -40 }}
                  animate={{ scale: 1, rotate: -10 }}
                  transition={{ type: "spring", stiffness: 260, damping: 12, delay: 0.6 }}
                  className="sticker absolute bottom-0 end-0 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-mint text-ink sm:h-32 sm:w-32"
                >
                  <span className="text-sm font-semibold">{t.stickerTop}</span>
                  <span className="display !leading-none text-5xl">24</span>
                  <span className="text-sm font-semibold">{t.stickerBottom}</span>
                </motion.div>
              </div>
            </div>
            <Keys />
          </section>

          {/* ABOUT */}
          <section id="about" aria-labelledby="about-title" className="relative bg-sun py-20 md:py-28">
            <Star className="bob absolute end-[6%] top-8 h-14 w-14 text-tangerine md:h-24 md:w-24" />
            <motion.div variants={stagger} {...inView} className={`${WRAP} text-center`}>
              <motion.h2 variants={pop} id="about-title" className="display mx-auto max-w-4xl pt-8 text-5xl sm:text-7xl lg:text-8xl">
                {t.aboutTitle}
              </motion.h2>
              <motion.p variants={pop} className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl">
                {t.aboutBody}
              </motion.p>
              <ul className="mt-12 flex flex-wrap items-center justify-center gap-5">
                {[
                  { Icon: Sun, tone: "bg-bubble -rotate-6" },
                  { Icon: Sunset, tone: "bg-tangerine rotate-3" },
                  { Icon: Moon, tone: "bg-cobalt text-white -rotate-3" },
                ].map(({ Icon, tone }, i) => (
                  <motion.li key={i} variants={pop}>
                    <div className={`sticker display flex items-center gap-3 rounded-[2rem] px-6 py-4 text-2xl ${tone}`}>
                      <Icon aria-hidden="true" size={30} strokeWidth={2.5} />
                      {t.moments[i]}
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </section>

          {/* HOURS: the week as a piano roll */}
          <section id="hours" aria-labelledby="hours-title" className="bg-ink py-20 text-white md:py-28">
            <div className={WRAP}>
              <h2 id="hours-title" className="display text-5xl text-bubble sm:text-7xl">
                {t.hoursTitle}
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed">{t.hoursBody}</p>

              <div data-roll className="mt-10 rounded-[2rem] border-4 border-sun bg-paper p-4 text-ink sm:p-8">
                <div aria-hidden="true" className="grid grid-cols-1 gap-x-5 sm:grid-cols-[7rem_1fr_9rem]">
                  <div className="flex justify-between text-sm font-semibold sm:col-start-2">
                    {[Moon, Sunrise, Sun, Sunset, Moon].map((Icon, i) => (
                      <Icon key={i} size={18} />
                    ))}
                  </div>
                </div>
                <ul>
                  {brief.openingHours.map((row, i) => (
                    <li
                      key={row.day}
                      className="grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-2 border-t-2 border-ink/15 py-3 first:border-t-0 sm:grid-cols-[7rem_1fr_9rem]"
                    >
                      <span className="display !leading-snug text-xl">{t.days[row.day]}</span>
                      <span aria-hidden="true" className="order-last col-span-2 block h-7 sm:order-none sm:col-span-1">
                        <span
                          className={`roll-bar holes block h-full rounded-full border-[3px] border-ink ${
                            ["bg-tangerine", "bg-bubble", "bg-mint", "bg-sun"][i % 4]
                          }`}
                        />
                      </span>
                      <span className="flex items-center justify-end gap-2 text-sm font-semibold">
                        <Clock aria-hidden="true" size={16} />
                        {row.hours === "Open 24 hours" ? t.open24 : <bdi>{row.hours}</bdi>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* RATING */}
          <section id="rating" aria-labelledby="rating-title" className="bg-bubble py-20 md:py-28">
            <motion.div variants={stagger} {...inView} className={`${WRAP} grid items-center gap-10 md:grid-cols-2`}>
              <motion.div variants={pop} className="sticker mx-auto flex aspect-square w-full max-w-[20rem] -rotate-6 flex-col items-center justify-center rounded-full bg-cobalt text-white">
                <p className="display !leading-none text-[7rem] sm:text-[8rem]" dir="ltr">
                  {brief.rating.value}
                </p>
                <div role="img" aria-label={`${brief.rating.value} ${t.ratingAlt}`} className="relative mt-1">
                  <div className="flex text-white/40">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <StarIcon key={i} aria-hidden="true" size={32} fill="currentColor" />
                    ))}
                  </div>
                  <div className="absolute inset-y-0 start-0 flex overflow-hidden text-sun" style={{ width: `${(brief.rating.value / 5) * 100}%` }}>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <StarIcon key={i} aria-hidden="true" size={32} fill="currentColor" className="shrink-0" />
                    ))}
                  </div>
                </div>
              </motion.div>
              <motion.div variants={pop} className="text-center md:text-start">
                <h2 id="rating-title" className="display text-5xl sm:text-6xl">
                  {t.ratingTitle}
                </h2>
                <p className="mt-5 text-xl font-semibold">
                  {t.ratingSource}: <bdi dir="ltr">{brief.rating.value} / 5</bdi>
                </p>
                <p className="mt-2 text-xl">
                  {t.ratingCount}: <bdi>{brief.rating.count.toLocaleString("en-US")}</bdi>
                </p>
                <p className="mt-2 text-base">{t.ratingNote}</p>
              </motion.div>
            </motion.div>
          </section>

          {/* FIND US */}
          <section id="find" aria-labelledby="find-title" className="bg-mint py-20 md:py-28">
            <div className={`${WRAP} grid items-center gap-10 lg:grid-cols-[2fr_3fr]`}>
              <motion.div variants={stagger} {...inView}>
                <motion.h2 variants={pop} id="find-title" className="display text-5xl sm:text-6xl">
                  {t.findTitle}
                </motion.h2>
                <motion.address variants={pop} className="mt-6 flex gap-3 text-lg not-italic leading-relaxed">
                  <MapPin aria-hidden="true" className="mt-1 shrink-0" />
                  <span>
                    <strong className="block">{t.neighborhood}</strong>
                    {t.address}
                  </span>
                </motion.address>
                <motion.div variants={pop} className="mt-8">
                  <motion.a {...press} href={brief.mapsUrl} target="_blank" rel="noreferrer" className="btn bg-sun">
                    <Navigation aria-hidden="true" size={20} />
                    {t.directions}
                  </motion.a>
                </motion.div>
              </motion.div>
              <div className="sticker overflow-hidden rounded-[2.5rem] bg-white">
                <iframe title={t.mapTitle} src={MAP} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-[22rem] w-full border-0 md:h-[28rem]" />
              </div>
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact" aria-labelledby="contact-title" className="relative bg-tangerine py-20 md:py-28">
            <Star className="bob absolute start-[5%] top-8 h-12 w-12 text-sun md:h-20 md:w-20" />
            <motion.div variants={stagger} {...inView} className={`${WRAP} text-center`}>
              <motion.h2 variants={pop} id="contact-title" className="display mx-auto max-w-4xl pt-8 text-5xl sm:text-7xl">
                {t.contactTitle}
              </motion.h2>
              <motion.p variants={pop} className="mt-5 text-lg">
                {t.contactBody}
              </motion.p>
              <motion.div variants={pop} className="mt-8">
                <a href={TEL} className="display inline-flex min-h-11 items-center !leading-none text-4xl underline decoration-4 underline-offset-8 sm:text-6xl">
                  {phone}
                </a>
              </motion.div>
              <motion.div variants={pop} className="mt-10 flex flex-wrap justify-center gap-5">
                <motion.a {...press} href={TEL} className="btn bg-white">
                  <Phone aria-hidden="true" size={20} />
                  {t.call}
                </motion.a>
                {brief.whatsappUrl && (
                  <motion.a {...press} href={brief.whatsappUrl} className="btn bg-mint">
                    <MessageCircle aria-hidden="true" size={20} />
                    {t.whatsapp}
                  </motion.a>
                )}
              </motion.div>
            </motion.div>
          </section>
        </main>

        <footer className="bg-ink text-white">
          <Keys />
          <div className={`${WRAP} flex flex-col items-center gap-3 py-12 text-center`}>
            <p className="display text-5xl text-sun sm:text-7xl">{name}</p>
            <p>
              {t.category}
              {lang === "ar" ? "،" : ","} {t.city}
            </p>
            <p>{t.open24}</p>
            <a href={TEL} className="inline-flex min-h-11 items-center px-3 underline underline-offset-4">
              {phone}
            </a>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
