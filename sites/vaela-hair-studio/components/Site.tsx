"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, MotionConfig } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MapPin, Phone, Star } from "lucide-react";
import brief from "@/brief.json";
import Lock from "./Lock";

const tel = "#contact";
const mapSrc = `https://maps.google.com/maps?q=${brief.location.lat},${brief.location.lng}&z=11&output=embed`;
const nav = [["About", "#about"], ["Hours", "#hours"], ["Rating", "#rating"], ["Find us", "#find-us"]];
const slow = [0.22, 0.61, 0.36, 1] as const;

function Tile({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <motion.section
      id={id}
      className={`tile ${className}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.3, ease: slow }}
    >
      {children}
    </motion.section>
  );
}

function Stars() {
  const fill = `${(brief.rating.value / 5) * 100}%`;
  const row = (cls: string) => (
    <span className="flex w-max gap-1">
      {[0, 1, 2, 3, 4].map((i) => <Star key={i} className={`size-5 ${cls}`} strokeWidth={1.2} />)}
    </span>
  );
  return (
    <span className="relative inline-block text-wine" aria-hidden="true">
      {row("")}
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: fill }}>{row("fill-current")}</span>
    </span>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "America/Chicago" }).format(new Date()));
  }, []);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cover = { trigger: "#top", start: "top top", end: "bottom top", scrub: 0.8 };
      // Each layer of the cover travels at its own depth.
      gsap.to(".layer-back", { yPercent: 16, ease: "none", scrollTrigger: cover });
      gsap.to(".layer-mast", { yPercent: 22, ease: "none", scrollTrigger: cover });
      gsap.to(".layer-mid", { yPercent: -10, xPercent: -4, ease: "none", scrollTrigger: cover });
      gsap.to(".layer-front", { yPercent: -20, xPercent: 5, ease: "none", scrollTrigger: cover });
      gsap.fromTo(".layer-close", { yPercent: -12, xPercent: -5 }, {
        yPercent: 12, xPercent: 5, ease: "none",
        scrollTrigger: { trigger: "#contact", start: "top bottom", end: "bottom top", scrub: 0.8 },
      });
    });
  }, { scope: root });

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root}>
        <a href="#main" className="skip btn btn-wine">Skip to content</a>

        <header className="sticky top-0 z-40 border-b border-gold/40 bg-petal/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 px-4 py-2 md:px-8">
            <a href="#top" className="flex min-h-11 min-w-11 items-center font-display text-2xl" aria-label={`Vaela, back to top`}>Vaela</a>
            <nav aria-label="Main" className="order-3 w-full md:order-none md:w-auto">
              <ul className="flex justify-between md:gap-8">
                {nav.map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className="flex min-h-11 min-w-11 items-center justify-center underline-offset-8 hover:underline">{label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <a href={tel} className="btn btn-wine !min-h-11 !px-5 !py-2" aria-label={`Call ${brief.phone}`}>
              <Phone className="size-4" aria-hidden="true" /> Call
            </a>
          </div>
        </header>

        <main id="main" tabIndex={-1}>
          {/* Magazine cover */}
          <div id="top" className="cover relative isolate overflow-hidden">
            <div className="layer-back absolute inset-0 -z-10" aria-hidden="true">
              <div className="arch absolute left-1/2 top-[10%] h-[68%] w-[min(78vw,32rem)] -translate-x-1/2 border border-gold/50 bg-gradient-to-b from-champagne via-blush to-petal/0" />
              <div className="arch absolute left-1/2 top-[13%] h-[65%] w-[min(70vw,29rem)] -translate-x-1/2 border border-gold/30" />
            </div>

            <motion.div
              className="mx-auto max-w-7xl px-4 pb-12 pt-6 md:px-8 md:pb-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.8, ease: slow }}
            >
              <h1 className="text-center font-display">
                <span className="layer-mast masthead block text-ink">Vaela</span>{" "}
                <span className="relative z-20 mt-3 block text-[clamp(1.5rem,4.2vw,3.25rem)] italic leading-tight">Hair Studio</span>
              </h1>

              <div className="relative h-[17rem] md:h-[24rem]">
                <div className="layer-mid pointer-events-none absolute bottom-6 -top-10 left-[-20%] right-[-20%]">
                  <Lock id="lock-mid" className="size-full" viewBox="0 0 1200 500" count={46}
                    colors={["#e3c48f", "#a67f43", "#d9a99f"]}
                    a={[-40, 90, 260, -20, 380, 360, 620, 300, 980, 60, 1250, 170]}
                    b={[-40, 190, 200, 130, 390, 500, 660, 430, 1010, 260, 1250, 330]} />
                </div>
                <div className="layer-front pointer-events-none absolute bottom-3 left-[-12%] right-[-12%] -top-8">
                  <Lock id="lock-front" className="size-full" viewBox="0 0 1200 500" count={34}
                    colors={["#7d2f48", "#4a2231", "#b56c78"]}
                    a={[1260, 20, 960, 40, 900, 330, 660, 350, 300, 200, -60, 420]}
                    b={[1260, 90, 1040, 190, 930, 440, 650, 410, 330, 330, -60, 490]} />
                </div>
              </div>

              <div className="relative z-20 grid gap-6 text-center md:grid-cols-[1fr_auto_1fr] md:items-end md:text-left">
                <p className="figure font-display text-2xl leading-snug md:max-w-[16rem]">A hair salon in the heart of Dallas</p>
                <div className="flex flex-wrap justify-center gap-3">
                  <a href={tel} className="btn btn-wine"><Phone className="size-4" aria-hidden="true" />{brief.phone}</a>
                  <a href="#find-us" className="btn btn-line bg-petal"><MapPin className="size-4" aria-hidden="true" />Find us</a>
                </div>
                <p className="figure font-display text-2xl leading-snug md:ml-auto md:max-w-[16rem] md:text-right">
                  Sample rating of {brief.rating.value} from {brief.rating.count} reviews
                </p>
              </div>
            </motion.div>
          </div>

          {/* Bento */}
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-12 md:grid-cols-6 md:px-8 md:py-20 lg:grid-cols-12">
            <Tile id="about" className="bg-gradient-to-br from-blush to-petal p-8 md:col-span-6 md:p-14 lg:col-span-7">
              <h2 className="max-w-xl font-display text-4xl leading-[1.08] md:text-6xl">Come and see us in Dallas</h2>
              <p className="mt-8 max-w-md">
                {brief.name} is a hair salon in Dallas. Have a question before you visit? Give the salon a call, or open the map and plan your way over.
              </p>
            </Tile>

            <Tile id="hours" className="bg-[#fff8f5] p-8 md:col-span-6 md:p-10 lg:col-span-5 lg:row-span-2">
              <h2 className="font-display text-4xl md:text-5xl">Opening hours</h2>
              <dl className="mt-8">
                {brief.openingHours.map((d) => {
                  const now = d.day === today;
                  return (
                    <div key={d.day} className={`-mx-3 flex flex-wrap items-baseline justify-between gap-x-4 border-b border-gold/35 px-3 py-4 lg:py-6 ${now ? "rounded-lg bg-champagne/60" : ""}`}>
                      <dt className="font-display text-xl">{d.day}{now && <span className="ml-2 font-sans text-sm">today</span>}</dt>
                      <dd className={d.hours === "Closed" ? "italic text-wine" : ""}>{d.hours}</dd>
                    </div>
                  );
                })}
              </dl>
              <p className="mt-6">The salon is closed on Fridays and Sundays.</p>
            </Tile>

            <Tile id="rating" className="arch flex flex-col items-center justify-end bg-gradient-to-b from-champagne to-blush px-6 pb-10 pt-20 text-center md:col-span-3 lg:col-span-4">
              <h2 className="sr-only">Sample rating</h2>
              <p className="figure font-display text-[7rem] leading-none">{brief.rating.value}</p>
              <span role="img" aria-label={`${brief.rating.value} out of 5 stars`} className="mt-2"><Stars /></span>
              <p className="mt-4 max-w-[15rem]">Sample rating from {brief.rating.count} reviews, for this demo</p>
            </Tile>

            <Tile className="on-wine flex flex-col justify-between gap-10 bg-wine p-8 text-[#fff6f3] md:col-span-3 lg:col-span-3">
              <h2 className="font-display text-3xl italic leading-tight">Questions? Just call.</h2>
              <a href={tel} className="relative z-10 flex min-h-16 flex-col justify-end gap-3">
                <Phone className="size-7 text-champagne" strokeWidth={1.3} aria-hidden="true" />
                <span className="figure whitespace-nowrap font-display text-2xl underline decoration-champagne/70 underline-offset-8">{brief.phone}</span>
              </a>
            </Tile>

            <Tile id="find-us" className="grid bg-blush md:col-span-6 md:grid-cols-[2fr_3fr] lg:col-span-12">
              <div className="flex flex-col justify-center gap-6 p-8 md:p-12">
                <h2 className="font-display text-4xl md:text-5xl">Find us</h2>
                <address className="figure font-display text-2xl not-italic leading-snug">{brief.address}</address>
                <a href={brief.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-wine relative z-10 self-start">
                  <MapPin className="size-4" aria-hidden="true" /> Open in Google Maps
                </a>
              </div>
              <iframe
                title={`Map showing ${brief.name}`}
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full border-0 md:h-full md:min-h-[28rem]"
              />
            </Tile>
          </div>

          <section id="contact" className="on-wine relative isolate overflow-hidden bg-ink px-4 py-24 text-center text-[#fff6f3] md:py-36">
            <div className="layer-close pointer-events-none absolute inset-y-0 left-[-15%] right-[-15%] -z-10 opacity-35" aria-hidden="true">
              <Lock id="lock-close" className="size-full" viewBox="0 0 1200 500" count={40}
                colors={["#ecd9b8", "#a67f43", "#b56c78"]}
                a={[-40, 420, 250, 500, 380, 20, 640, 40, 1000, 420, 1250, 40]}
                b={[-40, 490, 300, 540, 450, 130, 660, 120, 960, 520, 1250, 130]} />
            </div>
            <h2 className="mx-auto max-w-3xl font-display text-5xl leading-[1.05] md:text-7xl">Plan your visit</h2>
            <p className="mx-auto mt-6 max-w-md">Check the hours, open the map, and call the salon with anything you would like to ask.</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href={tel} className="btn bg-champagne text-ink hover:bg-petal"><Phone className="size-4" aria-hidden="true" />Call {brief.phone}</a>
              <a href={brief.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn border border-champagne/70 bg-ink hover:bg-wine"><MapPin className="size-4" aria-hidden="true" />Get directions</a>
            </div>
          </section>
        </main>

        <footer className="bg-petal px-4 py-12 text-center">
          <p className="font-display text-3xl">{brief.name}</p>
          <p className="mt-3">{brief.category} in {brief.city}, {brief.country}</p>
          <p>{brief.address}</p>
          <p><a href={tel} className="inline-flex min-h-11 items-center underline underline-offset-4">{brief.phone}</a></p>
        </footer>
      </div>
    </MotionConfig>
  );
}
