// Original line art. All decorative.
const svg = { "aria-hidden": true, focusable: false, fill: "none", stroke: "currentColor" } as const;
const r2 = (n: number) => Math.round(n * 100) / 100;

/** Parallel strands falling in one wave, like combed hair. */
export function Strands() {
  return (
    <svg {...svg} viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice">
      {Array.from({ length: 19 }, (_, i) => {
        const x = -40 + i * 26;
        const w = r2(70 + Math.sin(i / 3) * 34);
        return (
          <path
            key={i}
            strokeWidth={i % 4 === 0 ? 11 : 5}
            d={`M${x + 40} -20 C ${r2(x + 40 + w)} 90, ${r2(x + 40 - w)} 200, ${x + 30} 300 S ${r2(x + w)} 450, ${x - 10} 545`}
          />
        );
      })}
    </svg>
  );
}

const shapes: React.ReactNode[] = [
  // strands
  [0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${30 + i * 28} 0 C ${90 + i * 28} 60 ${-30 + i * 28} 120 ${30 + i * 28} 200`} />),
  // hand mirror
  <g key="m">
    <circle cx="100" cy="76" r="62" />
    <circle cx="100" cy="76" r="42" />
    <path d="M100 138V200" strokeWidth="24" />
  </g>,
  // arched doorways
  [0, 1, 2, 3].map((i) => <path key={i} d={`M${25 + i * 20} 200V${90 + i * 4}a${75 - i * 20} ${75 - i * 20} 0 0 1 ${150 - i * 40} 0V200`} />),
  // brow arcs
  [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M14 ${70 + i * 28}Q96 ${6 + i * 28} 188 ${52 + i * 28}`} strokeWidth={r2(10 - i * 1.6)} />),
  // dotted rosette
  <g key="r">
    <circle cx="100" cy="100" r="18" fill="currentColor" />
    {Array.from({ length: 10 }, (_, i) => (
      <g key={i} transform={`rotate(${i * 36} 100 100)`}>
        <path d="M100 74C76 52 86 30 100 20C114 30 124 52 100 74Z" />
        <circle cx="100" cy="7" r="4" fill="currentColor" stroke="none" />
      </g>
    ))}
  </g>,
  // ripples
  [16, 34, 52, 70, 88].map((r) => <circle key={r} cx="100" cy="100" r={r} />),
  // smooth sweep
  [0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${-90 + i * 45} 200L${30 + i * 45} 0`} strokeWidth={i < 3 ? 16 : 3} />),
];

export function CategoryArt({ index }: { index: number }) {
  return (
    <svg {...svg} viewBox="0 0 200 200" strokeWidth="6" className="cat-art">
      {shapes[index % shapes.length]}
    </svg>
  );
}
