"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Navigation, Phone } from "lucide-react";
import brief from "@/brief.json";
import { tel, type Copy } from "@/lib/copy";

const BODY =
  "M70 290V235Q75 198 140 189L300 170Q390 88 500 84Q645 80 725 165L885 189Q935 200 935 242V290H840A75 75 0 0 0 690 290H310A75 75 0 0 0 160 290Z";
const GLASS = "M335 166Q405 104 495 101L503 166ZM523 101Q622 101 692 166H525Z";
const SEAMS = "M513 101V270M320 182Q300 230 322 276M690 182Q712 232 684 276M440 198H482M600 198H642M80 232H130M880 205L928 222";
const snap = { type: "spring" as const, stiffness: 520, damping: 30 };

function Wheel({ cx }: { cx: number }) {
  return (
    <g transform={`translate(${cx} 290)`}>
      <circle r="62" fill="#1c1e1f" />
      <circle r="40" fill="#d9d7cf" />
      {[0, 72, 144, 216, 288].map((a) => (
        <rect key={a} x="-7" y="-38" width="14" height="34" fill="#3d4448" transform={`rotate(${a})`} />
      ))}
      <circle r="11" fill="#1c1e1f" />
    </g>
  );
}

export default function Hero({ t }: { t: Copy }) {
  const root = useRef<HTMLElement>(null);

  // Signature moment: a wash gantry crosses the blueprint and leaves the car painted.
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ delay: 0.6, defaults: { duration: 2.2, ease: "power1.inOut" } });
        tl.fromTo(".paint-clip", { attr: { width: 0 } }, { attr: { width: 1000 } }, 0)
          .fromTo(".gantry", { x: 0, opacity: 1 }, { x: 1000, opacity: 1 }, 0)
          .to(".gantry", { opacity: 0, duration: 0.2 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="inicio" className="grid-lines overflow-hidden">
      <div className="mx-auto max-w-[1360px] px-4 pb-12 pt-10 md:px-8 md:pt-14">
        <h1 className="display text-[clamp(4.2rem,17vw,15rem)]">
          {brief.name.split(" ").map((word, i) => (
            <motion.span
              key={word}
              className="block"
              initial={{ x: i ? 90 : -90 }}
              animate={{ x: 0 }}
              transition={{ ...snap, delay: 0.1 + i * 0.14 }}
            >
              {word}{" "}
            </motion.span>
          ))}
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_3fr] lg:items-end">
          <div>
            <p className="display text-4xl md:text-5xl">{t.heroLine}</p>
            <p className="mt-4 max-w-md text-lg">{t.heroBody}</p>
            <div className="mt-7 flex flex-wrap gap-4">
              <motion.a href={tel} className="btn btn-hazard" whileHover={{ y: -4 }} transition={snap}>
                <Phone size={18} aria-hidden />
                {brief.phone}
              </motion.a>
              <motion.a href="#ubicacion" className="btn btn-plain" whileHover={{ y: -4 }} transition={snap}>
                <Navigation size={18} aria-hidden />
                {t.directions}
              </motion.a>
            </div>
          </div>

          <svg viewBox="0 0 1000 420" className="h-auto w-full" aria-hidden="true">
            <defs>
              <clipPath id="paint">
                <rect className="paint-clip" x="0" y="0" width="1000" height="380" />
              </clipPath>
            </defs>
            <g fill="none" stroke="#2d5773" strokeWidth="2">
              <path d={BODY} />
              <path d={GLASS} />
              <path d={SEAMS} />
              <circle cx="235" cy="290" r="62" />
              <circle cx="765" cy="290" r="62" />
              <path d="M235 50V385M765 50V385" strokeDasharray="10 6 2 6" opacity=".55" />
              <path d="M70 385H935M70 372V398M935 372V398" />
            </g>
            <g clipPath="url(#paint)">
              <path d={BODY} fill="#f5c400" stroke="#1c1e1f" strokeWidth="5" />
              <path d={GLASS} fill="#1c1e1f" />
              <path d={SEAMS} fill="none" stroke="#1c1e1f" strokeWidth="4" />
              <path d="M360 160L420 108H445L385 160Z" fill="#d9d7cf" opacity=".55" />
              <Wheel cx={235} />
              <Wheel cx={765} />
            </g>
            <path d="M20 354H980" stroke="#1c1e1f" strokeWidth="5" />
            <g className="gantry" opacity="0">
              <rect x="-13" y="30" width="26" height="324" fill="#1c1e1f" />
              <rect x="-34" y="30" width="68" height="22" fill="#f5c400" stroke="#1c1e1f" strokeWidth="4" />
              <path d="M0 70V340" stroke="#3d4448" strokeWidth="44" strokeDasharray="4 9" opacity=".7" />
            </g>
          </svg>
        </div>
      </div>
      <div className="hazard h-5 border-y-2 border-asphalt" aria-hidden />
    </section>
  );
}
