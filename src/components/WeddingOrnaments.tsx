import React from 'react';

export const BotanicalDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3.5 ${className}`} aria-hidden="true">
    <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent via-[#C5A059]/65 to-[#C5A059]/85" />
    <svg
      width="44"
      height="20"
      viewBox="0 0 44 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-[#C5A059] shrink-0"
    >
      {/* Left delicate botanical sprig */}
      <path
        d="M2 10C7 10 12 10 17 10"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M11 10C9.5 6.8 7 5.5 5 5.8C5.6 8 7.5 9.8 11 10Z"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path
        d="M11 10C9.5 13.2 7 14.5 5 14.2C5.6 12 7.5 10.2 11 10Z"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="currentColor"
        fillOpacity="0.14"
      />
      {/* Center diamond bloom */}
      <path
        d="M22 3.5L25.2 10L22 16.5L18.8 10L22 3.5Z"
        stroke="currentColor"
        strokeWidth="0.95"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <circle cx="22" cy="10" r="1.4" fill="currentColor" />
      {/* Right delicate botanical sprig */}
      <path
        d="M27 10C32 10 37 10 42 10"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M33 10C34.5 6.8 37 5.5 39 5.8C38.4 8 36.5 9.8 33 10Z"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path
        d="M33 10C34.5 13.2 37 14.5 39 14.2C38.4 12 36.5 10.2 33 10Z"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="currentColor"
        fillOpacity="0.14"
      />
    </svg>
    <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent via-[#C5A059]/65 to-[#C5A059]/85" />
  </div>
);

export const IntertwinedRingsEmblem: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 68"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="goldRingGradA" x1="16" y1="14" x2="72" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#EAD5A2" />
        <stop offset="45%" stopColor="#C5A059" />
        <stop offset="100%" stopColor="#936D2B" />
      </linearGradient>
      <linearGradient id="goldRingGradB" x1="48" y1="14" x2="104" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F0DFB4" />
        <stop offset="50%" stopColor="#C8A257" />
        <stop offset="100%" stopColor="#9C7531" />
      </linearGradient>
    </defs>

    {/* Subtle golden glint above rings */}
    <path
      d="M60 4L61.3 8.7L66 10L61.3 11.3L60 16L58.7 11.3L54 10L58.7 8.7L60 4Z"
      fill="#D7B56D"
      className="animate-sparkle"
      style={{ transformOrigin: '60px 10px' }}
    />
    <circle cx="43" cy="14" r="1.2" fill="#DEC07E" opacity="0.7" />
    <circle cx="77" cy="14" r="1.2" fill="#DEC07E" opacity="0.7" />

    {/* Left Ring */}
    <circle
      cx="46"
      cy="39"
      r="19"
      stroke="url(#goldRingGradA)"
      strokeWidth="2.8"
    />
    <circle
      cx="46"
      cy="39"
      r="16"
      stroke="#EBD6A7"
      strokeWidth="0.65"
      opacity="0.7"
    />

    {/* Right Ring */}
    <circle
      cx="74"
      cy="39"
      r="19"
      stroke="url(#goldRingGradB)"
      strokeWidth="2.8"
    />
    <circle
      cx="74"
      cy="39"
      r="16"
      stroke="#EBD6A7"
      strokeWidth="0.65"
      opacity="0.7"
    />

    {/* Subtle diamond setting highlight on left ring top-right */}
    <path
      d="M55 21.5L57.5 18.5L60 21.5L57.5 24.5L55 21.5Z"
      fill="#FFFDF8"
      stroke="#C5A059"
      strokeWidth="0.9"
    />
  </svg>
);

export const MonogramCrest: React.FC<{ size?: 'sm' | 'md' | 'lg'; className?: string }> = ({
  size = 'md',
  className = '',
}) => {
  const dimensions =
    size === 'sm'
      ? 'h-12 w-12 text-base'
      : size === 'lg'
        ? 'h-24 w-24 text-3xl'
        : 'h-18 w-18 text-2xl';

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full ${dimensions} ${className}`}
      aria-label="Adila Hamna and Binyamin Monogram"
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full text-[#C5A059]"
      >
        {/* Outer double filigree ring */}
        <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.6" />
        <circle
          cx="50"
          cy="50"
          r="41.5"
          stroke="currentColor"
          strokeWidth="0.65"
          strokeDasharray="2 3"
          strokeOpacity="0.55"
        />
        {/* Top botanical bud */}
        <path
          d="M50 3C51.6 6.2 51.6 8.5 50 10.2C48.4 8.5 48.4 6.2 50 3Z"
          fill="currentColor"
          fillOpacity="0.55"
        />
        <path
          d="M44 6.5C46.5 7 48.2 8.2 49 10C46.5 10.2 44.8 9 44 6.5Z"
          fill="currentColor"
          fillOpacity="0.4"
        />
        <path
          d="M56 6.5C53.5 7 51.8 8.2 51 10C53.5 10.2 55.2 9 56 6.5Z"
          fill="currentColor"
          fillOpacity="0.4"
        />
        {/* Bottom delicate flourish */}
        <circle cx="50" cy="94" r="1.4" fill="currentColor" fillOpacity="0.6" />
      </svg>
      <div className="relative z-10 flex items-baseline justify-center font-serif-editorial font-light tracking-wider text-[#9A7534]">
        <span>A</span>
        <span className="font-script mx-0.5 text-[0.78em] text-[#C5A059]">&amp;</span>
        <span>B</span>
      </div>
    </div>
  );
};

export const CornerFiligree: React.FC<{ position: 'tl' | 'tr' | 'bl' | 'br' }> = ({ position }) => {
  const transformClass =
    position === 'tl'
      ? 'top-3 left-3'
      : position === 'tr'
        ? 'top-3 right-3 -scale-x-100'
        : position === 'bl'
          ? 'bottom-3 left-3 -scale-y-100'
          : 'bottom-3 right-3 -scale-x-100 -scale-y-100';

  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 38 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none absolute ${transformClass} text-[#C5A059]/65`}
    >
      <path d="M1 24V1H24" stroke="currentColor" strokeWidth="1" />
      <path d="M5 18V5H18" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.65" />
      <circle cx="5" cy="5" r="1.5" fill="currentColor" fillOpacity="0.7" />
      <path
        d="M9 1C9 5.5 5.5 9 1 9"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeOpacity="0.55"
      />
    </svg>
  );
};
