import React from 'react';

interface TilePatternProps {
  day: number;
}

/**
 * Patrones geométricos flat-vector inspirados en el calendario editorial rojo/bordó/rosa/blanco.
 * Devuelve el fondo SVG decorativo y la clase de color recomendada para el número del día.
 */
export const getTileNumberColor = (day: number): string => {
  switch (day) {
    case 14:
      return 'text-burgundy';
    case 16:
      return 'text-crimson';
    case 17:
      return 'text-burgundy';
    case 19:
      return 'text-ink';
    default:
      return 'text-surface drop-shadow-[0_2px_0_rgba(94,11,11,0.35)]';
  }
};

export const TilePattern: React.FC<TilePatternProps> = ({ day }) => {
  switch (day) {
    case 12:
      return (
        <svg viewBox="0 0 200 200" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <rect width="200" height="200" fill="#5E0B0B" />
          {[22, 62, 138, 178].map((x) => (
            <path
              key={x}
              d={`M ${x} 0 Q ${x + 12} 25 ${x} 50 T ${x} 100 T ${x} 150 T ${x} 200`}
              fill="none"
              stroke="#D62828"
              strokeWidth="12"
              strokeLinecap="round"
            />
          ))}
        </svg>
      );

    case 13:
      return (
        <svg viewBox="0 0 200 200" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <rect width="200" height="200" fill="#D62828" />
          <line x1="100" y1="0" x2="100" y2="34" stroke="#5E0B0B" strokeWidth="4" />
          <rect x="88" y="30" width="24" height="12" rx="3" fill="#F7C5BE" />
          <circle cx="100" cy="108" r="56" fill="#F7C5BE" />
          <path d="M 52 84 Q 100 62 148 84" fill="none" stroke="#5E0B0B" strokeWidth="7" />
          <path d="M 46 108 Q 100 130 154 108" fill="none" stroke="#D62828" strokeWidth="8" />
          <path d="M 54 134 Q 100 152 146 134" fill="none" stroke="#5E0B0B" strokeWidth="7" />
        </svg>
      );

    case 14:
      return (
        <svg viewBox="0 0 200 200" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <rect width="200" height="200" fill="#D62828" />
          <path d="M 0 0 H 200 V 132 Q 152 152 122 145 Q 102 184 74 152 Q 34 156 0 132 Z" fill="#FFFFFF" />
          <circle cx="100" cy="18" r="14" fill="#F7C5BE" opacity="0.55" />
        </svg>
      );

    case 15:
      return (
        <svg viewBox="0 0 200 200" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <rect width="200" height="200" fill="#5E0B0B" />
          {[0, 40, 80, 120, 160].map((x) => (
            <rect key={x} x={x} y="0" width="20" height="200" fill="#B51D1D" />
          ))}
        </svg>
      );

    case 16:
      return (
        <svg viewBox="0 0 200 200" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <rect width="200" height="200" fill="#F7C5BE" />
          <circle cx="84" cy="112" r="82" fill="#FFFFFF" />
          <circle cx="34" cy="76" r="7" fill="#1A1717" />
          <circle cx="34" cy="108" r="7" fill="#1A1717" />
          <circle cx="34" cy="140" r="7" fill="#1A1717" />
        </svg>
      );

    case 17:
      return (
        <svg viewBox="0 0 200 200" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <defs>
            <pattern id="diag-17" width="28" height="28" patternTransform="rotate(35)" patternUnits="userSpaceOnUse">
              <rect width="28" height="28" fill="#D62828" />
              <rect width="14" height="28" fill="#5E0B0B" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill="url(#diag-17)" />
          <circle cx="100" cy="100" r="46" fill="#FFFFFF" />
        </svg>
      );

    case 18:
      return (
        <svg viewBox="0 0 200 200" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <defs>
            <pattern id="tri-18" width="50" height="50" patternUnits="userSpaceOnUse">
              <rect width="50" height="50" fill="#5E0B0B" />
              <polygon points="0,0 50,0 25,25" fill="#D62828" />
              <polygon points="0,50 50,50 25,25" fill="#B51D1D" />
              <polygon points="0,0 25,25 0,50" fill="#7A1212" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill="url(#tri-18)" />
          <rect x="8" y="8" width="184" height="184" fill="none" stroke="#E5A93C" strokeWidth="4" />
        </svg>
      );

    case 19:
      return (
        <svg viewBox="0 0 200 200" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <rect width="200" height="200" fill="#D62828" />
          <rect x="0" y="72" width="200" height="56" fill="#1A1717" />
          <rect x="52" y="54" width="96" height="92" rx="8" fill="#F3E1B6" />
          <rect x="68" y="70" width="64" height="60" rx="4" fill="#1A1717" />
          <rect x="74" y="76" width="52" height="48" rx="3" fill="#FFFDF9" />
        </svg>
      );

    case 20:
      return (
        <svg viewBox="0 0 200 200" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <rect width="200" height="200" fill="#5E0B0B" />
          <rect x="0" y="72" width="200" height="56" fill="#D62828" opacity="0.6" />
          {/* Petal bursts */}
          {[-28, 0, 28].map((deg, idx) => (
            <ellipse
              key={`top-${idx}`}
              cx="100"
              cy="28"
              rx="6"
              ry="18"
              fill="#FFFFFF"
              transform={`rotate(${deg} 100 42)`}
            />
          ))}
          {[-28, 0, 28].map((deg, idx) => (
            <ellipse
              key={`bot-${idx}`}
              cx="100"
              cy="172"
              rx="6"
              ry="18"
              fill="#FFFFFF"
              transform={`rotate(${deg} 100 158)`}
            />
          ))}
        </svg>
      );

    case 21:
      return (
        <svg viewBox="0 0 200 200" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <rect width="200" height="200" fill="#D62828" />
          {[
            [32, 34],
            [164, 38],
            [36, 162],
            [168, 164],
            [102, 26],
          ].map(([cx, cy], idx) => (
            <g key={idx} transform={`translate(${cx}, ${cy})`} stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round">
              <line x1="-7" y1="0" x2="7" y2="0" />
              <line x1="0" y1="-7" x2="0" y2="7" />
            </g>
          ))}
          {[
            [70, 56],
            [142, 74],
            [52, 114],
            [148, 132],
            [100, 174],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="4.5" fill="#F7C5BE" />
          ))}
        </svg>
      );

    case 22:
      return (
        <svg viewBox="0 0 200 200" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <rect width="200" height="200" fill="#5E0B0B" />
          <circle cx="40" cy="40" r="46" fill="#9A1515" />
          <circle cx="160" cy="40" r="46" fill="#9A1515" />
          <circle cx="100" cy="100" r="48" fill="#B51D1D" />
          <circle cx="40" cy="160" r="46" fill="#9A1515" />
          <circle cx="160" cy="160" r="46" fill="#9A1515" />
        </svg>
      );

    case 23:
      return (
        <svg viewBox="0 0 200 200" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <defs>
            <pattern id="diag-23" width="26" height="26" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
              <rect width="26" height="26" fill="#D62828" />
              <rect width="12" height="26" fill="#5E0B0B" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill="url(#diag-23)" />
          <rect x="12" y="12" width="176" height="176" fill="none" stroke="#FFFFFF" strokeWidth="4" />
          <rect x="20" y="20" width="160" height="160" fill="none" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );

    case 24:
    default:
      return (
        <svg viewBox="0 0 800 220" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <rect width="800" height="220" fill="#5E0B0B" />
          <rect x="0" y="0" width="280" height="220" fill="#D62828" />
          <polygon points="280,0 340,0 240,220 180,220" fill="#B51D1D" />
          {/* Velitas minimalistas inspiradas en la casilla 25 */}
          {[560, 615, 675, 730].map((x, idx) => {
            const h = [70, 105, 130, 88][idx];
            const y = 220 - h;
            return (
              <g key={x}>
                <rect x={x - 8} y={y} width="16" height={h} fill="#D62828" />
                <path d={`M ${x} ${y - 22} Q ${x + 9} ${y - 10} ${x} ${y - 3} Q ${x - 9} ${y - 10} ${x} ${y - 22} Z`} fill="#F3E1B6" />
              </g>
            );
          })}
          <rect x="10" y="10" width="780" height="200" fill="none" stroke="#E5A93C" strokeWidth="4" />
        </svg>
      );
  }
};
