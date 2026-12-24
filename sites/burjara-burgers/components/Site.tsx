"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MessageCircle, MapPin, Navigation, Phone, Star } from "lucide-react";
import brief from "@/brief.json";
import { COPY, HOURS, type Lang } from "./content";
import Rawshan from "./Rawshan";
import { CursorGlow, TiltCard } from "./effects";

const { lat, lng } = brief.location;
const tel = "#contact";

/** Current weekday and hour in Jeddah. */
function jeddahNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Riyadh",
    weekday: "long",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const day = parts.find((p) => p.type === "weekday")!.value;
  const hour = Number(parts.find((p) => p.type === "hour")!.value);
  const i = HOURS.findIndex((h) => h.day === day);
  const today = HOURS[i];
  const yesterday = HOURS[(i + 6) % 7];
  const open = hour >= today.open || hour < yesterday.close;
  return { day, open };
}

export default function Site() {
  const [lang, setLang] = useState<Lang>(brief.languages.primary as Lang);
  const [now, setNow] = useState<{ day: string; open: boolean } | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const t = COPY[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    const tick = () => setNow(jeddahNow());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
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
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".rawshan", { opacity: 0, y: 30, duration: 0.8 })
          .from(".intro", { opacity: 0, y: 24, duration: 0.7, stagger: 0.12 }, "-=0.5")
          .to(".rw-leaf-l", { scaleX: 0.16, transformOrigin: "left center", duration: 1.3, ease: "power2.inOut", stagger: 0.14 }, "-=0.6")
          .to(".rw-leaf-r", { scaleX: 0.16, transformOrigin: "right center", duration: 1.3, ease: "power2.inOut", stagger: 0.14 }, "<")
          .from(".rawshan-mark", { opacity: 0, scale: 0.7, duration: 0.7 }, "-=0.6");

        gsap.from(".bar-fill", {
          scaleX: 0,
          duration: 1,
          ease: "power2.out",
          stagger: 0.09,
          scrollTrigger: { trigger: ".week", start: "top 80%", once: true },
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".rw-leaf-l", { scaleX: 0.16, transformOrigin: "left center" });
        gsap.set(".rw-leaf-r", { scaleX: 0.16, transformOrigin: "right center" });
      });
    },
    { scope: root },
  );

  const links = [
    ["about", t.nav.about],
    ["hours", t.nav.hours],
    ["find", t.nav.find],
    ["contact", t.nav.contact],
  ] as const;

  return (
    <div ref={root} lang={lang} dir={dir} className="site">
      <a href="#main" className="skip">
        {t.skip}
      </a>

      <header className="topbar">
        <div className="wrap topbar-row">
          <a href="#top" className="mark">
            {t.wordmark}
          </a>
          <nav aria-label={t.navLabel} className="nav">
            {links.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            data-lang-toggle
            className="lang"
            lang={lang === "ar" ? "en" : "ar"}
            aria-label={t.toggleLabel}
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
          >
            {t.toggle}
          </button>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section id="top" className="hero dark">
          <CursorGlow />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1 className="intro">
                <span className="h1-name">{t.wordmark}</span>
                <span className="h1-branch">{t.branch}</span>
              </h1>
              <p className="intro lead">{t.lead}</p>
              <div className="intro actions">
                <a className="btn btn-gold" href={tel}>
                  <Phone aria-hidden="true" />
                  {t.call}
                </a>
                <a className="btn btn-line" href={brief.mapsUrl} target="_blank" rel="noopener noreferrer">
                  <Navigation aria-hidden="true" />
                  {t.directions}
                </a>
              </div>
            </div>
            <Rawshan />
          </div>
        </section>

        <Chapter id="about" title={t.aboutTitle} big={t.aboutBig}>
          <div className="prose">
            {t.aboutBody.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Chapter>

        <Chapter id="hours" title={t.hoursTitle} big={t.hoursBig} tone="dark">
          <p className="status" data-open={now?.open}>
            {now ? (now.open ? t.openNow : t.closedNow) : "\u00a0"}
          </p>
          <div className="week">
            <div className="axis" aria-hidden="true">
              {t.axis.map((a, i) => (
                <span key={i}>{a}</span>
              ))}
            </div>
            <ul>
              {HOURS.map((h) => {
                const start = (h.open - 12) / 24;
                const length = (h.close + 24 - h.open) / 24;
                const isToday = now?.day === h.day;
                return (
                  <li key={h.day} className={isToday ? "is-today" : undefined}>
                    <div className="day-row">
                      <span className="day">
                        {h.label[lang].day}
                        {isToday && <span className="today">{t.today}</span>}
                      </span>
                      <span className="time">{h.label[lang].hours}</span>
                    </div>
                    <div className="bar" aria-hidden="true">
                      <span className="bar-fill" style={{ insetInlineStart: `${start * 100}%`, width: `${length * 100}%` }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <p className="fine">{t.hoursNote}</p>
        </Chapter>

        <Chapter id="rating" title={t.ratingTitle} big={t.ratingBig}>
          <TiltCard className="rating">
            <p className="score" dir="ltr">
              {brief.rating.value}
            </p>
            <div>
              <div className="stars" role="img" aria-label={t.ratingOutOf} dir="ltr">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} className="star">
                    <Star aria-hidden="true" />
                    <span style={{ width: `${Math.min(1, Math.max(0, brief.rating.value - i)) * 100}%` }}>
                      <Star aria-hidden="true" fill="currentColor" />
                    </span>
                  </span>
                ))}
              </div>
              <p className="rating-source">{t.ratingSource}</p>
              <p>{t.ratingCount}</p>
            </div>
          </TiltCard>
          <p className="fine">{t.ratingWhen}</p>
        </Chapter>

        <Chapter id="find" title={t.findTitle} big={t.findBig}>
          <address className="address">
            <MapPin aria-hidden="true" />
            <span>
              {t.address}
              {lang === "ar" && (
                <span lang="en" dir="ltr" className="address-en">
                  {brief.address}
                </span>
              )}
            </span>
          </address>
          <div className="map">
            <iframe
              title={t.mapTitle}
              src={`https://maps.google.com/maps?q=${lat},${lng}&z=11&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a className="btn btn-green" href={brief.mapsUrl} target="_blank" rel="noopener noreferrer">
            <Navigation aria-hidden="true" />
            {t.directions}
          </a>
        </Chapter>

        <Chapter id="contact" title={t.contactTitle} big={t.contactBig} tone="dark" glow>
          <div className="cards">
            <TiltCard href={tel} className="contact-card">
              <Phone aria-hidden="true" />
              <span className="card-label">{t.phoneLabel}</span>
              <bdi dir="ltr" className="card-value">
                {brief.phone}
              </bdi>
            </TiltCard>
            {brief.whatsappUrl && (
              <TiltCard href={brief.whatsappUrl} external className="contact-card">
                <MessageCircle aria-hidden="true" />
                <span className="card-label">{t.waLabel}</span>
                <span className="card-value">{t.waText}</span>
              </TiltCard>
            )}
          </div>
        </Chapter>
      </main>

      <footer className="foot dark">
        <div className="wrap foot-row">
          <div>
            <p className="foot-name">
              <bdi>{brief.name}</bdi>
            </p>
            <p>{t.footer}</p>
          </div>
          <a href="#top" className="btn btn-line">
            {t.top}
          </a>
        </div>
      </footer>
    </div>
  );
}

function Chapter({
  id,
  title,
  big,
  tone,
  glow,
  children,
}: {
  id: string;
  title: string;
  big: string;
  tone?: "dark";
  glow?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`chapter ${tone ?? "light"}`} aria-labelledby={`${id}-title`}>
      {glow && <CursorGlow />}
      <div className="wrap chapter-grid">
        <div className="side">
          <h2 id={`${id}-title`}>{title}</h2>
        </div>
        <div className="column">
          <p className="big">{big}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
