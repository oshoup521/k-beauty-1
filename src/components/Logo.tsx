import React from 'react';

interface LogoProps {
  className?: string;
  onClick?: () => void;
  /** 'light' = for light/glass backgrounds (default). 'dark' = for dark/charcoal backgrounds. */
  variant?: 'light' | 'dark';
  /** Size multiplier for the emblem. Default: 1 (nav size). Use 2+ for footer. */
  scale?: number;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  onClick,
  variant = 'light',
  scale = 1,
}) => {
  const kColor   = variant === 'dark' ? '#F5F5F7' : '#1A1A1B';
  const textClass = variant === 'dark'
    ? 'text-salon-white group-hover:text-salon-gold'
    : 'text-salon-charcoal group-hover:text-salon-gold';

  const size = 36 * scale;

  return (
    <div
      onClick={onClick}
      className={`select-none cursor-pointer flex items-center gap-2 group ${className}`}
      title="K's Beauty"
    >
      {/* Emblem mark */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        {/* Outer decorative circle */}
        <circle cx="18" cy="18" r="17" stroke="#D4AF37" strokeWidth="0.75" opacity="0.6" />

        {/* Inner thin circle */}
        <circle cx="18" cy="18" r="14.5" stroke="#D4AF37" strokeWidth="0.4" opacity="0.35" />

        {/* Top ornament – small diamond */}
        <path d="M18 1.5 L19.1 3.2 L18 4.9 L16.9 3.2 Z" fill="#D4AF37" opacity="0.9" />

        {/* Bottom ornament – small diamond */}
        <path d="M18 34.5 L19.1 32.8 L18 31.1 L16.9 32.8 Z" fill="#D4AF37" opacity="0.9" />

        {/* Left ornament */}
        <path d="M1.5 18 L3.2 16.9 L4.9 18 L3.2 19.1 Z" fill="#D4AF37" opacity="0.9" />

        {/* Right ornament */}
        <path d="M34.5 18 L32.8 16.9 L31.1 18 L32.8 19.1 Z" fill="#D4AF37" opacity="0.9" />

        {/* Letter K – elegant serif style */}
        {/* Vertical stem */}
        <path
          d="M13 10.5 L13 25.5"
          stroke={kColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Upper arm */}
        <path
          d="M13 18 Q18 14.5 22.5 10.5"
          stroke={kColor}
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />
        {/* Lower arm */}
        <path
          d="M13 18 Q18 21.5 22.5 25.5"
          stroke={kColor}
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Small gold accent dot at junction */}
        <circle cx="13.5" cy="18" r="1.1" fill="#D4AF37" opacity="0.9" />

        {/* Tiny serif feet on stem */}
        <path d="M11.5 10.5 L14.5 10.5" stroke="#D4AF37" strokeWidth="0.8" strokeLinecap="round" opacity="0.8" />
        <path d="M11.5 25.5 L14.5 25.5" stroke="#D4AF37" strokeWidth="0.8" strokeLinecap="round" opacity="0.8" />
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif font-bold transition-colors duration-300 ${textClass}`}
          style={{
            fontSize: scale === 1 ? 'clamp(0.85rem, 2.8vw, 1.1rem)' : `${scale * 0.95}rem`,
            letterSpacing: '0.2em',
          }}
        >
          K'S
        </span>
        <span
          className="uppercase text-salon-gold"
          style={{
            fontSize: scale === 1 ? 'clamp(0.4rem, 1.2vw, 0.52rem)' : `${scale * 0.46}rem`,
            letterSpacing: '0.32em',
          }}
        >
          beauty
        </span>
      </div>
    </div>
  );
};
