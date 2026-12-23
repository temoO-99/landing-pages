/* Original, stylised sketch of a palm-shaped island: trunk, fronds and crescent. Decorative, not to scale. */
const r = (n: number) => Math.round(n * 10) / 10;

const fronds = Array.from({ length: 8 }, (_, i) => {
  const y = 150 + i * 36;
  const reach = 92 + Math.sin(((i + 0.8) / 8.6) * Math.PI) * 78;
  const lift = 58 - i * 7;
  return [-1, 1].map((s) => {
    const x0 = 300 + s * 11;
    const tx = r(300 + s * reach);
    const ty = y - lift;
    const at = (f: number) => r(300 + s * reach * f);
    return {
      key: `${i}${s}`,
      origin: `${x0} ${y}`,
      d: `M${x0} ${y - 7} C ${at(0.45)} ${y - 16}, ${at(0.82)} ${ty - 2}, ${tx} ${ty} C ${at(0.86)} ${ty + 20}, ${at(0.5)} ${y + 12}, ${x0} ${y + 9} Z`,
    };
  });
}).flat();

const waves = [[44, 110], [500, 470], [70, 450], [520, 120], [30, 300], [530, 300], [140, 510], [420, 515]];
const crescent = "M112 420 C 44 320, 52 190, 128 112 C 170 68, 228 46, 284 44 M316 44 C 372 46, 430 68, 472 112 C 548 190, 556 320, 488 420";

export default function PalmMap() {
  return (
    <svg viewBox="0 0 600 590" className="block h-auto w-full" aria-hidden="true" focusable="false">
      <g stroke="#1d545b" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".45">
        {waves.map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y} q9 -8 18 0 t18 0 t18 0`} />
        ))}
      </g>

      {/* crescent breakwater */}
      <g className="palm-crescent" fill="none" strokeLinecap="round">
        <path d={crescent} stroke="#2a1a12" strokeWidth="15" />
        <path d={crescent} stroke="#e5d5b8" strokeWidth="9" />
      </g>

      {/* mainland */}
      <path d="M30 575 C 140 540, 210 566, 300 548 C 400 528, 470 570, 572 548" fill="none" stroke="#2a1a12" strokeWidth="2.5" strokeLinecap="round" />

      {fronds.map((f) => (
        <path key={f.key} className="frond" data-origin={f.origin} d={f.d} fill="#1d545b" stroke="#2a1a12" strokeWidth="2" strokeLinejoin="round" />
      ))}

      {/* trunk */}
      <path d="M284 552 C 290 480, 286 440, 289 400 L 291 130 C 292 108, 308 108, 309 130 L 311 400 C 314 440, 310 480, 318 549" fill="#e5d5b8" stroke="#2a1a12" strokeWidth="2.5" strokeLinejoin="round" />

      {/* pin on the trunk */}
      <g className="palm-pin">
        <ellipse cx="300" cy="392" rx="16" ry="5" fill="#2a1a12" opacity=".25" />
        <path d="M300 392 C 290 372, 272 360, 272 340 a28 28 0 1 1 56 0 C 328 360, 310 372, 300 392 Z" fill="#e9a23b" stroke="#2a1a12" strokeWidth="3" />
        <circle cx="300" cy="340" r="9" fill="#2a1a12" />
      </g>
    </svg>
  );
}
