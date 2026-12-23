"use client";

import { useEffect, useState } from "react";
import brief from "@/brief.json";
import type { Copy, Lang } from "@/lib/copy";

const OPEN = 9;
const SPAN = 11; // axis runs 09:00–20:00

const to24 = (s: string) => {
  const [h, suffix] = s.trim().split(/\s+/);
  return (Number(h) % 12) + (suffix === "PM" ? 12 : 0);
};

export default function Hours({ t, lang }: { t: Copy; lang: Lang }) {
  const [today, setToday] = useState("");
  useEffect(() => {
    setToday(new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "Europe/Madrid" }).format(new Date()));
  }, []);

  return (
    <section id="horario" aria-labelledby="hours-h" className="on-dark bg-asphalt text-slab">
      <div className="mx-auto max-w-[1360px] px-4 py-20 md:px-8">
        <h2 id="hours-h" className="display max-w-3xl text-6xl md:text-8xl">{t.hoursTitle}</h2>
        <p className="mt-4 text-xl">{t.hoursBody}</p>
        <ul className="mt-10 border-t border-slab/30">
          {brief.openingHours.map((d, i) => {
            const closed = d.hours === "Closed";
            const [from, to] = closed ? [OPEN, OPEN] : d.hours.split(/\s+to\s+/).map(to24);
            const isToday = d.day === today;
            const text = closed ? t.closed : lang === "en" ? d.hours : `${from}:00 a ${to}:00`;
            return (
              <li key={d.day} className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-b border-slab/30 py-4 md:grid-cols-[18rem_1fr_11rem]">
                <span className={`display text-3xl md:text-4xl ${isToday ? "text-hazard" : ""}`}>
                  {t.days[i]}
                  {isToday && (
                    <span className="ml-3 inline-block bg-hazard px-2 py-0.5 align-middle font-sans text-sm font-bold normal-case text-asphalt">{t.today}</span>
                  )}
                </span>
                <span className="order-last col-span-2 block h-4 bg-slab/10 md:order-none md:col-span-1 md:h-7" aria-hidden="true">
                  {closed ? (
                    <span className="block h-full bg-[repeating-linear-gradient(-45deg,#d9d7cf55_0_3px,transparent_3px_10px)]" />
                  ) : (
                    <span
                      className={`block h-full ${isToday ? "bg-hazard" : "bg-concrete"}`}
                      style={{ marginLeft: `${((from - OPEN) / SPAN) * 100}%`, width: `${((to - from) / SPAN) * 100}%` }}
                    />
                  )}
                </span>
                <span className="text-right text-lg font-medium tabular-nums">{text}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
