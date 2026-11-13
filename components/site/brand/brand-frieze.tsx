import React from 'react';

interface BrandFriezeProps {
  className?: string;
  color?: string;
  accentColor?: string;
  repeat?: number;
}

/**
 * Single geometric cell matching the exact AGS original visual reference asset
 * (Chevron pairs pointing outwards + central diamond with golden accent core).
 */
export function BrandMotifUnit({
  color = '#512a03',
  accentColor = '#da8500',
  width = 64,
  height = 24,
}: {
  color?: string;
  accentColor?: string;
  width?: number;
  height?: number;
}) {
  return (
    <svg
      viewBox="0 0 70 24"
      width={width}
      height={height}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 select-none"
      aria-hidden="true"
    >
      {/* Left chevron group */}
      <path d="M4 4L12 12L4 20" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11 4L19 12L11 20" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      {/* Center diamond motif */}
      <g transform="translate(25, 0)">
        <path d="M10 2L18 12L10 22L2 12Z" stroke={color} strokeWidth="2.5" fill="none" strokeLinejoin="round" />
        <path d="M10 6L14 12L10 18L6 12Z" fill={accentColor} />
      </g>

      {/* Right chevron group */}
      <g transform="translate(45, 0)">
        <path d="M4 4L12 12L4 20" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11 4L19 12L11 20" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/**
 * Standard horizontal decorative frieze
 */
export function BrandFrieze({
  className = '',
  color = '#512a03',
  accentColor = '#da8500',
  repeat = 6,
}: BrandFriezeProps) {
  return (
    <div
      className={`w-full overflow-hidden flex items-center justify-center opacity-90 select-none py-1 ${className}`}
      aria-hidden="true"
    >
      <div className="flex items-center gap-1 overflow-hidden">
        {Array.from({ length: repeat }).map((_, i) => (
          <BrandMotifUnit
            key={i}
            color={color}
            accentColor={accentColor}
            width={58}
            height={20}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Vertical Column Motif (inspired directly by the Roll-up / Kakemono banner on page 11 of the charter)
 */
export function BrandFriezeVertical({
  className = '',
  color = '#512a03',
  accentColor = '#da8500',
  units = 5,
}: {
  className?: string;
  color?: string;
  accentColor?: string;
  units?: number;
}) {
  return (
    <div
      className={`flex flex-col items-center gap-2 opacity-80 select-none ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: units }).map((_, i) => (
        <div key={i} className="rotate-90 origin-center my-1">
          <BrandMotifUnit
            color={color}
            accentColor={accentColor}
            width={40}
            height={16}
          />
        </div>
      ))}
    </div>
  );
}

/**
 * Compact card header liseré or badge accessory
 */
export function BrandCardLiseret({
  color = '#512a03',
  accentColor = '#da8500',
  repeat = 3,
  className = '',
}: {
  color?: string;
  accentColor?: string;
  repeat?: number;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center gap-1 opacity-75 select-none ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: repeat }).map((_, i) => (
        <BrandMotifUnit
          key={i}
          color={color}
          accentColor={accentColor}
          width={32}
          height={14}
        />
      ))}
    </div>
  );
}

/**
 * Subtle Background Watermark Grid Pattern for Hero or CTA banners
 */
export function BrandPatternWatermark({
  className = '',
  color = '#da8500',
  opacity = 0.05,
}: {
  className?: string;
  color?: string;
  opacity?: number;
}) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="ags-frieze-pattern"
            x="0"
            y="0"
            width="90"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path d="M4 6L12 14L4 22" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M11 6L19 14L11 22" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M35 6L43 14L35 22" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M42 6L50 14L42 22" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ags-frieze-pattern)" />
      </svg>
    </div>
  );
}
