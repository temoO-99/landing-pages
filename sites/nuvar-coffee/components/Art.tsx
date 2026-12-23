// Original decorative SVG art: an eight-point glazed tile and a tiled arch with the sun at its zenith.

export function Star({ size = 40, fill = "#173a8f", core = "#f6b73c" }: { size?: number; fill?: string; core?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 40 40">
      <path d="M20 1l5.6 5.6H34v8.4L39 20l-5 5v8.4h-8.4L20 39l-5.6-5.6H6V25L1 20l5-5V6.6h8.4z" fill={fill} />
      <circle cx="20" cy="20" r="6" fill={core} />
    </svg>
  );
}

const TILE = 58;
const COLORS = ["#a8431f", "#f3f6fb", "#2f57b8"];

export function Arch() {
  const tiles = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 6; col++) {
      const bg = COLORS[(row + col) % 3];
      const light = bg === "#f3f6fb";
      tiles.push(
        <g key={`${row}-${col}`} transform={`translate(${27 + col * TILE} ${370 + row * TILE})`}>
          <g className="tile">
            <rect width={TILE - 2} height={TILE - 2} rx="3" fill={bg} />
            <path
              d="M28 5l6.5 10.5L47 9l-6.5 12.5L51 28l-10.5 6.5L47 47l-12.5-6.5L28 51l-6.5-10.5L9 47l6.5-12.5L5 28l10.5-6.5L9 9l12.5 6.5z"
              fill={light ? "#173a8f" : "#f3f6fb"}
            />
            <circle cx="28" cy="28" r="8" fill={light ? "#a8431f" : "#f6b73c"} />
          </g>
        </g>,
      );
    }
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 400 544" className="block h-auto w-full">
      <defs>
        <clipPath id="arch-clip">
          <path d="M26 544V224C26 120 112 62 200 24c88 38 174 96 174 200v320z" />
        </clipPath>
      </defs>
      <path d="M6 544V224C6 106 102 44 200 2c98 42 194 104 194 222v320z" fill="#f3f6fb" />
      <path d="M16 544V224C16 113 107 53 200 13c93 40 184 100 184 211v320" fill="none" stroke="#a8431f" strokeWidth="11" strokeDasharray="22 8" />
      <g clipPath="url(#arch-clip)">
        <rect width="400" height="544" fill="#0f2463" />
        <circle cx="200" cy="300" r="165" fill="none" stroke="#cfdcf5" strokeOpacity=".45" strokeWidth="2" strokeDasharray="2 9" />
        {/* the sun travels up its path and rests at the top */}
        <g className="sun-orbit">
          <g transform="translate(200 135)">
            <g className="rays">
              {Array.from({ length: 16 }, (_, i) => (
                <path key={i} d="M-4-52L0-72 4-52z" fill="#f6b73c" transform={`rotate(${i * 22.5})`} />
              ))}
            </g>
            <circle r="44" fill="#f6b73c" />
          </g>
        </g>
        <path d="M0 320q25-18 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0v240H0z" fill="#2f57b8" />
        <path d="M0 343q25-18 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0v220H0z" fill="#173a8f" />
        {tiles}
      </g>
    </svg>
  );
}
