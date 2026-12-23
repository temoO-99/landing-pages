// Original decorative art: a rim-lit wheel in a dark showroom.
const TREAD = Array.from({ length: 72 }, (_, i) => i * 5);
const SPOKES = [0, 72, 144, 216, 288];
const BOLTS = [36, 108, 180, 252, 324];

export default function Wheel() {
  return (
    <svg viewBox="-500 -500 1000 1000" className="h-full w-full" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="rubber">
          <stop offset="0.68" stopColor="#06070a" />
          <stop offset="0.82" stopColor="#171b24" />
          <stop offset="0.93" stopColor="#0b0d12" />
          <stop offset="1" stopColor="#1a1f2a" />
        </radialGradient>
        <linearGradient id="alloy" x1="0" y1="-1" x2="0.4" y2="1">
          <stop offset="0" stopColor="#7d93b8" />
          <stop offset="0.35" stopColor="#1d2533" />
          <stop offset="0.7" stopColor="#0c1018" />
          <stop offset="1" stopColor="#3b5c93" />
        </linearGradient>
        <linearGradient id="spec" gradientUnits="userSpaceOnUse" x1="-480" y1="-480" x2="480" y2="480">
          <stop offset="0" stopColor="#a9d4ff" />
          <stop offset="0.3" stopColor="#2e7bff" />
          <stop offset="0.6" stopColor="#2e7bff" stopOpacity="0" />
          <stop offset="1" stopColor="#2e7bff" />
        </linearGradient>
      </defs>

      <g data-spin>
        <circle r="478" fill="url(#rubber)" />
        {TREAD.map((a) => (
          <path key={a} d="M-9 -492 L9 -486 L9 -458 L-9 -464 Z" fill="#1b202b" transform={`rotate(${a})`} />
        ))}
        <circle r="412" fill="none" stroke="#252c3a" strokeWidth="2" />
        <circle r="366" fill="none" stroke="#1a202b" strokeWidth="14" />
        <circle r="338" fill="#080a0f" stroke="url(#alloy)" strokeWidth="26" />
        {SPOKES.map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d="M-58 -70 L-72 -324 L-34 -328 L-12 -84 Z" fill="url(#alloy)" />
            <path d="M58 -70 L72 -324 L34 -328 L12 -84 Z" fill="url(#alloy)" />
            <path d="M-72 -324 L-58 -70 M72 -324 L58 -70" stroke="#a9d4ff" strokeOpacity="0.35" strokeWidth="2" />
          </g>
        ))}
        <circle r="104" fill="#0d1119" stroke="url(#alloy)" strokeWidth="10" />
        <circle r="38" fill="#141a26" stroke="#2e7bff" strokeOpacity="0.7" strokeWidth="3" />
        {BOLTS.map((a) => (
          <circle key={a} cy="-70" r="11" fill="#4a5a78" transform={`rotate(${a})`} />
        ))}
      </g>

      {/* Fixed highlights: the light stays put while the wheel turns. */}
      <g fill="none" stroke="url(#spec)" strokeLinecap="round">
        <circle r="478" strokeWidth="18" strokeOpacity="0.14" />
        <circle r="478" strokeWidth="3" />
        <circle r="351" strokeWidth="2" strokeOpacity="0.9" />
      </g>
    </svg>
  );
}
