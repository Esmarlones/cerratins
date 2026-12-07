/** SVG reutilizável — buriti e árvore de Cerrado (pequi/pau-terra). */

type TreeProps = {
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  fill?: string;
};

/** Buriti: tronco alto e fino + copa em leque de folhas arqueadas */
export function Buriti({
  x,
  y,
  scale = 1,
  opacity = 1,
  fill = "currentColor",
}: TreeProps) {
  const s = scale;
  return (
    <g
      transform={`translate(${x} ${y}) scale(${s})`}
      fill={fill}
      opacity={opacity}
    >
      {/* tronco */}
      <path d="M-3.2 0 V-118 Q-2.5 -122 0 -122 Q2.5 -122 3.2 -118 V0 Z" />
      {/* leque */}
      {[
        "M0 -118 Q-48 -108 -62 -78",
        "M0 -118 Q-36 -128 -52 -98",
        "M0 -118 Q-18 -138 -28 -112",
        "M0 -118 Q0 -142 0 -116",
        "M0 -118 Q18 -138 28 -112",
        "M0 -118 Q36 -128 52 -98",
        "M0 -118 Q48 -108 62 -78",
        "M0 -118 Q-28 -100 -42 -70",
        "M0 -118 Q28 -100 42 -70",
      ].map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke={fill}
          strokeWidth={2.4 - (i % 3) * 0.25}
          strokeLinecap="round"
          opacity={0.75 + (i % 4) * 0.06}
        />
      ))}
      {/* folíolos nas pontas */}
      <ellipse cx="-58" cy="-76" rx="7" ry="3.5" transform="rotate(-25 -58 -76)" />
      <ellipse cx="58" cy="-76" rx="7" ry="3.5" transform="rotate(25 58 -76)" />
      <ellipse cx="-48" cy="-96" rx="6" ry="3" transform="rotate(-40 -48 -96)" />
      <ellipse cx="48" cy="-96" rx="6" ry="3" transform="rotate(40 48 -96)" />
    </g>
  );
}

/** Árvore de Cerrado: tronco retorcido, galhos tortuosos, copa achatada */
export function CerradoTree({
  x,
  y,
  scale = 1,
  opacity = 1,
  fill = "currentColor",
}: TreeProps) {
  const s = scale;
  return (
    <g
      transform={`translate(${x} ${y}) scale(${s})`}
      fill={fill}
      opacity={opacity}
    >
      {/* tronco tortuoso */}
      <path d="M2 0 C-4 -28 8 -52 -2 -78 C-8 -92 6 -104 0 -118 L4 -118 C10 -104 -2 -92 4 -78 C12 -52 2 -28 6 0 Z" />
      {/* galhos */}
      <path
        d="M0 -90 C-22 -98 -38 -92 -48 -80 M-18 -100 C-30 -112 -24 -120 -16 -124"
        fill="none"
        stroke={fill}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M2 -95 C24 -102 40 -94 52 -78 M16 -108 C28 -118 36 -116 42 -108"
        fill="none"
        stroke={fill}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* copa achatada irregular */}
      <path d="M-56 -118 C-62 -132 -48 -148 -28 -150 C-18 -158 -4 -160 10 -156 C26 -162 44 -154 54 -140 C66 -136 68 -122 58 -114 C48 -108 30 -112 18 -108 C4 -102 -16 -104 -32 -110 C-44 -108 -52 -112 -56 -118 Z" />
      <ellipse cx="-34" cy="-128" rx="18" ry="10" opacity="0.35" />
      <ellipse cx="28" cy="-130" rx="20" ry="11" opacity="0.3" />
    </g>
  );
}
