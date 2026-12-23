// Original decorative SVG art. All of it is hidden from assistive tech.

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <path d="M20 0C21.6 12 28 18.4 40 20 28 21.6 21.6 28 20 40 18.4 28 12 21.6 0 20 12 18.4 18.4 12 20 0Z" fill="currentColor" />
    </svg>
  );
}

export function BarberPole({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 300" preserveAspectRatio="xMidYMid meet" className={className} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="pole-glass">
          <rect x="18" y="58" width="44" height="184" />
        </clipPath>
      </defs>
      <circle cx="40" cy="20" r="17" fill="#e8b44c" />
      <circle cx="34" cy="14" r="4" fill="#fbf5e6" />
      <rect x="10" y="36" width="60" height="22" rx="4" fill="#14213d" />
      <rect x="14" y="44" width="52" height="4" fill="#e8b44c" />
      <rect x="18" y="58" width="44" height="184" fill="#fbf5e6" />
      <g clipPath="url(#pole-glass)">
        <g className="pole-stripes">
          {Array.from({ length: 10 }, (_, i) => {
            const y = i * 48 - 20;
            return (
              <g key={i}>
                <path d={`M18 ${y + 28}L62 ${y}V${y + 16}L18 ${y + 44}Z`} fill="#be1e2d" />
                <path d={`M18 ${y + 52}L62 ${y + 24}V${y + 32}L18 ${y + 60}Z`} fill="#14213d" />
              </g>
            );
          })}
        </g>
        <rect x="24" y="58" width="6" height="184" fill="#fff" opacity=".55" />
      </g>
      <rect x="10" y="242" width="60" height="22" rx="4" fill="#14213d" />
      <rect x="14" y="252" width="52" height="4" fill="#e8b44c" />
      <path d="M24 264h32l-10 22H34Z" fill="#14213d" />
      <circle cx="40" cy="290" r="8" fill="#e8b44c" />
    </svg>
  );
}

const windows = (x: number, y: number, count: number, gap: number) =>
  Array.from({ length: count }, (_, i) => (
    <path key={`${x}-${i}`} d={`M${x + i * gap} ${y + 30}v-18a9 9 0 0 1 18 0v18Z`} fill="#14213d" />
  ));

/** Layered street scene; each [data-depth] layer is moved by GSAP on scroll. */
export function StreetScene() {
  const rays = Array.from({ length: 18 }, (_, i) => i * 20);
  return (
    <div className="scene" aria-hidden="true">
      <svg data-depth="120" className="scene-layer" viewBox="0 0 800 340" preserveAspectRatio="xMidYMax slice">
        <g fill="#e8b44c">
          {rays.map((a) => (
            <path key={a} d="M400 270L372 -60H428Z" transform={`rotate(${a} 400 270)`} opacity=".13" />
          ))}
          <circle cx="400" cy="250" r="92" />
        </g>
      </svg>
      <svg data-depth="70" className="scene-layer" viewBox="0 0 800 340" preserveAspectRatio="xMidYMax slice">
        <path d="M0 250L70 190 120 222 196 150 262 228 330 200 400 250 470 196 540 232 626 142 694 214 748 182 800 222V480H0Z" fill="#7d2a3c" />
      </svg>
      <svg data-depth="34" className="scene-layer" viewBox="0 0 800 340" preserveAspectRatio="xMidYMax slice">
        <g fill="#f3e9d2">
          <path d="M20 480V246h24v-12h16v12h24v-12h16v12h40v234Z" />
          <path d="M150 480V268h120v212Z" />
          <path d="M520 480V258h50v-10a30 30 0 0 1 60 0v10h50v222Z" />
          <path d="M690 480V236h18v-12h16v12h22v-12h16v12h28v244Z" />
          <path d="M306 480V290h178v190Z" />
        </g>
        {windows(34, 260, 3, 34)}
        {windows(166, 282, 3, 34)}
        {windows(536, 272, 4, 36)}
        {windows(704, 250, 2, 40)}
        {windows(330, 296, 4, 38)}
      </svg>
      <svg data-depth="0" className="scene-layer" viewBox="0 0 800 340" preserveAspectRatio="xMidYMax slice">
        <rect y="322" width="800" height="200" fill="#0c1529" />
        {[96, 704].map((x) => (
          <g key={x}>
            <rect x={x - 3} y="236" width="6" height="90" fill="#0c1529" />
            <circle cx={x} cy="232" r="11" fill="#e8b44c" stroke="#0c1529" strokeWidth="4" />
          </g>
        ))}
      </svg>
    </div>
  );
}
