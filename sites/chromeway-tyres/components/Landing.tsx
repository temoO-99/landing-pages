"use client";
import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, ChevronDown, ChevronsRight, Globe, MapPin, MessageCircle, Pause, Phone, Play } from "lucide-react";
import brief from "@/brief.json";
import { COPY, type Lang } from "./copy";
import { Dial, Wheel } from "./Art";
import Magnetic from "./Magnetic";

const toHour = (t: string) => {
  const [n, half] = t.split(" ");
  return (Number(n) % 12) + (half === "PM" ? 12 : 0);
};

const span = (hours: string) => {
  if (hours === "Closed") return null;
  const [from, to] = hours.split(" to ").map(toHour);
  return { start: (from / 24) * 100, width: ((to - from) / 24) * 100 };
};

export default function Landing() {
  const [lang, setLang] = useState<Lang>("en");
  const [paused, setPaused] = useState(false);
  const [today, setToday] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const t = COPY[lang];
  const { lat, lng } = brief.location;
  const tel = "#contact";

  useEffect(() => {
    setToday(new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "Asia/Dubai" }).format(new Date()));
  }, []);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [lang]);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const hero = { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 };
        gsap.to(".wheel-spin", { rotation: 200, svgOrigin: "500 500", ease: "none", scrollTrigger: hero });
        gsap.to(".streak", { xPercent: (i) => (i % 2 ? -45 : 45), ease: "none", scrollTrigger: hero });
        gsap.from(".bar", {
          scaleX: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: ".week", start: "top 80%", once: true },
        });
        const dial = { trigger: ".dial", start: "top 80%", once: true };
        gsap.from(".dial-needle", { rotation: -90, svgOrigin: "200 200", duration: 1.6, ease: "elastic.out(1, 0.6)", scrollTrigger: dial });
        gsap.from(".dial-arc", { attr: { "stroke-dasharray": "0 100" }, duration: 1.1, ease: "power2.out", scrollTrigger: dial });
      });
    },
    { scope: root },
  );

  const navItems = [
    ["about", t.nav.about],
    ["hours", t.nav.hours],
    ["rating", t.nav.rating],
    ["find", t.nav.find],
  ];

  const ticker = [t.name, t.category, t.place, `${brief.rating.value} ${t.ratingOutOf} – ${lang === "ar" ? "تقييم تجريبي" : "sample rating"}`];

  const actions = (
    <div className="actions">
      <Magnetic href={tel} className="btn btn-chrome">
        <Phone aria-hidden="true" size={20} />
        <span>{t.callNow}</span>
      </Magnetic>
      {brief.whatsappUrl && (
        <Magnetic href={brief.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
          <MessageCircle aria-hidden="true" size={20} />
          <span>{t.whatsapp}</span>
        </Magnetic>
      )}
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="site">
        <a href="#main" className="skip">
          {t.skip}
        </a>

        <header className="bar-top">
          <a href="#top" className="brand">
            {t.name}
          </a>
          <nav aria-label={t.navLabel}>
            <ul>
              {navItems.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <button type="button" data-lang-toggle className="lang" onClick={() => setLang(lang === "en" ? "ar" : "en")}>
            <Globe aria-hidden="true" size={18} />
            <span lang={t.toggleLang}>{t.toggle}</span>
          </button>
        </header>

        <main id="main" tabIndex={-1}>
          <section className="hero" id="top">
            <div className="streaks" aria-hidden="true">
              {Array.from({ length: 9 }, (_, i) => (
                <span key={i} className="streak" />
              ))}
            </div>
            <motion.div className="hero-copy" initial={{ x: -60 }} animate={{ x: 0 }} transition={{ type: "spring", stiffness: 90, damping: 16 }}>
              <h1 className="wordmark">
                <span className="wm-1">{t.wordmark[0]}</span> <span className="wm-2">{t.wordmark[1]}</span>{" "}
                <span className="wm-3">{t.wordmark[2]}</span>
              </h1>
              <p className="hero-sub">
                {t.category} – {t.place}
              </p>
              {actions}
            </motion.div>
            <div className="wheel-stage">
              <div className="wheel">
                <Wheel />
              </div>
              <a href="#about" className="cue">
                <span>{t.scroll}</span>
                <ChevronDown aria-hidden="true" size={22} />
              </a>
            </div>
          </section>

          <div className="ticker" data-paused={paused}>
            <div className="ticker-window" dir="ltr">
              <div className="ticker-track">
                {[0, 1].map((group) => (
                  <ul key={group} aria-hidden={group === 1 || undefined}>
                    {[...ticker, ...ticker].map((item, i) => (
                      <li key={i} aria-hidden={i >= ticker.length || undefined}>
                        <span dir={lang === "ar" ? "rtl" : "ltr"}>{item}</span>
                        <ChevronsRight aria-hidden="true" size={22} />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
            <button type="button" className="ticker-btn" aria-label={paused ? t.play : t.pause} onClick={() => setPaused(!paused)}>
              {paused ? <Play aria-hidden="true" size={18} /> : <Pause aria-hidden="true" size={18} />}
            </button>
          </div>

          <section id="about" className="band band-silver about">
            <div className="wrap split">
              <h2>{t.aboutTitle}</h2>
              <div>
                <p className="lead">{t.aboutBody}</p>
                <a href="#find" className="text-link">
                  <MapPin aria-hidden="true" size={20} />
                  <span>{t.aboutLink}</span>
                </a>
              </div>
            </div>
          </section>

          <section id="hours" className="band band-night">
            <div className="wrap">
              <h2>{t.hoursTitle}</h2>
              <p className="lead">{t.hoursNote}</p>
              <ul className="week">
                {brief.openingHours.map(({ day, hours }) => {
                  const s = span(hours);
                  return (
                    <li key={day} data-today={today === day || undefined}>
                      <span className="day">
                        {t.days(day)}
                        {today === day && <em>{t.today}</em>}
                      </span>
                      <span className="track" aria-hidden="true">
                        {s && <span className="bar" style={{ insetInlineStart: `${s.start}%`, width: `${s.width}%` }} />}
                      </span>
                      <span className="time">{t.hours(hours)}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          <section id="rating" className="band band-cobalt">
            <div className="wrap split split-center">
              <Dial value={brief.rating.value} />
              <div>
                <h2>{t.ratingTitle}</h2>
                <p className="score">
                  <bdi>{brief.rating.value}</bdi> <span>{t.ratingOutOf}</span>
                </p>
                <p className="lead">{t.ratingBody}</p>
              </div>
            </div>
          </section>

          <section id="find" className="band band-silver">
            <div className="wrap split">
              <div>
                <h2>{t.findTitle}</h2>
                <address className="lead">{t.address}</address>
                <a href={brief.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-night">
                  <span>{t.openMaps}</span>
                  <ArrowUpRight aria-hidden="true" size={20} className="flip" />
                </a>
              </div>
              <div className="bezel">
                <iframe
                  title={t.mapTitle}
                  src={`https://maps.google.com/maps?q=${lat},${lng}&z=11&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </section>

          <section id="contact" className="band band-night contact">
            <div className="wrap">
              <h2>{t.contactTitle}</h2>
              <a href={tel} className="phone">
                <bdi dir="ltr">{brief.phone}</bdi>
              </a>
              {actions}
            </div>
          </section>
        </main>

        <footer className="foot">
          <div className="wrap">
            <p className="foot-name">{t.name}</p>
            <p>{t.address}</p>
            <a href={tel}>
              <bdi dir="ltr">{brief.phone}</bdi>
            </a>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
