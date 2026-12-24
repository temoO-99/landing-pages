"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, type Variants } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MapPin, MessageCircle, Phone, Star } from "lucide-react";
import brief from "@/brief.json";
import { copy, dayName, hoursText, type Lang } from "./copy";
import { Cup, Moon, PalmLeaf, Scribble, Sun } from "./Art";

const SECTIONS = ["about", "hours", "find", "contact"];
const STARS = [0, 1, 2, 3, 4];
const OPEN_AT = `${(6.5 / 24) * 100}%`;
const OPEN_FOR = `${(16.5 / 24) * 100}%`;
const CLOSED_AFTER = `${(1 / 24) * 100}%`;
const tel = "#contact";
const map = `https://maps.google.com/maps?q=${brief.location.lat},${brief.location.lng}&z=11&output=embed`;

const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const item: Variants = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } };
const inView = { variants: list, initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.2 } } as const;

export default function Landing() {
  const [lang, setLang] = useState<Lang>("ar");
  const root = useRef<HTMLDivElement>(null);
  const t = copy[lang];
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
        gsap.from(".word", {
          yPercent: 130,
          rotate: 4,
          duration: 1,
          ease: "power4.out",
          stagger: 0.09,
          scrollTrigger: { trigger: "h1", start: "top bottom", once: true },
        });
        gsap.from("[data-frond]", {
          rotation: (_: number, el: Element) => -Number(el.getAttribute("data-frond")),
          scale: 0.35,
          svgOrigin: "200 372",
          duration: 1.6,
          ease: "back.out(1.3)",
          stagger: { each: 0.04, from: "center" },
          delay: 0.2,
        });
        gsap.from("[data-span]", {
          scaleX: 0,
          duration: 1.4,
          ease: "power2.inOut",
          scrollTrigger: { trigger: "[data-span]", start: "top 85%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} id="top" lang={lang} dir={dir} className="site">
        <a href="#main" className="sr-only z-50 bg-ink text-paper focus:not-sr-only focus:absolute focus:start-3 focus:p-3">
          {t.skip}
        </a>

        <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 px-4 sm:px-8">
            <a href="#top" className="display flex min-h-14 min-w-11 items-center text-3xl">
              {t.mark}
            </a>
            <button
              type="button"
              data-lang-toggle
              onClick={() => setLang(lang === "ar" ? "en" : "ar")}
              aria-label={t.toggleLabel}
              className="my-1.5 min-h-11 min-w-24 rounded-full border-2 border-ink px-4 font-semibold hover:bg-ink hover:text-paper md:order-3"
            >
              <span lang={lang === "ar" ? "en" : "ar"}>{t.toggle}</span>
            </button>
            <nav aria-label={t.navLabel} className="w-full md:w-auto">
              <ul className="flex justify-between md:gap-8">
                {SECTIONS.map((id, i) => (
                  <li key={id}>
                    <a href={`#${id}`} className="flex min-h-11 min-w-11 items-center justify-center font-medium underline-offset-8 hover:underline">
                      {t.nav[i]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>

        <main id="main">
          <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 pt-10 pb-16 min-[900px]:grid-cols-[1.15fr_.85fr] min-[900px]:pt-14 sm:px-8">
            <div>
              <h1 className="display h-hero">
                {t.headline.map((line, i) => (
                  <span key={i} className={`block ${i === 1 ? "ps-[0.6em] text-palm" : ""}`}>
                    {line.map((word, j) => (
                      <span key={j}>
                        <span className="mask">
                          <span className="word">{word}</span>
                        </span>{" "}
                      </span>
                    ))}
                  </span>
                ))}
              </h1>
              <Scribble className="mt-3 h-5 w-56 text-date" />
              <p className="mt-5 max-w-md text-lg text-ink-soft sm:text-xl">{t.lead}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={tel} className="btn border-ink! bg-ink text-paper">
                  <Phone size={18} aria-hidden="true" />
                  {t.call}
                </a>
                <a href="#find" className="btn">
                  <MapPin size={18} aria-hidden="true" />
                  {t.directions}
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-md pb-20">
              <div aria-hidden="true" className="absolute inset-x-0 top-6 bottom-10 rotate-3 bg-paper-deep" />
              <div className="relative mx-4 overflow-hidden rounded-t-full bg-palm px-3 pt-12 pb-4">
                <PalmLeaf className="h-auto w-full" />
              </div>
              <div className="torn absolute start-0 bottom-0 -rotate-3 bg-sheet px-6 py-5">
                <p className="text-ink-soft">{t.daily}</p>
                <p className="display text-2xl">
                  {t.opens} – {t.closes}
                </p>
              </div>
              <span aria-hidden="true" className="tape end-10 -top-1 rotate-12" />
              <Cup className="absolute end-1 bottom-0 h-16 w-16 rotate-6 text-ink" />
              <Sun className="absolute start-0 top-2 h-16 w-16 text-date" />
            </div>
          </section>

          <div aria-hidden="true" dir="ltr" className="overflow-hidden border-y-2 border-ink bg-date py-3">
            <div className="marquee-track">
              {[0, 1].map((half) => (
                <div key={half} className="flex shrink-0">
                  {[0, 1, 2].flatMap((r) =>
                    t.ribbon.map((word, i) => (
                      <span key={`${r}-${i}`} className="display flex items-center gap-8 pe-8 text-2xl whitespace-nowrap">
                        <span dir={dir}>{word}</span>
                        <span className="text-base">✺</span>
                      </span>
                    )),
                  )}
                </div>
              ))}
            </div>
          </div>

          <section id="about" className="mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-8 md:grid-cols-12 md:py-28">
            <motion.div {...inView} className="md:col-span-7">
              <motion.h2 variants={item} className="display h-sec">
                {t.aboutTitle}
              </motion.h2>
              <motion.p variants={item} className="mt-6 max-w-xl text-xl">
                {t.aboutBody}
              </motion.p>
              <motion.p variants={item} className="mt-4 max-w-xl text-lg text-ink-soft">
                {t.aboutInvite}
              </motion.p>
            </motion.div>

            <div className="relative self-end md:col-span-4 md:col-start-9 md:mt-24">
              <span aria-hidden="true" className="tape start-1/2 -top-3 z-10 -ms-11 -rotate-6" />
              <motion.div
                initial={{ rotate: 2.5 }}
                whileHover={{ rotate: 0 }}
                className="border-2 border-ink bg-sheet p-7 text-center shadow-[8px_10px_0_var(--color-ink)]"
              >
                <h2 className="font-semibold">{t.ratingTitle}</h2>
                <p className="display mt-2 text-8xl" dir="ltr">
                  {brief.rating.value}
                </p>
                <p className="text-ink-soft">{t.outOf}</p>
                <div aria-hidden="true" className="relative mx-auto my-3 w-fit" dir="ltr">
                  <div className="flex gap-1 text-paper-deep">
                    {STARS.map((i) => (
                      <Star key={i} size={28} fill="currentColor" />
                    ))}
                  </div>
                  <div className="absolute inset-y-0 left-0 flex gap-1 overflow-hidden text-date" style={{ width: `${(brief.rating.value / 5) * 100}%` }}>
                    {STARS.map((i) => (
                      <Star key={i} size={28} fill="currentColor" className="shrink-0" />
                    ))}
                  </div>
                </div>
                <p className="font-medium">
                  {brief.rating.count} {t.reviews}
                </p>
              </motion.div>
            </div>
          </section>

          <section id="hours" className="border-y-2 border-ink bg-paper-deep">
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 md:py-24">
              <h2 className="display h-sec">{t.hoursTitle}</h2>
              <p className="mt-4 max-w-xl text-lg">{t.hoursBody}</p>

              <div aria-hidden="true" className="mt-12">
                <div className="flex justify-between">
                  <Sun className="h-14 w-14 text-ink" />
                  <Moon className="h-14 w-14 text-palm" />
                </div>
                <div className="relative mt-3 h-7 rounded-full border-2 border-ink bg-paper">
                  <div
                    data-span
                    className={`absolute inset-y-0 rounded-full bg-palm ${lang === "ar" ? "origin-right" : "origin-left"}`}
                    style={{ insetInlineStart: OPEN_AT, width: OPEN_FOR }}
                  />
                </div>
                <div className="relative mt-2 h-7 text-sm font-semibold">
                  <span className="absolute" style={{ insetInlineStart: OPEN_AT }}>
                    {t.opens}
                  </span>
                  <span className="absolute" style={{ insetInlineEnd: CLOSED_AFTER }}>
                    {t.closes}
                  </span>
                </div>
              </div>

              <motion.ul {...inView} className="mt-10 grid gap-x-12 md:grid-cols-2">
                {brief.openingHours.map(({ day, hours }) => (
                  <motion.li key={day} variants={item} className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-dashed border-ink/50 py-3">
                    <span className="display text-2xl">{dayName(day, lang)}</span>
                    <span className="font-medium">{hoursText(hours, lang)}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </section>

          <section id="find" className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-8 md:grid-cols-[.8fr_1.2fr] md:py-28">
            <motion.div {...inView}>
              <motion.h2 variants={item} className="display h-sec">
                {t.findTitle}
              </motion.h2>
              <motion.address variants={item} className="mt-6 max-w-sm text-xl not-italic">
                {t.address}
              </motion.address>
              <motion.div variants={item} className="mt-8">
                <a href={brief.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn">
                  <MapPin size={18} aria-hidden="true" />
                  {t.openMap}
                </a>
              </motion.div>
            </motion.div>
            <div className="relative min-w-0">
              <div className="-rotate-1 border-2 border-ink bg-sheet p-3 shadow-[8px_10px_0_var(--color-paper-deep)]">
                <iframe title={t.mapTitle} src={map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-[360px] w-full border-0 md:h-[460px]" />
              </div>
              <span aria-hidden="true" className="tape end-6 -top-2 rotate-6" />
            </div>
          </section>

          <section id="contact" className="relative bg-palm text-paper">
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 md:py-28">
              <h2 className="display h-sec max-w-3xl">{t.contactTitle}</h2>
              <p className="mt-4 text-lg">{t.contactBody}</p>
              <a href={tel} className="display mt-8 inline-block min-h-11 text-[clamp(2rem,8vw,6rem)] underline decoration-date decoration-4 underline-offset-8">
                <bdi dir="ltr" className="whitespace-nowrap">
                  {brief.phone}
                </bdi>
              </a>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={tel} className="btn border-paper! bg-paper text-ink">
                  <Phone size={18} aria-hidden="true" />
                  {t.call}
                </a>
                {brief.whatsappUrl && (
                  <a href={brief.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn">
                    <MessageCircle size={18} aria-hidden="true" />
                    {t.whatsapp}
                  </a>
                )}
              </div>
              <Cup className="absolute end-10 bottom-10 hidden h-40 w-40 -rotate-6 text-date md:block" />
            </div>
          </section>
        </main>

        <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-10 sm:px-8">
          <div>
            <p className="display text-3xl">{t.name}</p>
            <p className="text-ink-soft">{t.address}</p>
          </div>
          <a href="#top" className="flex min-h-11 items-center font-semibold underline underline-offset-4">
            {t.top}
          </a>
        </footer>
      </div>
    </MotionConfig>
  );
}
