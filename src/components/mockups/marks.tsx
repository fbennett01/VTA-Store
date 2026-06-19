import React from "react";

interface MarkProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

export const MonogramMark: React.FC<MarkProps> = ({ className, ...props }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Outer thin ring */}
    <circle cx="50" cy="50" r="40" strokeWidth="2" />
    {/* Downward V / Double-chevron representing 'VF' */}
    <path d="M32 40 L50 58 L68 40" strokeWidth="4" />
    <path d="M32 50 L50 68 L68 50" strokeWidth="4" />
  </svg>
);

export const WordmarkMark: React.FC<MarkProps> = ({ className, ...props }) => (
  <svg
    viewBox="0 0 100 100"
    fill="currentColor"
    className={className}
    {...props}
  >
    {/* Ventura in Caslon display style */}
    <text
      x="50"
      y="32"
      textAnchor="middle"
      className="font-display font-bold uppercase tracking-wider"
      fontSize="16"
      style={{ letterSpacing: "0.05em" }}
    >
      Ventura
    </text>
    {/* Row of chevrons */}
    <text
      x="50"
      y="52"
      textAnchor="middle"
      className="font-mono text-sun-500"
      fontSize="11"
      letterSpacing="0.1em"
    >
      » » »
    </text>
    {/* Forward in Caslon display style */}
    <text
      x="50"
      y="76"
      textAnchor="middle"
      className="font-display font-bold uppercase tracking-wider"
      fontSize="16"
      style={{ letterSpacing: "0.05em" }}
    >
      Forward
    </text>
  </svg>
);

export const PierMark: React.FC<MarkProps> = ({ className, ...props }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Rising Sun */}
    <circle cx="50" cy="40" r="14" fill="currentColor" stroke="none" />
    {/* Deck of the Pier */}
    <path d="M15 62 L85 62" strokeWidth="3" />
    {/* Pilings */}
    <path d="M25 62 L25 75 M35 62 L35 75 M45 62 L45 75 M55 62 L55 75 M65 62 L65 75 M75 62 L75 75" strokeWidth="2" />
    {/* Swells/Waves */}
    <path d="M10 70 Q 30 67 50 70 T 90 70" strokeWidth="1.5" />
    <path d="M15 78 Q 35 75 55 78 T 85 78" strokeWidth="1.5" />
  </svg>
);

export const PointMark: React.FC<MarkProps> = ({ className, ...props }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Coastline silhouette */}
    <path d="M15 40 Q 30 40 40 60 T 85 60" strokeWidth="3" />
    {/* Offshore Swell Arcs */}
    <path d="M25 72 A 18 18 0 0 1 45 72" strokeWidth="2" />
    <path d="M30 80 A 24 24 0 0 1 58 80" strokeWidth="2" />
    {/* Sun in the corner */}
    <circle cx="72" cy="28" r="6" fill="currentColor" stroke="none" />
  </svg>
);

export const O805Mark: React.FC<MarkProps> = ({ className, ...props }) => (
  <svg
    viewBox="0 0 100 100"
    fill="currentColor"
    className={className}
    {...props}
  >
    <text
      x="50"
      y="55"
      textAnchor="middle"
      className="font-mono font-bold"
      fontSize="30"
    >
      805
    </text>
    {/* Three small chevrons beneath */}
    <text
      x="50"
      y="76"
      textAnchor="middle"
      className="font-mono text-sun-500"
      fontSize="12"
      letterSpacing="0.1em"
    >
      »»»
    </text>
  </svg>
);

export const CoordsMark: React.FC<MarkProps> = ({ className, ...props }) => (
  <svg
    viewBox="0 0 100 100"
    fill="currentColor"
    className={className}
    {...props}
  >
    {/* Chevrons above */}
    <text
      x="50"
      y="38"
      textAnchor="middle"
      className="font-mono text-sun-500"
      fontSize="14"
      letterSpacing="0.15em"
    >
      »»»
    </text>
    {/* Coordinates lockup */}
    <text
      x="50"
      y="58"
      textAnchor="middle"
      className="font-mono font-semibold"
      fontSize="10"
      letterSpacing="0.05em"
    >
      34.27°N
    </text>
    <text
      x="50"
      y="76"
      textAnchor="middle"
      className="font-mono font-semibold"
      fontSize="10"
      letterSpacing="0.05em"
    >
      119.23°W
    </text>
  </svg>
);

export const StokeMark: React.FC<MarkProps> = ({ className, ...props }) => (
  <svg
    viewBox="0 0 100 100"
    fill="currentColor"
    className={className}
    {...props}
  >
    {/* SHARING in small mono */}
    <text
      x="50"
      y="30"
      textAnchor="middle"
      className="font-mono font-bold tracking-widest"
      fontSize="7.5"
    >
      SHARING
    </text>
    {/* the Stoke in italic Caslon */}
    <text
      x="50"
      y="55"
      textAnchor="middle"
      className="font-display italic"
      fontSize="15.5"
    >
      the Stoke
    </text>
    {/* Swell lines beneath */}
    <path
      d="M20 70 C 35 66, 45 74, 80 70 M25 78 C 40 74, 50 82, 75 78"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const SunMark: React.FC<MarkProps> = ({ className, ...props }) => (
  <svg
    viewBox="0 0 100 100"
    fill="currentColor"
    className={className}
    {...props}
  >
    {/* Rising Sun Core */}
    <path d="M25 70 A 25 25 0 0 1 75 70 Z" />
    {/* Sun rays radiating outwards */}
    <path
      d="
        M 50 40 L 50 25 
        M 32 48 L 22 36 
        M 68 48 L 78 36 
        M 22 65 L 8 60 
        M 78 65 L 92 60
      "
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
  </svg>
);

// Map of keys to component renders
export const MARKS_MAP = {
  wordmark: WordmarkMark,
  pier: PierMark,
  point: PointMark,
  monogram: MonogramMark,
  o805: O805Mark,
  coords: CoordsMark,
  stoke: StokeMark,
  sun: SunMark,
};
