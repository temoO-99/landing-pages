// Original decorative artwork: a chrome alloy wheel and a rating dial.

const polar = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return `${(500 + r * Math.sin(a)).toFixed(1)} ${(500 - r * Math.cos(a)).toFixed(1)}`;
};

export function Wheel() {
  return (
    <svg viewBox="0 0 1000 1000" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.3" stopColor="#a9bfe8" />
          <stop offset="0.49" stopColor="#f4f8ff" />
          <stop offset="0.5" stopColor="#27345c" />
          <stop offset="0.68" stopColor="#b4662f" />
          <stop offset="0.85" stopColor="#ffc98c" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id="chromeFlip" href="#chrome" x1="0" y1="1" x2="0" y2="0" />
        <radialGradient id="well" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#1d2b58" />
          <stop offset="1" stopColor="#050a1c" />
        </radialGradient>
      </defs>

      <circle cx="500" cy="500" r="496" fill="#04081a" />
      <circle cx="500" cy="500" r="496" fill="none" stroke="url(#chrome)" strokeWidth="3" />

      <g className="wheel-spin">
        <circle cx="500" cy="500" r="468" fill="none" stroke="#1a2444" strokeWidth="34" strokeDasharray="26 14.8" />
        <circle cx="500" cy="500" r="410" fill="none" stroke="#1a2444" strokeWidth="5" />
        <circle cx="500" cy="500" r="385" fill="url(#chrome)" />
        <circle cx="500" cy="500" r="348" fill="url(#chromeFlip)" />
        <circle cx="500" cy="500" r="326" fill="url(#well)" />
        {[0, 72, 144, 216, 288].map((d) => (
          <g key={d} transform={`rotate(${d} 500 500)`}>
            <path d={`M ${polar(-16, 90)} L ${polar(-15, 340)} L ${polar(-5, 340)} L ${polar(-3, 96)} Z`} fill="url(#chrome)" />
            <path d={`M ${polar(3, 96)} L ${polar(5, 340)} L ${polar(15, 340)} L ${polar(16, 90)} Z`} fill="url(#chromeFlip)" />
          </g>
        ))}
        <circle cx="500" cy="500" r="128" fill="url(#chrome)" />
        <circle cx="500" cy="500" r="100" fill="url(#well)" />
        {[36, 108, 180, 252, 324].map((d) => {
          const [x, y] = polar(d, 70).split(" ");
          return <circle key={d} cx={x} cy={y} r="15" fill="url(#chromeFlip)" />;
        })}
        <circle cx="500" cy="500" r="34" fill="url(#chrome)" />
      </g>
    </svg>
  );
}

export function Dial({ value }: { value: number }) {
  const share = value / 5;
  return (
    <svg viewBox="0 0 400 230" aria-hidden="true" focusable="false" className="dial">
      <defs>
        <linearGradient id="dialFill" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7fb2ff" />
          <stop offset="0.6" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ff9a3d" />
        </linearGradient>
      </defs>
      <path d="M 30 200 A 170 170 0 0 1 370 200" fill="none" stroke="#24356b" strokeWidth="26" />
      <path
        className="dial-arc"
        d="M 30 200 A 170 170 0 0 1 370 200"
        fill="none"
        stroke="url(#dialFill)"
        strokeWidth="26"
        pathLength="100"
        strokeDasharray={`${share * 100} 100`}
      />
      {Array.from({ length: 11 }, (_, i) => (
        <line
          key={i}
          x1="200"
          y1="52"
          x2="200"
          y2={i % 2 ? 62 : 72}
          stroke="#d9e1ec"
          strokeWidth="3"
          transform={`rotate(${-90 + i * 18} 200 200)`}
        />
      ))}
      <g className="dial-needle" transform={`rotate(${-90 + share * 180} 200 200)`}>
        <path d="M 193 200 L 200 48 L 207 200 Z" fill="#ff9a3d" />
      </g>
      <circle cx="200" cy="200" r="22" fill="#d9e1ec" />
      <circle cx="200" cy="200" r="9" fill="#081233" />
    </svg>
  );
}
