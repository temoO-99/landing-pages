"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Star } from "lucide-react";
import brief from "@/brief.json";
import type { Copy, Lang } from "@/lib/copy";

const { value, count } = brief.rating;
const polar = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [+(200 + r * Math.cos(a)).toFixed(2), +(200 + r * Math.sin(a)).toFixed(2)] as const;
};
const angle = (v: number) => -120 + (v / 5) * 240;
const arc = (from: number, to: number) => {
  const [x1, y1] = polar(from, 160);
  const [x2, y2] = polar(to, 160);
  return `M${x1} ${y1}A160 160 0 ${to - from > 180 ? 1 : 0} 1 ${x2} ${y2}`;
};
const stencil = { fontFamily: "var(--font-display)", fontWeight: 900 };

export default function Rating({ t, lang }: { t: Copy; lang: Lang }) {
  const root = useRef<HTMLElement>(null);
  const [p, setP] = useState(1);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const state = { p: 0 };
        setP(0);
        const tall = window.innerHeight >= 700;
        gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: () => setP(state.p),
          scrollTrigger: {
            trigger: ".gauge-pin",
            pin: tall,
            scrub: 0.3,
            start: tall ? "top top" : "top 80%",
            end: tall ? "+=90%" : "center 40%",
            refreshPriority: 1,
          },
        });
        return () => setP(1);
      });
    },
    { scope: root },
  );

  const shown = (value * p).toFixed(1).replace(".", lang === "es" ? "," : ".");

  return (
    <section ref={root} id="valoracion" aria-labelledby="rating-h" className="border-y-2 border-asphalt bg-slab">
      <div className="gauge-pin grid-lines flex min-h-[100svh] items-center bg-slab pb-8 pt-20">
        <div className="mx-auto grid w-full max-w-[1360px] items-center gap-6 px-4 md:grid-cols-2 md:gap-12 md:px-8">
          <div>
            <h2 id="rating-h" className="display text-5xl md:text-8xl">{t.ratingTitle}</h2>
            <p className="mt-4 text-xl font-bold">{t.ratingLabel}</p>
            <p className="display mt-2 flex items-baseline gap-4 text-[clamp(6rem,17vw,14rem)] tabular-nums">
              <span>{shown}</span>
              <span className="text-4xl md:text-5xl">{t.of}</span>
            </p>
            <div className="flex gap-1" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="relative block size-9">
                  <Star className="absolute inset-0 size-9" />
                  <span className="absolute inset-0 overflow-hidden" style={{ width: `${Math.max(0, Math.min(1, value * p - i)) * 100}%` }}>
                    <Star className="size-9 max-w-none fill-asphalt" />
                  </span>
                </span>
              ))}
            </div>
            <p className="mt-4 text-xl">
              <strong className="tabular-nums">{Math.round(count * p)}</strong> {t.reviews}
            </p>
            <p className="mt-1 text-sm">{t.ratingNote}</p>
          </div>

          <svg viewBox="0 0 400 400" className="mx-auto h-auto max-h-[34svh] w-full md:max-h-[70svh]" aria-hidden="true">
            <circle cx="200" cy="200" r="190" fill="#1c1e1f" />
            <path d={arc(-120, 120)} fill="none" stroke="#3d4448" strokeWidth="26" />
            <path d={arc(angle(4), angle(5))} fill="none" stroke="#f5c400" strokeWidth="26" />
            {Array.from({ length: 26 }, (_, i) => {
              const major = i % 5 === 0;
              const [x1, y1] = polar(angle(i / 5), 140);
              const [x2, y2] = polar(angle(i / 5), major ? 116 : 130);
              return <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#d9d7cf" strokeWidth={major ? 5 : 2} />;
            })}
            {[0, 1, 2, 3, 4, 5].map((n) => {
              const [x, y] = polar(angle(n), 92);
              return (
                <text key={n} x={x} y={y + 11} textAnchor="middle" fill="#d9d7cf" fontSize="34" style={stencil}>{n}</text>
              );
            })}
            <g transform={`rotate(${angle(value * p)} 200 200)`}>
              <path d="M193 214L198 48H202L207 214Z" fill="#f5c400" />
            </g>
            <circle cx="200" cy="200" r="20" fill="#d9d7cf" />
            <circle cx="200" cy="200" r="7" fill="#1c1e1f" />
          </svg>
        </div>
      </div>
    </section>
  );
}
