// Original decorative SVG art: a soft brimmed hat with hair that grows into leaves.

const STRANDS = [
  "M170 190 C120 260 190 320 120 390 C90 420 70 450 80 490",
  "M205 200 C170 280 240 330 180 420 C155 458 165 485 150 510",
  "M245 205 C230 290 300 340 250 430 C232 465 240 490 258 515",
  "M285 202 C300 270 370 330 320 410 C300 445 320 480 345 500",
  "M322 192 C370 250 420 290 395 370 C380 420 405 450 440 462",
];

// x, y, rotation, scale: the first five-position set sits on the strand tips.
const LEAVES: [number, number, number, number][] = [
  [80, 490, 25, 1.1], [120, 390, 70, 0.8], [150, 510, 10, 1],
  [180, 420, 100, 0.7], [258, 515, -30, 1.15], [250, 430, 60, 0.75],
  [345, 500, -55, 1], [320, 410, 45, 0.7], [440, 462, -80, 1.1], [395, 370, -110, 0.85],
];

export const LEAF = "M0 0 C16 8 20 30 0 48 C-20 30 -16 8 0 0 Z";

export function HatArt() {
  return (
    <svg viewBox="0 0 500 580" className="h-auto w-full" aria-hidden="true" focusable="false">
      <path
        className="float-slow"
        fill="#d9e0cd"
        d="M262 40 C385 28 485 130 472 262 C460 385 500 470 372 530 C260 582 130 562 70 462 C10 362 22 262 70 170 C118 80 160 50 262 40Z"
      />
      <g fill="none" stroke="#25372a" strokeWidth="3.5" strokeLinecap="round">
        {STRANDS.map((d) => (
          <path key={d} className="strand" d={d} pathLength={1} />
        ))}
      </g>
      {LEAVES.map(([x, y, r, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
          <g className="leaf">
            <path d={LEAF} fill={i % 3 === 0 ? "#98462f" : "#5f7a54"} />
            <path d="M0 3 L0 40" stroke="#efe8d6" strokeWidth="1.5" fill="none" />
          </g>
        </g>
      ))}
      <g className="float">
        <ellipse cx="248" cy="185" rx="205" ry="54" transform="rotate(-6 248 185)" fill="#d8b98a" />
        <ellipse cx="248" cy="185" rx="168" ry="39" transform="rotate(-6 248 185)" fill="none" stroke="#98462f" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
        <path d="M140 188 C140 100 170 62 245 57 C320 54 355 92 358 170 C300 205 200 214 140 188Z" fill="#d8b98a" />
        <path d="M141 160 C200 184 300 176 357 142 L358 170 C300 205 200 214 140 188Z" fill="#98462f" />
        <path d="M170 108 C190 80 220 72 250 74" fill="none" stroke="#efe8d6" strokeWidth="5" strokeLinecap="round" />
        <g transform="translate(338 160) rotate(-135)"><path d={LEAF} fill="#25372a" /></g>
        <g transform="translate(338 160) rotate(-95) scale(.75)"><path d={LEAF} fill="#5f7a54" /></g>
      </g>
    </svg>
  );
}

export function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 300" className={`pointer-events-none absolute ${className}`} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M100 298 C92 210 112 120 98 20" />
        {[60, 115, 170, 225].map((y) => (
          <g key={y}>
            <path d={`M101 ${y + 30} C75 ${y + 25} 40 ${y + 10} 34 ${y - 22} C70 ${y - 18} 98 ${y} 101 ${y + 30}Z`} />
            <path d={`M101 ${y + 12} C125 ${y + 6} 160 ${y - 8} 168 ${y - 40} C132 ${y - 36} 104 ${y - 16} 101 ${y + 12}Z`} />
          </g>
        ))}
      </g>
    </svg>
  );
}
