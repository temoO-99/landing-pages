// Original sticker-style art. Purely decorative.
const INK = "#1c1147";

function Note({ x, y, fill, rotate = 0 }: { x: number; y: number; fill: string; rotate?: number }) {
  const d = "M22 4 62 -6 62 58a16 13 0 1 1 -12 -12.6V14L34 18v52a16 13 0 1 1 -12 -12.6Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d={d} fill="#fff" stroke="#fff" strokeWidth="16" strokeLinejoin="round" />
      <path d={d} fill={fill} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    </g>
  );
}

export function HeroArt() {
  return (
    <svg viewBox="0 0 560 560" className="h-auto w-full" aria-hidden="true" focusable="false">
      {/* scalloped disc */}
      <g fill="#ff7a33">
        <circle cx="280" cy="280" r="214" />
        {Array.from({ length: 22 }, (_, i) => {
          const a = (i / 22) * Math.PI * 2;
          return (
            <circle key={i} cx={(280 + Math.cos(a) * 214).toFixed(1)} cy={(280 + Math.sin(a) * 214).toFixed(1)} r="34" />
          );
        })}
      </g>

      {/* paper roll unspooling behind the cup */}
      <g transform="rotate(-11 280 392)">
        <rect x="22" y="338" width="516" height="118" rx="14" fill="#fff" stroke={INK} strokeWidth="5" />
        {[
          [60, 360, 46], [140, 390, 20], [186, 420, 62], [44, 424, 24], [398, 362, 70],
          [452, 394, 30], [360, 422, 24], [490, 424, 26], [100, 390, 14], [500, 362, 14],
        ].map(([x, y, w]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height="14" rx="7" fill={INK} />
        ))}
        <rect x="6" y="326" width="26" height="142" rx="13" fill="#ffd23f" stroke={INK} strokeWidth="5" />
        <rect x="528" y="326" width="26" height="142" rx="13" fill="#ffd23f" stroke={INK} strokeWidth="5" />
      </g>

      {/* cup */}
      <g stroke={INK} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
        <ellipse cx="274" cy="432" rx="156" ry="30" fill="#4be0a8" />
        <path d="M376 260c92-14 94 108-12 108" fill="none" stroke={INK} strokeWidth="44" />
        <path d="M376 260c92-14 94 108-12 108" fill="none" stroke="#ff9bce" strokeWidth="30" />
        <path d="M160 224h228v82c0 74-46 122-114 122s-114-48-114-122Z" fill="#ff9bce" />
        <ellipse cx="274" cy="224" rx="114" ry="30" fill="#fff" />
        <ellipse cx="274" cy="227" rx="92" ry="19" fill="#7a3f2a" />
        {/* face */}
        <path d="M218 312q14-18 28 0M304 312q14-18 28 0" fill="none" />
        <path d="M244 344q31 36 62 0Z" fill={INK} />
      </g>
      <ellipse cx="204" cy="346" rx="18" ry="11" fill="#ff5c8d" />
      <ellipse cx="346" cy="346" rx="18" ry="11" fill="#ff5c8d" />

      {/* steam becomes notes */}
      <path
        d="M246 184c-30-30 24-46-2-82M302 190c34-28-16-50 14-82"
        fill="none"
        stroke="#fff"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <g className="bob">
        <Note x={128} y={70} fill="#ffd23f" rotate={-14} />
      </g>
      <g className="bob" style={{ animationDelay: "-2s" }}>
        <Note x={358} y={62} fill="#4be0a8" rotate={12} />
      </g>

      {/* sun and moon: day and night */}
      <g className="bob" style={{ animationDelay: "-1s" }} stroke={INK} strokeWidth="5">
        <circle cx="68" cy="180" r="44" fill="#ffd23f" stroke="#fff" strokeWidth="18" />
        <circle cx="68" cy="180" r="38" fill="#ffd23f" />
        <path d="M54 172v4M82 172v4M54 192q14 12 28 0" fill="none" strokeLinecap="round" />
      </g>
      <g className="bob" style={{ animationDelay: "-3s" }}>
        <path
          d="M490 176a50 50 0 1 0 32 78 42 42 0 0 1-32-78Z"
          fill="#f6f3ff"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <path
        d="M50 4c6 30 16 40 46 46-30 6-40 16-46 46-6-30-16-40-46-46 30-6 40-16 46-46Z"
        fill="currentColor"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Keys() {
  return (
    <div className="keys" dir="ltr" aria-hidden="true">
      {Array.from({ length: 36 }, (_, i) => (
        <span key={i} className={`key ${[0, 1, 3, 4, 5].includes(i % 7) ? "has-black" : ""}`} />
      ))}
    </div>
  );
}
