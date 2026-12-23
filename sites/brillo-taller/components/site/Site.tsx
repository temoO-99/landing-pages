"use client";

import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { MapPin, Navigation, Phone } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import brief from "@/brief.json";
import { copy, mapEmbed, tel, type Lang } from "@/lib/copy";
import Hero from "./Hero";
import Band from "./Band";
import Rating from "./Rating";
import Hours from "./Hours";

const link = "inline-flex min-h-11 items-center px-2 font-medium underline-offset-4 hover:underline";

export default function Site() {
  const [lang, setLang] = useState<Lang>("es");
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    // Text lengths change with the language, so pinned sections need new measurements.
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [lang]);

  return (
    <MotionConfig reducedMotion="user">
      <div lang={lang} dir="ltr">
        <a href="#contenido" className="btn btn-hazard sr-only focus:not-sr-only focus:!fixed focus:left-3 focus:top-3 focus:z-50">
          {t.skip}
        </a>

        <header className="sticky top-0 z-40 border-b-2 border-asphalt bg-slab">
          <nav aria-label={t.nav} className="mx-auto flex h-16 max-w-[1360px] items-center gap-2 px-4 md:px-8">
            <a href="#inicio" className="display mr-auto flex min-h-11 items-center text-[1.35rem] md:text-3xl">
              {brief.name}
            </a>
            <a href="#horario" className={`${link} max-md:hidden`}>{t.hoursNav}</a>
            <a href="#ubicacion" className={`${link} max-md:hidden`}>{t.findNav}</a>
            <button
              type="button"
              data-lang-toggle
              aria-label={t.toggleLabel}
              onClick={() => setLang(lang === "es" ? "en" : "es")}
              className="min-h-11 min-w-11 cursor-pointer border-2 border-asphalt font-bold hover:bg-asphalt hover:text-slab"
            >
              {t.toggle}
            </button>
            <a href={tel} className="btn btn-hazard min-w-11 !px-3" aria-label={`${t.call} ${brief.phone}`}>
              <Phone size={18} aria-hidden />
              <span className="max-sm:hidden">{t.call}</span>
            </a>
          </nav>
        </header>

        <main id="contenido">
          <Hero t={t} />
          <Band t={t} />
          <Rating t={t} lang={lang} />
          <Hours t={t} lang={lang} />

          <section id="ubicacion" aria-labelledby="find-h" className="border-t-2 border-asphalt bg-concrete">
            <div className="mx-auto grid max-w-[1360px] gap-8 px-4 py-20 md:px-8 lg:grid-cols-[2fr_3fr] lg:items-end">
              <div>
                <h2 id="find-h" className="display text-[clamp(2.75rem,13vw,6rem)]">{t.findTitle}</h2>
                <address className="mt-6 flex gap-3 text-xl not-italic leading-snug">
                  <MapPin className="mt-1 shrink-0" aria-hidden />
                  {brief.address}
                </address>
                <motion.a
                  href={brief.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-hazard mt-8"
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 600, damping: 18 }}
                >
                  <Navigation size={18} aria-hidden />
                  {t.openMap}
                </motion.a>
              </div>
              <div className="hazard p-3">
                <iframe
                  src={mapEmbed}
                  title={t.mapTitle}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-[360px] w-full border-2 border-asphalt bg-slab grayscale md:h-[480px]"
                />
              </div>
            </div>
          </section>

          <section id="contacto" aria-labelledby="contact-h" className="border-t-2 border-asphalt bg-hazard">
            <div className="mx-auto max-w-[1360px] px-4 py-20 md:px-8">
              <h2 id="contact-h" className="display text-6xl md:text-8xl">{t.contactTitle}</h2>
              <p className="mt-4 text-xl">{t.contactBody}</p>
              <motion.a
                href={tel}
                className="display mt-8 flex min-h-20 w-full items-center justify-center gap-4 bg-asphalt px-3 py-6 text-[clamp(2.2rem,9.5vw,8.5rem)] text-hazard"
                whileHover={{ y: -6 }}
                whileTap={{ y: 2 }}
                transition={{ type: "spring", stiffness: 600, damping: 18 }}
              >
                <Phone className="size-[0.6em] shrink-0 max-sm:hidden" aria-hidden />
                <span className="whitespace-nowrap">{brief.phone}</span>
              </motion.a>
            </div>
          </section>
        </main>

        <footer className="on-dark bg-asphalt text-slab">
          <div className="hazard h-3" aria-hidden />
          <div className="mx-auto flex max-w-[1360px] flex-wrap items-end justify-between gap-6 px-4 py-10 md:px-8">
            <div>
              <p className="display text-4xl">{brief.name}</p>
              <p className="mt-2">{t.footer}</p>
            </div>
            <a href="#inicio" className={link}>{t.top}</a>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
