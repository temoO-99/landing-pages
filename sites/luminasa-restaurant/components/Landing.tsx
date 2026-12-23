"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, Languages, MapPin, Menu, MessageCircle, Phone, Star, X } from "lucide-react";
import brief from "@/brief.json";
import { copy, type Lang } from "@/lib/content";
import CapizWindow from "./CapizWindow";
import Week from "./Week";

const spring = { type: "spring", stiffness: 260, damping: 24 } as const;
const press = { whileHover: { y: -3 }, whileTap: { scale: 0.97 }, transition: spring };
const sections = ["about", "hours", "rating", "find", "contact"] as const;
const tel = "#contact";

/** A zero-height marker that stays in normal flow, so links land correctly on stacked cards. */
const Anchor = ({ id }: { id: string }) => <span id={id} className="anchor" />;

export default function Landing() {
  const [lang, setLang] = useState<Lang>(brief.languages.primary as Lang);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const t = copy[lang];
  const { lat, lng } = brief.location;

  useEffect(() => {
    document.documentElement.lang = lang;
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [lang]);

  // Stacked cards: stick under the header, or (if taller than the screen) once their bottom is in view.
  useEffect(() => {
    const el = root.current!;
    const header = el.querySelector<HTMLElement>(".bar")!;
    const cards = [...el.querySelectorAll<HTMLElement>(".card")];
    const place = () => {
      const h = header.offsetHeight;
      el.style.setProperty("--header", `${h}px`);
      cards.forEach((c) => (c.style.top = `${Math.min(h, window.innerHeight - c.offsetHeight)}px`));
    };
    const ro = new ResizeObserver(() => {
      place();
      ScrollTrigger.refresh();
    });
    [header, ...cards].forEach((n) => ro.observe(n));
    window.addEventListener("resize", place);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", place);
    };
  }, []);

  // Clip-path transitions: each card opens out from an arched window as it arrives.
  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".card").forEach((card) => {
          gsap.fromTo(
            card,
            { clipPath: "inset(0% 4% 0% 4% round 140px 140px 0px 0px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 28px 28px 0px 0px)",
              ease: "none",
              scrollTrigger: { trigger: card.previousElementSibling, start: "top bottom", end: "top 55%", scrub: true },
            },
          );
        });
      });
    },
    { scope: root },
  );

  // A keyboard user may focus a control that a later card is covering: bring its card back.
  const reveal = (e: React.FocusEvent) => {
    const target = e.target as HTMLElement;
    const card = target.closest<HTMLElement>(".card");
    if (!card || !target.matches(":focus-visible")) return;
    const r = target.getBoundingClientRect();
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    if (hit && target.contains(hit)) return;
    const anchor = card.previousElementSibling as HTMLElement;
    const offset = r.top - card.getBoundingClientRect().top;
    window.scrollTo(0, anchor.getBoundingClientRect().top + window.scrollY + Math.max(0, offset - window.innerHeight / 3));
  };

  const links = sections.map((s) => (
    <a key={s} href={`#${s}`} onClick={() => setOpen(false)}>{t.nav[s]}</a>
  ));

  const actions = (
    <div className="actions">
      <motion.a {...press} className="btn btn-solid" href={tel}>
        <Phone aria-hidden size={20} /> {t.call}
      </motion.a>
      {brief.whatsappUrl && (
        <motion.a {...press} className="btn" href={brief.whatsappUrl} >
          <MessageCircle aria-hidden size={20} /> {t.whatsapp}
        </motion.a>
      )}
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="site">
        <a className="skip" href="#content">{t.skip}</a>

        <header className="bar">
          <a href="#top" className="wordmark">{t.mark}</a>
          <nav aria-label={t.navLabel} className="links">{links}</nav>
          <div className="tools">
            <button type="button" data-lang-toggle className="tool" aria-label={t.switchLabel} onClick={() => setLang(lang === "en" ? "ar" : "en")}>
              <Languages aria-hidden size={18} />
              <span lang={lang === "en" ? "ar" : "en"}>{t.switchTo}</span>
            </button>
            <button type="button" className="tool burger" aria-expanded={open} aria-label={open ? t.close : t.menu} onClick={() => setOpen(!open)}>
              {open ? <X aria-hidden /> : <Menu aria-hidden />}
            </button>
          </div>
          <AnimatePresence>
            {open && (
              <motion.nav
                className="drawer"
                aria-label={t.navLabel}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={spring}
                onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
              >
                {links}
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main id="content" tabIndex={-1} onFocus={reveal}>
          <Anchor id="top" />
          <section className="hero">
            <CapizWindow />
            <motion.div className="hero-copy" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, stiffness: 90, delay: 0.5 }}>
              <h1>
                <span className="hero-name">{t.nameTop}</span>{" "}
                <span className="hero-kind">{t.nameBottom}</span>
              </h1>
              <p>{t.lede}</p>
              {actions}
            </motion.div>
          </section>

          <Anchor id="about" />
          <section className="card about" aria-labelledby="about-title">
            <div className="wrap split">
              <h2 id="about-title" className="title">{t.aboutTitle}</h2>
              <div className="prose">
                <p className="big">{t.aboutBody}</p>
                <p>{t.aboutInvite}</p>
              </div>
            </div>
            <div className="banig" aria-hidden="true" />
          </section>

          <Anchor id="hours" />
          <Week t={t} lang={lang} />

          <Anchor id="rating" />
          <section className="card rating" aria-labelledby="rating-title">
            <div className="wrap">
              <h2 id="rating-title" className="title">{t.ratingTitle}</h2>
              <p className="score" dir="ltr">{brief.rating.value}</p>
              <div className="stars" role="img" aria-label={t.ratingAlt} dir="ltr">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} className="star">
                    <Star aria-hidden />
                    <span style={{ width: `${Math.min(1, Math.max(0, brief.rating.value - i)) * 100}%` }}>
                      <Star aria-hidden />
                    </span>
                  </span>
                ))}
              </div>
              <p>{t.ratingBody}</p>
            </div>
          </section>

          <Anchor id="find" />
          <section className="card find" aria-labelledby="find-title">
            <div className="wrap split">
              <div className="prose">
                <h2 id="find-title" className="title">{t.findTitle}</h2>
                <address>{t.address}</address>
                <motion.a {...press} className="btn btn-solid" href={brief.mapsUrl} target="_blank" rel="noreferrer">
                  <MapPin aria-hidden size={20} /> {t.directions}
                </motion.a>
              </div>
              <div className="map">
                <iframe title={t.mapTitle} src={`https://maps.google.com/maps?q=${lat},${lng}&z=11&output=embed`} loading="lazy" />
              </div>
            </div>
          </section>

          <Anchor id="contact" />
          <section className="card contact" aria-labelledby="contact-title">
            <div className="wrap">
              <h2 id="contact-title" className="title">{t.contactTitle}</h2>
              <p>{t.contactBody}</p>
              <a className="number" href={tel} dir="ltr">{brief.phone}</a>
              {actions}
            </div>
          </section>
        </main>

        <footer className="foot">
          <div>
            <p className="wordmark">{t.mark}</p>
            <p>{t.footer}</p>
          </div>
          <a className="btn" href="#top">
            <ArrowUp aria-hidden size={18} /> {t.top}
          </a>
        </footer>
      </div>
    </MotionConfig>
  );
}
