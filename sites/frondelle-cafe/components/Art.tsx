// Original, decorative SVG art. All of it is aria-hidden.
const BASE = "200 372";
const FRONDS = [-90, -72, -54, -36, -18, 0, 18, 36, 54, 72, 90].map((angle) => ({
  angle,
  len: Math.round(300 - Math.abs(angle) * 1.2),
}));

function leaf(len: number) {
  const tip = 372 - len;
  const low = Math.round(372 - len * 0.35);
  const high = Math.round(tip + len * 0.28);
  return `M200 372 C 190 ${low}, 160 ${high}, 200 ${tip} C 240 ${high}, 210 ${low}, 200 372Z`;
}

export function PalmLeaf({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 460" className={className} aria-hidden="true" focusable="false">
      {FRONDS.map(({ angle, len }, i) => (
        <g key={angle} data-frond={angle}>
          <g transform={`rotate(${angle} ${BASE})`}>
            <path d={leaf(len)} fill={i % 2 ? "#c4862e" : "#f2e9d8"} />
            <path d={`M200 350 Q 204 ${Math.round(372 - len * 0.55)} 200 ${394 - len}`} fill="none" stroke="#2b1a12" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>
      ))}
      <g fill="none" stroke="#f2e9d8" strokeWidth="7" strokeLinecap="round">
        <path d="M200 385 C 150 385, 72 372, 70 410 C 70 446, 128 445, 126 414 C 125 394, 96 396, 100 414" />
        <path d="M200 385 C 250 385, 328 372, 330 410 C 330 446, 272 445, 274 414 C 275 394, 304 396, 300 414" />
      </g>
      <path d="M164 390 Q 200 356 236 390 Q 200 410 164 390Z" fill="#c4862e" />
      <path d="M140 438 q 15 -12 30 0 t 30 0 t 30 0 t 30 0" fill="none" stroke="#c4862e" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function Cup({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true" {...stroke}>
      <path d="M14 36c12 3 30 2 44-1-1 18-8 30-22 30S15 53 14 36Z" />
      <path d="M58 40c12-3 14 14-4 15M8 72c20 4 40 3 58-1" />
      <path d="M28 27c-7-8 7-11 0-21M44 26c-7-8 7-11 0-20" />
    </svg>
  );
}

export function Sun({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true" {...stroke}>
      <path d="M40 24c10-1 17 7 16 17s-9 16-18 15-15-8-14-18 8-14 18-13" />
      <path d="M40 6v9M40 66l1 9M6 40h10M65 41l10-1M16 16l7 7M57 57l7 8M64 15l-7 8M23 57l-8 7" />
    </svg>
  );
}

export function Moon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true" {...stroke}>
      <path d="M48 10C26 12 12 27 14 45s20 29 38 24c7-2 12-6 15-11-22 4-37-10-35-27 1-10 7-17 16-21Z" />
      <path d="M62 16v12M56 22h12" />
    </svg>
  );
}

export function Scribble({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 24" className={className} aria-hidden="true" preserveAspectRatio="none" {...stroke}>
      <path d="M4 15C46 6 88 5 128 9s58 6 88-2M38 20c40-6 88-7 128-3" />
    </svg>
  );
}
