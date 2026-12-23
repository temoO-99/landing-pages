"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import type { Copy } from "@/lib/copy";

const line = { fill: "none", stroke: "currentColor", strokeWidth: 3 } as const;

const ART = [
  // wheel
  <g key="wheel" {...line}>
    <circle cx="200" cy="130" r="112" strokeWidth="26" />
    <circle cx="200" cy="130" r="72" />
    <circle cx="200" cy="130" r="18" />
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <path key={a} d="M192 112L186 60H214L208 112" transform={`rotate(${a} 200 130)`} />
    ))}
    <path d="M20 130H380M200 0V260" strokeWidth="1" strokeDasharray="10 6 2 6" />
  </g>,
  // street grid with pin
  <g key="map" {...line}>
    <path d="M0 60L400 20M0 150L400 130M0 235L400 250M70 0L100 260M205 0L190 260M320 0L350 260" strokeWidth="14" opacity=".35" />
    <path d="M200 190C200 190 150 130 150 95a50 50 0 0 1 100 0c0 35-50 95-50 95Z" fill="currentColor" />
    <circle cx="200" cy="95" r="18" fill="#1c1e1f" stroke="none" />
  </g>,
  // door number
  <g key="door">
    <path d="M110 255V15H290V255" {...line} strokeWidth="8" />
    <path d="M125 50H275M125 75H275M125 100H275" {...line} />
    <text x="200" y="225" textAnchor="middle" fill="currentColor" fontSize="120" style={{ fontFamily: "var(--font-display)", fontWeight: 900 }}>17</text>
    <path d="M40 255H360" {...line} strokeWidth="6" />
  </g>,
  // ringing handset
  <g key="phone" {...line}>
    <rect x="140" y="20" width="120" height="220" rx="18" strokeWidth="8" />
    <path d="M180 42H220M185 215H215" strokeWidth="6" />
    <path d="M110 80Q85 130 110 180M290 80Q315 130 290 180M70 55Q25 130 70 205M330 55Q375 130 330 205" />
  </g>,
];

export default function Band({ t }: { t: Copy }) {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference) and (min-height: 540px)", () => {
        const el = root.current!;
        el.classList.add("band-on");
        const distance = () => Math.max(0, track.current!.scrollWidth - track.current!.parentElement!.clientWidth + 32);
        gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin.current,
            pin: true,
            scrub: true,
            start: "top top",
            end: () => `+=${distance()}`,
            invalidateOnRefresh: true,
            refreshPriority: 2,
          },
        });
        return () => el.classList.remove("band-on");
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="band-h" className="on-dark overflow-x-clip bg-asphalt text-slab">
      <div ref={pin} className="band-pin grid-lines-dark bg-asphalt pb-6 pt-20 md:pb-12 md:pt-24">
        <div className="mx-auto mb-6 flex w-full max-w-[1360px] flex-wrap items-end justify-between gap-3 px-4 md:px-8">
          <h2 id="band-h" className="display text-5xl md:text-7xl">{t.bandTitle}</h2>
          <p className="flex items-center gap-2 text-hazard motion-reduce:hidden">
            {t.bandHint}
            <ArrowRight size={18} aria-hidden />
          </p>
        </div>
        <div className="band-window mx-auto w-full max-w-[1360px] px-4 md:px-8">
          <div ref={track} className="band-track">
            {t.panels.map((p, i) => (
              <motion.article
                key={i}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
                className={`band-panel flex flex-col border-2 ${i % 2 ? "border-slab/40 bg-steel" : "border-hazard bg-hazard text-asphalt"}`}
              >
                <div className="relative min-h-40 flex-1">
                  <svg viewBox="0 0 400 260" className="absolute inset-5 h-[calc(100%-2.5rem)] w-[calc(100%-2.5rem)]" aria-hidden="true">
                    {ART[i]}
                  </svg>
                </div>
                <div className="border-t-2 border-current p-5 md:p-7">
                  <h3 className="display text-4xl md:text-6xl">{p.title}</h3>
                  <p className="mt-3 max-w-md text-base md:text-lg">{p.body}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
