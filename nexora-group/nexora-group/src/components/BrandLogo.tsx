import { Link } from 'react-router-dom';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function BrandLogo({ variant = 'light', className = '' }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <Link
      to="/"
      aria-label="NEXORA GROUP Home"
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group ${className}`}
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
      >
        <path
          d="M10 50L19 14H29.5L38 37L43.5 14H53L44 50H33.5L25 27L19.5 50H10Z"
          fill={isLight ? '#FFFFFF' : '#0B1B30'}
        />
        <path
          d="M19 14H29.5L34.5 27.5L25 27L19 14Z"
          fill={isLight ? '#93C5FD' : '#1D4ED8'}
        />
      </svg>
      <span
        className={`font-display text-lg font-bold tracking-[0.06em] whitespace-nowrap ${
          isLight ? 'text-white' : 'text-navy-900'
        }`}
      >
        NEXORA GROUP
      </span>
    </Link>
  );
}
