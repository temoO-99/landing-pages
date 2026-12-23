type P = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
} as const;

export const Cup = ({ className }: P) => (
  <svg viewBox="0 0 120 110" className={className} {...base}>
    <path d="M22 48c18-5 50-5 68 0-1 26-12 45-34 45S23 74 22 48Z" />
    <path d="M90 56c22-4 20 26-6 24M10 100c26 8 68 8 94-1M44 36c-10-10 8-14-1-26M66 36c-10-10 8-14-1-26" />
  </svg>
);

export const Sun = ({ className }: P) => (
  <svg viewBox="0 0 80 80" className={className} {...base}>
    <path d="M40 24c10 0 17 7 16 17s-8 16-17 15-16-8-15-17 7-15 16-15ZM40 4v9M40 68v8M5 40h9M67 41h9M15 15l7 7M58 58l7 7M65 15l-7 7M22 58l-7 7" />
  </svg>
);

export const Moon = ({ className }: P) => (
  <svg viewBox="0 0 80 80" className={className} {...base}>
    <path d="M50 10C30 12 16 25 16 43s15 29 32 28c10-1 17-6 21-13-19 4-33-6-35-21-1-12 5-22 16-27ZM62 18v12M56 24h12" />
  </svg>
);

export const Squiggle = ({ className }: P) => (
  <svg viewBox="0 0 220 24" className={className} preserveAspectRatio="none" {...base}>
    <path d="M4 16c24-14 36 6 58-2s34-10 54-2 36 6 54-2 30-2 46-4" />
  </svg>
);

export const Spark = ({ className }: P) => (
  <svg viewBox="0 0 30 30" className={className} {...base}>
    <path d="M15 3c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12Z" />
  </svg>
);
