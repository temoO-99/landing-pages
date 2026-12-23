"use client";
import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, MessageCircle, Pause, Phone, Play, Star } from "lucide-react";
import brief from "@/brief.json";
import { copy, type Lang } from "./copy";
import { Charcoal, Enso, River } from "./Art";
import Magnetic from "./Magnetic";

const SECTIONS = ["about", "hours", "find", "contact"] as const;

function Fade({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function Site() {
  const [lang, setLang] = useState<Lang>(brief.languages.primary as Lang);
  const [paused, setPaused] = useState(false);
  const [today, setToday] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const t = copy[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";
  const tel = "#contact";
  const { lat, lng } = brief.location;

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
        // Signature 1: the two rivers of smoke rise from the coals.
        gsap.from(".rise", { scaleY: 0, svgOrigin: "0 1040", duration: 3.2, ease: "power2.inOut", stagger: 0.35 });
        // Signature 2: the day's opening span draws itself as you scroll to it.
        gsap.from(".span-open", {
          scaleX: 0,
          ease: "none",
          scrollTrigger: { trigger: ".day", start: "top 92%", end: "top 50%", scrub: 0.6 },
        });
      });
    },
    { scope: root },
  );

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} lang={lang} dir={dir} className="site">
        <a href="#main" className="skip">{t.skip}</a>

        <header className="bar">
          <a href="#top" className="mark" lang="ar">{brief.name}</a>
          <nav aria-label={t.navLabel}>
            <ul>
              {SECTIONS.map((s) => (
                <li key={s}><a href={`#${s}`}>{t.nav[s]}</a></li>
              ))}
            </ul>
          </nav>
          <button type="button" data-lang-toggle className="lang" onClick={() => setLang(lang === "ar" ? "en" : "ar")}>
            <span lang={lang === "ar" ? "en" : "ar"}>{t.toggle}</span>
          </button>
        </header>

        <main id="main">
          <section id="top" className="hero">
            <River side="left" />
            <River side="right" />
            <p className="vertical hero-vertical">{t.city}</p>
            <div className="hero-core">
              <Enso className="hero-enso" />
              <h1>
                <span className="name" lang="ar">{brief.name}</span>
                <span className="name-latin">{t.nameLatin}</span>
              </h1>
              <p className="hero-sub">{t.category}<span className="tick" aria-hidden="true" />{t.city}</p>
              <p className="hero-rating">
                <Star size={15} aria-hidden="true" />
                <span><bdi>{brief.rating.value}</bdi> {t.ratingLabel} (<bdi>{brief.rating.count}</bdi> {t.reviews})</span>
              </p>
              <div className="actions">
                <Magnetic href={tel}><Phone size={18} aria-hidden="true" />{t.call}</Magnetic>
                <Magnetic href="#find" variant="line"><MapPin size={18} aria-hidden="true" />{t.directions}</Magnetic>
              </div>
            </div>
            <a href="#about" className="cue">
              <span>{t.scroll}</span>
              <i aria-hidden="true" />
            </a>
            <Charcoal />
          </section>

          <div className="ticker" data-paused={paused}>
            <div className="ticker-window" dir="ltr">
              <div className="ticker-track">
                {[0, 1].map((half) => (
                  <ul key={half} aria-hidden={half === 1 || undefined}>
                    {[...t.ticker, ...t.ticker].map((item, i) => (
                      <li key={i} aria-hidden={i >= t.ticker.length || undefined}>
                        <span dir={dir}>{item}</span>
                        <i aria-hidden="true" />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
            <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? t.play : t.pause}>
              {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
            </button>
          </div>

          <section id="about" className="wrap about">
            <p className="vertical" aria-hidden="true">{t.aboutVertical}</p>
            <Fade>
              <h2 className="statement">{t.aboutTitle}</h2>
              <p className="body">{t.aboutBody}</p>
            </Fade>
          </section>

          <section id="hours" className="wrap hours">
            <Fade className="head">
              <h2>{t.hoursTitle}</h2>
              <p className="body">{t.hoursLead}</p>
            </Fade>
            <div>
              <div className="day" aria-hidden="true">
                <div className="day-line"><span className="span-open" /></div>
                <div className="day-labels">
                  {[0, 25, 77.08, 100].map((pos, i) => (
                    <span key={pos} style={{ insetInlineStart: `${pos}%` }} data-edge={i === 0 ? "start" : i === 3 ? "end" : undefined}>
                      <b>{t.axis[i]}</b>
                    </span>
                  ))}
                </div>
              </div>
              <dl className="week">
                {brief.openingHours.map((d) => (
                  <div key={d.day} data-today={d.day === today || undefined}>
                    <dt>
                      {t.days[d.day]}
                      {d.day === today && <em>{t.today}</em>}
                    </dt>
                    <dd>{t.hoursValue}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className="rating" aria-labelledby="rating-title">
            <Fade className="rating-inner">
              <h2 id="rating-title">{t.ratingTitle}</h2>
              <div className="seal">
                <Enso className="seal-ring" />
                <p><bdi className="score">{brief.rating.value}</bdi><span>{t.outOf}</span></p>
              </div>
              <p className="rating-count"><bdi>{brief.rating.count}</bdi> {t.reviews}</p>
              <p className="body">{t.ratingBody}</p>
            </Fade>
          </section>

          <section id="find" className="wrap find">
            <Fade className="head">
              <h2>{t.findTitle}</h2>
              <p className="body">{t.findBody}</p>
              <address dir="auto">{lang === "ar" ? "عنوان تجريبي، الرياض، المملكة العربية السعودية" : brief.address}</address>
              <Magnetic href={brief.mapsUrl} variant="line" external>
                <MapPin size={18} aria-hidden="true" />{t.openMaps}
              </Magnetic>
            </Fade>
            <div className="map">
              <iframe
                title={t.mapTitle}
                src={`https://maps.google.com/maps?q=${lat},${lng}&z=11&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </section>

          <section id="contact" className="contact">
            <Fade className="contact-inner">
              <h2>{t.contactTitle}</h2>
              <p className="body">{t.contactBody}</p>
              <a className="phone" href={tel} dir="ltr">{brief.phone}</a>
              <div className="actions">
                <Magnetic href={tel}><Phone size={18} aria-hidden="true" />{t.call}</Magnetic>
                {brief.whatsappUrl && (
                  <Magnetic href={brief.whatsappUrl} variant="line">
                    <MessageCircle size={18} aria-hidden="true" />{t.whatsapp}
                  </Magnetic>
                )}
              </div>
            </Fade>
          </section>
        </main>

        <footer className="foot">
          <p className="foot-name" lang="ar">{brief.name}</p>
          <p>{t.footerLine}</p>
          <a href="#top">{t.top}</a>
        </footer>
      </div>
    </MotionConfig>
  );
}
