// Original decorative art: two "rivers" of smoke rising from a bed of charcoal.

const RIVER = "M 150 1000 C 60 860 280 760 190 610 C 110 475 20 420 120 290 C 205 180 130 90 90 -10";

export function River({ side }: { side: "left" | "right" }) {
  const id = `rise-${side}`;
  return (
    <svg className={`river river-${side}`} viewBox="0 0 320 1000" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <clipPath id={id}>
          <rect className="rise" x="-100" y="-40" width="520" height="1080" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`} fill="none" stroke="currentColor">
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={RIVER}
            transform={`translate(${(i - 4) * 13} ${i * 3})`}
            strokeWidth={i === 4 ? 1.6 : 0.8}
            strokeOpacity={1 - Math.abs(i - 4) * 0.18}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
    </svg>
  );
}

// x, y, length, thickness, angle
const COALS: [number, number, number, number, number][] = [
  [40, 96, 190, 30, -3], [215, 108, 150, 24, 4], [350, 92, 210, 34, -2], [545, 112, 130, 22, 6],
  [660, 94, 200, 30, -5], [850, 108, 170, 26, 3], [1005, 90, 220, 34, -1], [1215, 106, 190, 28, 4],
  [120, 128, 180, 26, 2], [420, 130, 220, 28, -2], [760, 132, 200, 26, 2], [1090, 128, 230, 28, -3],
];

export function Charcoal() {
  return (
    <svg className="charcoal" viewBox="0 0 1440 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {COALS.map(([x, y, w, h, r], i) => (
        <g key={i} transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`}>
          <rect x={x} y={y} width={w} height={h} rx={h / 3} fill={i % 3 ? "#262a22" : "#33382d"} />
          <path
            d={`M ${x + 14} ${y + h * 0.32} h ${w * 0.5} M ${x + w * 0.4} ${y + h * 0.66} h ${w * 0.42}`}
            stroke="#8b917f"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <ellipse cx={x + w - 4} cy={y + h / 2} rx="5" ry={h / 2 - 3} fill="#8b917f" fillOpacity="0.55" />
        </g>
      ))}
      {[[232, 121], [548, 122], [862, 121], [1212, 118], [662, 112]].map(([x, y], i) => (
        <circle key={i} className="ember" style={{ animationDelay: `${i * 1.3}s` }} cx={x} cy={y} r="4.5" fill="#c4562f" />
      ))}
    </svg>
  );
}

export function Enso({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M 148 30 C 100 -2 30 20 16 86 C 4 150 56 192 112 186 C 164 180 196 132 184 84 C 180 68 172 56 164 48" strokeWidth="5" />
      <path d="M 146 37 C 100 9 40 28 26 88 C 16 144 60 180 110 176" strokeWidth="1" strokeOpacity="0.6" />
    </svg>
  );
}
