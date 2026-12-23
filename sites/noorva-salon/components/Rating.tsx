"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import brief from "@/brief.json";
import type { Copy } from "./content";

const TEETH = 50; // one tooth per 0.1 of a rating point
const { value, count } = brief.rating;
const FILLED = Math.round(value * 10);

export default function Rating({ t }: { t: Copy }) {
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const score = useRef<HTMLSpanElement>(null);
  const total = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (min-height: 600px)", () => {
        const teeth = gsap.utils.toArray<HTMLElement>(".tooth-fill", root.current);
        const paint = (p: number) => {
          score.current!.textContent = (value * p).toFixed(1);
          total.current!.textContent = String(Math.round(count * p));
          teeth.forEach((el, i) => (el.style.opacity = i < Math.round(FILLED * p) ? "1" : "0"));
        };
        paint(0);
        ScrollTrigger.create({
          trigger: panel.current,
          start: () => `top top+=${document.querySelector<HTMLElement>(".topbar")?.offsetHeight ?? 0}`,
          end: "+=60%",
          pin: true,
          invalidateOnRefresh: true,
        });
        // Time-based, so the count always finishes on the real figure however fast the visitor scrolls.
        const state = { p: 0 };
        const counting = gsap.to(state, { p: 1, duration: 1.2, ease: "steps(24)", paused: true, onUpdate: () => paint(state.p) });
        ScrollTrigger.create({ trigger: panel.current, start: "top 60%", once: true, onEnter: () => counting.play() });
        return () => paint(1);
      });
    },
    { scope: root },
  );

  return (
    // The outer div keeps GSAP's pin spacer away from React's sibling list.
    <div ref={root}>
      <section ref={panel} className="rating" aria-labelledby="rating-title">
        <div className="wrap rating-grid">
          <h2 id="rating-title">{t.ratingTitle}</h2>
          <p className="score">
            <span className="sr-only">{`${value} ${t.outOf}`}</span>
            <span aria-hidden="true" ref={score} className="score-num" dir="ltr">{value.toFixed(1)}</span>
            <span aria-hidden="true" className="score-of">{t.outOf}</span>
          </p>
          <div className="comb" aria-hidden="true" dir="ltr">
            {Array.from({ length: TEETH }, (_, i) => (
              <span key={i} className="tooth">
                <span className="tooth-fill" style={{ opacity: i < FILLED ? 1 : 0 }} />
              </span>
            ))}
          </div>
          <p className="count">
            <span className="sr-only">{`${count} ${t.reviews}`}</span>
            <span aria-hidden="true">
              <span ref={total} className="count-num">{count}</span> <span>{t.reviews}</span>
            </span>
          </p>
          <p className="small">{t.ratingNote}</p>
        </div>
      </section>
    </div>
  );
}
