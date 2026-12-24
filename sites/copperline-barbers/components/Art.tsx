// Original decorative SVG art. All of it is aria-hidden.

export function RoseGoldDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="rg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7d463d" />
          <stop offset="0.35" stopColor="#e2a797" />
          <stop offset="0.5" stopColor="#fff0ea" />
          <stop offset="0.66" stopColor="#c58375" />
          <stop offset="1" stopColor="#6b3a33" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// The tube is HTML so its stripes move as one composited layer; the metal caps are SVG on top.
export function Pole() {
  return (
    <div className="pole" aria-hidden="true">
      <div className="pole-tube">
        <div className="pole-scroll" data-pole>
          {Array.from({ length: 20 }, (_, i) => (
            <span key={i} className="pole-band" style={{ top: i * 60 }} />
          ))}
        </div>
        <div className="pole-shine" />
      </div>
      <svg viewBox="0 0 220 640" className="absolute inset-0 h-full w-full" focusable="false">
        <g fill="url(#rg)">
          <circle cx="110" cy="40" r="24" />
          <path d="M52 100c4-30 28-44 58-44s54 14 58 44z" />
          <rect x="40" y="98" width="140" height="18" rx="6" />
          <rect x="40" y="524" width="140" height="18" rx="6" />
          <path d="M52 542h116c-4 28-28 44-58 44s-54-16-58-44z" />
          <circle cx="110" cy="604" r="14" />
        </g>
      </svg>
    </div>
  );
}

export function Arches() {
  return (
    <svg viewBox="0 0 400 600" fill="none" className="h-full w-full" aria-hidden="true" focusable="false">
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M${20 + i * 32} 600V${200 + i * 8}a${180 - i * 32} ${180 - i * 32} 0 0 1 ${360 - i * 64} 0V600`}
          stroke="#c98d7f"
          strokeOpacity={0.12 + i * 0.07}
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}

export function Scissors() {
  return (
    <svg viewBox="0 0 300 300" fill="none" className="h-full w-full" aria-hidden="true" focusable="false">
      <g stroke="url(#rg)" strokeWidth="11">
        <circle cx="70" cy="232" r="38" />
        <circle cx="230" cy="232" r="38" />
      </g>
      <path d="M92 200 L150 150 L232 22 C238 60 214 108 164 166 L104 214 Z" fill="url(#rg)" />
      <path d="M208 200 L150 150 L68 22 C62 60 86 108 136 166 L196 214 Z" fill="url(#rg)" opacity="0.85" />
      <circle cx="150" cy="158" r="7" fill="#000" />
    </svg>
  );
}

export function Comb() {
  return (
    <svg viewBox="0 0 360 90" className="h-full w-full" aria-hidden="true" focusable="false">
      <rect x="4" y="6" width="352" height="26" rx="13" fill="url(#rg)" />
      {Array.from({ length: 34 }, (_, i) => (
        <rect key={i} x={14 + i * 10} y="28" width={i < 17 ? 4 : 6} height="54" rx="2" fill="url(#rg)" />
      ))}
    </svg>
  );
}
