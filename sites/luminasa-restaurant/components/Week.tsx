"use client";
// Signature horizontal moment: the week pans sideways while the page scrolls down.
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { week, type Copy, type Lang } from "@/lib/content";

const DAY = 24 * 60;

export default function Week({ t, lang }: { t: Copy; lang: Lang }) {
  const root = useRef<HTMLElement>(null);
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    setToday(new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "Asia/Muscat" }).format(new Date()));
  }, []);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const el = root.current!;
      const view = el.querySelector<HTMLElement>(".week-view")!;
      const track = el.querySelector<HTMLElement>(".week-track")!;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (min-height: 560px)", () => {
        el.classList.add("is-panning");
        const distance = () => Math.max(0, track.offsetWidth - view.clientWidth);
        const size = () => {
          el.style.height = `${view.offsetHeight + distance()}px`;
        };
        size();
        ScrollTrigger.addEventListener("refreshInit", size);
        gsap.fromTo(
          track,
          { x: 0 },
          {
            x: () => (lang === "ar" ? 1 : -1) * distance(),
            ease: "none",
            scrollTrigger: { trigger: el, start: () => `top ${view.style.top || getComputedStyle(view).top}`, end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true },
          },
        );
        return () => {
          ScrollTrigger.removeEventListener("refreshInit", size);
          el.classList.remove("is-panning");
          el.style.height = "";
        };
      });
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  );

  return (
    <section ref={root} className="week" aria-labelledby="hours-title">
      <div className="week-view">
        <div className="week-head">
          <h2 id="hours-title" className="title">{t.hoursTitle}</h2>
          <p>{t.hoursNote}</p>
        </div>
        <ul className="week-track">
          {week.map((d) => (
            <li key={d.day} className="day" data-today={today === d.day || undefined}>
              <h3>{t.days[d.day]}</h3>
              <span className="badge">{today === d.day ? t.today : ""}</span>
              <div className="tube" aria-hidden="true">
                <span style={{ top: `${(d.start / DAY) * 100}%`, height: `${((d.end - d.start) / DAY) * 100}%` }} />
              </div>
              <dl>
                <div><dt>{t.opens}</dt><dd>{d.from[lang]}</dd></div>
                <div><dt>{t.closes}</dt><dd>{d.to[lang]}</dd></div>
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
