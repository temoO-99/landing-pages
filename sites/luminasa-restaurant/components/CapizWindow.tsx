"use client";
// A Filipino capiz-shell sliding window: two lattice shutters part to let the lamplight out.
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const COLS = 4;
const ROWS = 9;
const CELL = 50;

function Shutter({ side }: { side: "a" | "b" }) {
  return (
    <svg className={`shutter shutter-${side}`} viewBox={`0 0 ${COLS * CELL + 16} ${ROWS * CELL + 16}`} preserveAspectRatio="none">
      <defs>
        <radialGradient id={`shell-${side}`} cx="35%" cy="30%" r="90%">
          <stop offset="0" stopColor="#fff4dc" />
          <stop offset="0.55" stopColor="#e9b36a" />
          <stop offset="1" stopColor="#8a4a24" />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="#24150c" />
      {Array.from({ length: ROWS * COLS }, (_, i) => {
        const x = 8 + (i % COLS) * CELL;
        const y = 8 + Math.floor(i / COLS) * CELL;
        const shade = 0.42 + (((i * 37 + (side === "a" ? 3 : 11)) % 17) / 17) * 0.5;
        return (
          <g key={i}>
            <rect x={x + 3} y={y + 3} width={CELL - 6} height={CELL - 6} rx="5" fill={`url(#shell-${side})`} opacity={shade} />
            <path d={`M${x + 7} ${y + 36}Q${x + 20} ${y + 8} ${x + 43} ${y + 12}M${x + 14} ${y + 43}Q${x + 27} ${y + 22} ${x + 44} ${y + 26}`} stroke="#fff4dc" strokeOpacity="0.28" fill="none" />
          </g>
        );
      })}
    </svg>
  );
}

export default function CapizWindow() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".shutter-a", { xPercent: 0 }, { xPercent: -52, duration: 2, delay: 0.35, ease: "power3.inOut" });
        gsap.fromTo(".shutter-b", { xPercent: 0 }, { xPercent: 52, duration: 2, delay: 0.35, ease: "power3.inOut" });
        gsap.fromTo(".lamp", { opacity: 0.15, scale: 0.7 }, { opacity: 1, scale: 1, duration: 2.2, delay: 0.35, ease: "power2.out" });
        gsap.fromTo(".panes", { yPercent: 0 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top 20%", end: "bottom top", scrub: true } });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="capiz" aria-hidden="true" dir="ltr">
      <div className="panes">
        <div className="lamp" />
        <Shutter side="a" />
        <Shutter side="b" />
      </div>
    </div>
  );
}
