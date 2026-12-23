// Original art: a lock of hair drawn as many fine strands fanned between two guide curves.
// A curve is: M x y, C x1 y1 x2 y2 x y, S x2 y2 x y
type Curve = number[];

export default function Lock({ id, a, b, count, viewBox, colors, className }: {
  id: string; a: Curve; b: Curve; count: number; viewBox: string; colors: [string, string, string]; className?: string;
}) {
  const strands = Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const p = a.map((v, k) => (v + (b[k] - v) * t + Math.sin(i * 2.3 + k * 1.7) * 7).toFixed(1));
    return {
      d: `M${p[0]} ${p[1]}C${p.slice(2, 8).join(" ")}S${p.slice(8).join(" ")}`,
      width: (0.6 + Math.abs(Math.sin(i * 1.9)) * 1.9).toFixed(2),
      opacity: (0.35 + Math.abs(Math.cos(i * 1.3)) * 0.6).toFixed(2),
    };
  });
  return (
    <svg className={className} viewBox={viewBox} fill="none" preserveAspectRatio="none" overflow="visible" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="500">
          <stop offset="0" stopColor={colors[0]} />
          <stop offset="0.5" stopColor={colors[1]} />
          <stop offset="1" stopColor={colors[2]} />
        </linearGradient>
      </defs>
      {strands.map((s, i) => (
        <path key={i} d={s.d} stroke={`url(#${id})`} strokeWidth={s.width} strokeOpacity={s.opacity} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}
