import { BRAND_CONFIG } from '../config/brand';

interface MonogramProps {
  className?: string;
  strokeColor?: string;
  accentColor?: string;
}

export function BrandMonogram({
  className = 'w-8 h-8',
  strokeColor = 'currentColor',
  accentColor = '#A8844C',
}: MonogramProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="27"
        stroke={accentColor}
        strokeWidth="1.5"
        strokeOpacity="0.8"
      />
      <path
        d="M41.5 21C39.2 18.2 35.8 16.8 31.8 16.8C26.1 16.8 22 20.1 22 24.6C22 29.3 26.5 31.1 32.3 32.3C38.5 33.7 42.8 35.6 42.8 40.6C42.8 45.4 38.4 48.6 32.3 48.6C27.5 48.6 23.4 46.7 21 43.2"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M17 32.5H47"
        stroke={accentColor}
        strokeWidth="1.1"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface WordmarkProps {
  variant?: 'inline' | 'stacked';
  theme?: 'dark' | 'light';
  showLocation?: boolean;
}

export function BrandWordmark({
  variant = 'inline',
  theme = 'dark',
  showLocation = false,
}: WordmarkProps) {
  const ink = theme === 'dark' ? 'text-[#1C1B19]' : 'text-[#F7F5F0]';
  const muted = theme === 'dark' ? 'text-[#8C8275]' : 'text-[#A69C8D]';

  if (variant === 'stacked') {
    return (
      <div className="inline-flex flex-col items-center text-center select-none">
        <BrandMonogram
          className="w-11 h-11 mb-2.5"
          strokeColor={theme === 'dark' ? '#1C1B19' : '#F7F5F0'}
        />
        <span
          className={`font-editorial text-2xl tracking-[0.26em] font-medium ${ink}`}
        >
          {BRAND_CONFIG.name}
        </span>
        {showLocation && (
          <span
            className={`mt-1 text-[10px] tracking-[0.3em] uppercase ${muted}`}
          >
            {BRAND_CONFIG.regionTag}
          </span>
        )}
      </div>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${ink}`}
    >
      <BrandMonogram
        className="w-6 h-6 shrink-0"
        strokeColor={theme === 'dark' ? '#1C1B19' : '#F7F5F0'}
      />
      <span className="font-editorial text-xl tracking-[0.22em] font-medium">
        {BRAND_CONFIG.name}
      </span>
    </span>
  );
}
