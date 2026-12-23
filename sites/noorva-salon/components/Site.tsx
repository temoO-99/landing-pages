"use client";
import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUp, MapPin, MessageCircle, Phone } from "lucide-react";
import brief from "@/brief.json";
import { copy, localHours, type Copy, type Lang } from "./content";
import { CategoryArt, Strands } from "./Art";
import Rating from "./Rating";

const SECTIONS = ["about", "hours", "find", "contact"] as const;
const lift = { whileHover: { x: -4, y: -4 }, whileTap: { x: 0, y: 0 }, transition: { duration: 0.1 } };
const cut = (delay: number, x = 0, y = 0) => ({
  initial: { opacity: 0, x, y },
  animate: { opacity: 1, x: 0, y: 0 },
  transition: { delay, duration: 0.22, ease: [0.2, 0.9, 0.2, 1] as const },
});

function Actions({ t, directions = false }: { t: Copy; directions?: boolean }) {
  return (
    <div className="actions">
      <div className="btn-shadow">
        <motion.a {...lift} className="btn btn-neon" href="#contact">
          <Phone aria-hidden="true" size={20} />
          <span>
            {t.call}
            <bdi dir="ltr">{brief.phone}</bdi>
          </span>
        </motion.a>
      </div>
      {brief.whatsappUrl && (
        <div className="btn-shadow">
          <motion.a {...lift} className="btn" href={brief.whatsappUrl} >
            <MessageCircle aria-hidden="true" size={20} />
            <span>{t.whatsapp}</span>
          </motion.a>
        </div>
      )}
      {directions && (
        <div className="btn-shadow">
          <motion.a {...lift} className="btn" href={brief.mapsUrl} target="_blank" rel="noreferrer">
            <MapPin aria-hidden="true" size={20} />
            <span>{t.directions}</span>
          </motion.a>
        </div>
      )}
    </div>
  );
}

function Band({ t, lang }: { t: Copy; lang: Lang }) {
  const track = useRef<HTMLUListElement>(null);
  const rtl = lang === "ar";
  const move = (step: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li")?.offsetWidth ?? 300;
    el.scrollBy({ left: step * card * (rtl ? -1 : 1), behavior: "smooth" });
  };
  return (
    <section className="band" aria-labelledby="cat-title">
      <div className="wrap band-head">
        <h2 id="cat-title">{t.catTitle}</h2>
        <p>{t.catNote}</p>
        <div className="band-nav">
          <button type="button" onClick={() => move(-1)} aria-label={t.prev}>
            <ArrowLeft aria-hidden="true" className="flip" />
          </button>
          <button type="button" onClick={() => move(1)} aria-label={t.next}>
            <ArrowRight aria-hidden="true" className="flip" />
          </button>
        </div>
      </div>
      <ul ref={track} className="track" tabIndex={0} aria-label={t.bandLabel} data-lenis-prevent-horizontal>
        {t.cats.map((name, i) => (
          <motion.li key={i} className={`card card-${i % 3}`} whileHover={{ y: -12 }} transition={{ duration: 0.12 }}>
            <div className="card-art">
              <CategoryArt index={i} />
            </div>
            <h3>{name}</h3>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

export default function Site() {
  const [lang, setLang] = useState<Lang>("en");
  const [today, setToday] = useState<string | null>(null);
  const t = copy[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";
  const hours = brief.openingHours;

  useEffect(() => {
    setToday(new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "Asia/Muscat" }).format(new Date()));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [lang, dir]);

  return (
    <MotionConfig reducedMotion="user">
      <div lang={lang} dir={dir} className="site">
        <a className="skip" href="#main">{t.skip}</a>

        <header className="topbar">
          <a className="brand" href="#top" dir="ltr">NOORVA</a>
          <nav aria-label={t.navLabel}>
            {SECTIONS.map((s) => (
              <a key={s} href={`#${s}`}>{t.nav[s]}</a>
            ))}
          </nav>
          <button type="button" className="lang" data-lang-toggle aria-label={t.switchLabel} onClick={() => setLang(lang === "en" ? "ar" : "en")}>
            <span lang={lang === "en" ? "ar" : "en"}>{t.switchTo}</span>
          </button>
        </header>

        <main id="main" tabIndex={-1}>
          <section id="top" className="hero">
            <div className="hero-name">
              <motion.h1 {...cut(0.05, 0, 24)}>
                <span className="wordmark" dir="ltr">NOORVA</span>
                <span className="sr-only"> </span>
                <span className="descriptor">{t.descriptor}</span>
              </motion.h1>
            </div>
            <motion.div className="hero-art" {...cut(0.16, 0, -40)} aria-hidden="true">
              <Strands />
            </motion.div>
            <div className="hero-info">
              <p className="lede">{t.lede}</p>
              <Actions t={t} />
            </div>
            <motion.p className="hero-stamp" {...cut(0.32, 40)}>
              <span>{t.daily}</span>
              <strong>{localHours(hours[0].hours, lang)}</strong>
            </motion.p>
          </section>

          <Band t={t} lang={lang} />

          <section id="about" className="about wrap">
            <h2>{t.aboutTitle}</h2>
            <p className="about-body">{t.aboutBody}</p>
            <dl>
              <div>
                <dt>{t.facts.where}</dt>
                <dd>{t.facts.area}</dd>
              </div>
              <div>
                <dt>{t.facts.type}</dt>
                <dd>{t.cats[0]}</dd>
              </div>
              <div>
                <dt>{t.facts.phone}</dt>
                <dd><bdi dir="ltr">{brief.phone}</bdi></dd>
              </div>
            </dl>
          </section>

          <Rating t={t} />

          <section id="hours" className="hours wrap">
            <div className="hours-head">
              <h2>{t.hoursTitle}</h2>
              <p>{t.hoursLead}</p>
            </div>
            <ul className="week">
              {hours.map((h, i) => (
                <li key={h.day} className={h.day === today ? "is-today" : undefined}>
                  <span className="day">{t.days[i]}</span>
                  {h.day === today && <span className="tag">{t.today}</span>}
                  {/* 24-hour column, filled from 9:00 to 21:30 */}
                  <span className="clock" aria-hidden="true"><span /></span>
                  <span className="time">{localHours(h.hours, lang)}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="find" className="find wrap">
            <div className="find-card">
              <h2>{t.findTitle}</h2>
              <address>{t.address}</address>
              <div className="btn-shadow">
                <motion.a {...lift} className="btn btn-neon" href={brief.mapsUrl} target="_blank" rel="noreferrer">
                  <MapPin aria-hidden="true" size={20} />
                  <span>{t.openMaps}</span>
                </motion.a>
              </div>
            </div>
            <div className="map">
              <iframe
                title={t.mapTitle}
                src={`https://maps.google.com/maps?q=${brief.location.lat},${brief.location.lng}&z=11&output=embed`}
                loading="lazy"
              />
            </div>
          </section>

          <section id="contact" className="contact">
            <div className="wrap">
              <h2>{t.contactTitle}</h2>
              <p>{t.contactBody}</p>
              <Actions t={t} directions />
            </div>
          </section>
        </main>

        <footer className="foot wrap">
          <p className="foot-name" dir="ltr">{brief.name}</p>
          <p>{t.address}</p>
          <p><a href="#contact"><bdi dir="ltr">{brief.phone}</bdi></a></p>
          <a className="to-top" href="#top" aria-label={t.top}><ArrowUp aria-hidden="true" /></a>
        </footer>
      </div>
    </MotionConfig>
  );
}
