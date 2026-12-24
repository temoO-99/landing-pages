// Original line art after the rawshan, the carved wooden lattice window of the Hijaz.
import { Hamburger } from "lucide-react";

const BAYS = [58, 172, 286];

export default function Rawshan() {
  return (
    <div className="rawshan" aria-hidden="true" dir="ltr">
      <svg viewBox="0 0 440 540" className="rawshan-svg" focusable="false">
        <defs>
          <pattern id="lattice" width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M9 0 18 9 9 18 0 9Z" fill="none" stroke="#c9a85e" strokeWidth="1.5" />
            <circle cx="9" cy="9" r="2.4" fill="#c9a85e" />
          </pattern>
          <radialGradient id="lamp" cx="50%" cy="62%" r="62%">
            <stop offset="0" stopColor="#ffd995" />
            <stop offset="0.6" stopColor="#d9973f" />
            <stop offset="1" stopColor="#6b4a1c" />
          </radialGradient>
        </defs>

        {/* crest */}
        <g className="rw-crest" fill="none" stroke="#c9a85e" strokeWidth="1.6">
          {Array.from({ length: 11 }, (_, i) => (
            <path key={i} d={`M${40 + i * 33} 62 l8 -12 h4 v-12 h6 v12 h4 l8 12`} />
          ))}
          <path d="M28 70H412M20 82H420" />
        </g>
        <rect x="34" y="82" width="372" height="380" fill="#123a2c" stroke="#c9a85e" strokeWidth="2" />

        {BAYS.map((x) => (
          <g key={x}>
            {/* upper screen */}
            <path d={`M${x} 178 V138 Q${x + 48} 88 ${x + 96} 138 V178Z`} fill="url(#lattice)" stroke="#c9a85e" strokeWidth="1.5" />
            {/* lit opening */}
            <rect x={x} y="192" width="96" height="190" fill="url(#lamp)" />
            {/* two shutter leaves, opened by the intro */}
            <g className="rw-leaf rw-leaf-l">
              <rect x={x} y="192" width="48" height="190" fill="#0f2e24" />
              <rect x={x} y="192" width="48" height="190" fill="url(#lattice)" stroke="#c9a85e" strokeWidth="1.5" />
            </g>
            <g className="rw-leaf rw-leaf-r">
              <rect x={x + 48} y="192" width="48" height="190" fill="#0f2e24" />
              <rect x={x + 48} y="192" width="48" height="190" fill="url(#lattice)" stroke="#c9a85e" strokeWidth="1.5" />
            </g>
            <rect x={x} y="192" width="96" height="190" fill="none" stroke="#e4cb8f" strokeWidth="2.5" />
            <rect x={x} y="394" width="96" height="56" fill="url(#lattice)" stroke="#c9a85e" strokeWidth="1.5" />
          </g>
        ))}

        {/* sill and brackets */}
        <g fill="#0f2e24" stroke="#c9a85e" strokeWidth="1.8">
          <rect x="20" y="462" width="400" height="16" />
          {[62, 196, 330].map((x) => (
            <path key={x} d={`M${x} 478 h48 v10 q-20 4 -20 34 h-8 q0 -30 -20 -34z`} />
          ))}
        </g>
      </svg>
      <span className="rawshan-mark">
        <Hamburger strokeWidth={1.4} />
      </span>
    </div>
  );
}
