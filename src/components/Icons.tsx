/**
 * The bespoke icon set, per binding spec. Single-weight 1.25px ink stroke,
 * rounded line caps, drawn in the brand's own line language. NEVER Lucide.
 * NEVER Phosphor. Each glyph rooted in the hand-wash craft itself.
 */

type Props = {
  size?: number;
  color?: string;
  className?: string;
};

const base = (size = 28, color = "currentColor"): React.SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: color,
  strokeWidth: 1.25,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
});

export function IconFoldedMitt({ size, color, className }: Props) {
  return (
    <svg {...base(size, color)} className={className}>
      {/* Folded chenille mitt, knuckle bend, three pile tufts at cuff */}
      <path d="M7 19 L7 11 Q7 7.5 10.5 7.5 L18 7.5 Q22 7.5 22 11 L22 14 Q22 16.5 19.5 17 L13 18.5 Q10.5 19.2 10.5 21.5 L10.5 24 Q10.5 26 8.5 26 L7 26 Q5.5 26 5.5 24.5 Z" />
      {/* Cuff tufts */}
      <path d="M22 11.5 L24.5 11.5" />
      <path d="M22 13 L25 13" />
      <path d="M22 14.5 L24.5 14.5" />
      {/* Knuckle bend mark */}
      <path d="M14 12 Q15.5 14 14 16" opacity="0.5" />
    </svg>
  );
}

export function IconTwoBucket({ size, color, className }: Props) {
  return (
    <svg {...base(size, color)} className={className}>
      {/* Two stacked ovals (top elevation) */}
      <ellipse cx="16" cy="9" rx="9" ry="2.5" />
      <ellipse cx="16" cy="20" rx="9" ry="2.5" />
      {/* Grit guard hatch in rinse bucket (top) */}
      <path d="M10 9 L22 9" opacity="0.55" />
      <path d="M11.5 8.2 L20.5 9.8" opacity="0.55" />
      <path d="M11.5 9.8 L20.5 8.2" opacity="0.55" />
      {/* Droplet falling between */}
      <path d="M16 12.5 Q14.8 14 16 15.5 Q17.2 14 16 12.5 Z" />
    </svg>
  );
}

export function IconStripLight({ size = 120, color, className }: Props) {
  return (
    <svg
      width={size}
      height={(size / 120) * 12}
      viewBox="0 0 120 12"
      fill="none"
      stroke={color || "currentColor"}
      strokeWidth={1.25}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 9 Q40 2 60 4 Q90 7 118 3" />
    </svg>
  );
}

export function IconBeadTrio({ size, color, className }: Props) {
  return (
    <svg {...base(size, color)} className={className}>
      <circle cx="9" cy="20" r="4.5" />
      <circle cx="9" cy="17.5" r="0.7" fill={color || "currentColor"} stroke="none" />
      <circle cx="18" cy="17" r="3" />
      <circle cx="17.4" cy="15.2" r="0.55" fill={color || "currentColor"} stroke="none" />
      <circle cx="25" cy="15" r="1.8" />
      <circle cx="24.7" cy="13.9" r="0.4" fill={color || "currentColor"} stroke="none" />
    </svg>
  );
}

export function IconChenilleWeave({ size, color, className }: Props) {
  return (
    <svg {...base(size, color)} className={className}>
      {/* 3x3 cross-hatch grid of split-fiber Y-shapes */}
      {[6, 16, 26].map((y) =>
        [6, 16, 26].map((x) => (
          <g key={`${x}-${y}`}>
            <path d={`M${x} ${y} L${x} ${y - 3}`} />
            <path d={`M${x} ${y} L${x - 2.4} ${y + 2.2}`} />
            <path d={`M${x} ${y} L${x + 2.4} ${y + 2.2}`} />
          </g>
        )),
      )}
    </svg>
  );
}

export function IconRinseArc({ size, color, className }: Props) {
  return (
    <svg {...base(size, color)} className={className}>
      {/* Hose arc with three falling drops */}
      <path d="M5 11 Q16 4 27 11" />
      <path d="M10 15 Q9 16.8 10 18.5 Q11 16.8 10 15 Z" />
      <path d="M16 17 Q15 18.8 16 20.5 Q17 18.8 16 17 Z" />
      <path d="M22 15 Q21 16.8 22 18.5 Q23 16.8 22 15 Z" />
      {/* Sheet of water on the panel line */}
      <path d="M7 24 Q16 26.5 25 24" opacity="0.55" />
    </svg>
  );
}

export function IconFoamCannon({ size, color, className }: Props) {
  return (
    <svg {...base(size, color)} className={className}>
      {/* Cannon body (three-quarter) */}
      <path d="M8 11 L16 11 Q19 11 19 13.5 L19 15.5 Q19 18 16 18 L8 18 Z" />
      {/* Dial */}
      <circle cx="11" cy="14.5" r="2" />
      {/* Foam fan, three crescents down-left */}
      <path d="M8 18 Q5 21 4 24" />
      <path d="M9.5 19 Q7 22 6 25" />
      <path d="M11 20 Q9 23 8.5 26" />
    </svg>
  );
}

export function IconClayBar({ size, color, className }: Props) {
  return (
    <svg {...base(size, color)} className={className}>
      <path d="M6 14 L24 14 Q26 14 26 16 L26 20 L26 20 Q26 22 24 22 L8 22 Q6 22 6 20 Z" />
      {/* Rounded use corner */}
      <path d="M6 14 Q4 13 5 11" />
      {/* Thumbprint indent */}
      <ellipse cx="16" cy="18" rx="2.4" ry="1.4" opacity="0.65" />
    </svg>
  );
}

export function IconVerticalPass({ size, color, className }: Props) {
  return (
    <svg {...base(size, color)} className={className}>
      {/* Hand silhouette holding folded towel mid-down-stroke */}
      <path d="M12 6 L12 14 Q12 16 14 16 L18 16 Q20 16 20 14 L20 6" opacity="0.55" />
      <path d="M11 14 Q11 20 13 24 L13 27" />
      <path d="M21 14 Q21 20 19 24 L19 27" />
      <path d="M13 27 L19 27" />
      {/* Three motion lines trailing upward */}
      <path d="M9 9 L9 4" opacity="0.7" />
      <path d="M16 8 L16 3" opacity="0.7" />
      <path d="M23 9 L23 4" opacity="0.7" />
    </svg>
  );
}

export function IconBlockMap({ size, color, className }: Props) {
  return (
    <svg {...base(size, color)} className={className}>
      {/* Four corners of the intersection */}
      <rect x="4" y="4" width="10" height="10" />
      <rect x="18" y="4" width="10" height="10" />
      <rect x="4" y="18" width="10" height="10" />
      <rect x="18" y="18" width="10" height="10" />
      {/* Brick hatching on three */}
      <path d="M5.5 7 L12.5 7 M5.5 10 L12.5 10 M5.5 13 L12.5 13" opacity="0.45" />
      <path d="M19.5 7 L26.5 7 M19.5 10 L26.5 10 M19.5 13 L26.5 13" opacity="0.45" />
      <path d="M5.5 21 L12.5 21 M5.5 24 L12.5 24 M5.5 27 L12.5 27" opacity="0.45" />
      {/* Folio mark on the fourth (south-east corner = his shop) */}
      <circle cx="23" cy="23" r="2.4" fill={color || "currentColor"} stroke="none" />
    </svg>
  );
}

export function IconKeyDrop({ size, color, className }: Props) {
  return (
    <svg {...base(size, color)} className={className}>
      {/* Key profile */}
      <circle cx="11" cy="13" r="4" />
      <circle cx="11" cy="13" r="1.4" />
      <path d="M15 13 L25 13 L25 16 L23 16 L23 14 L21 14 L21 16 L19 16" />
      {/* Bead hanging from fob */}
      <path d="M11 18 L11 22" opacity="0.45" />
      <circle cx="11" cy="24" r="1.4" />
    </svg>
  );
}

export function IconDeckledCorner({ size, color, className }: Props) {
  return (
    <svg {...base(size, color)} className={className}>
      {/* Torn paper corner with three uneven fibers */}
      <path d="M6 6 L26 6 L26 26 L6 26 Z" opacity="0" />
      <path d="M6 6 L20 6 Q17 9 19 12 Q22 14 19 17 Q16 19 18 22 Q21 24 18 27" />
      <path d="M20 6 L19 4" opacity="0.55" />
      <path d="M22 6 L23 3.5" opacity="0.55" />
      <path d="M24 6 L25 4.5" opacity="0.55" />
    </svg>
  );
}

export function IconFolioS({ size, color, className }: Props) {
  return (
    <svg {...base(size, color)} className={className}>
      {/* Serif S whose lower bowl cradles one bead */}
      <path d="M22 9 Q19 6 14 6 Q9 6 9 10 Q9 13 14 14 Q19 15 19 18 Q19 22 14 22 Q9 22 7 19" />
      <circle cx="14" cy="20" r="1.6" fill={color || "currentColor"} stroke="none" />
    </svg>
  );
}
