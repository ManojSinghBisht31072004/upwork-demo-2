import { APP_CONFIG } from '../config';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function BrandLogo({ variant = 'light', size = 'md' }: BrandLogoProps) {
  const iconSize = size === 'sm' ? 'h-6 w-6' : 'h-7 w-7';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';
  const textColor = variant === 'dark' ? 'text-white' : 'text-[#0B1E3D]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <img
        src="/images/logo-mark.svg"
        alt=""
        aria-hidden="true"
        className={`${iconSize} shrink-0`}
      />
      <span className={`font-bold tracking-tight ${textSize} ${textColor}`} style={{ fontFamily: 'var(--font-display)' }}>
        {APP_CONFIG.brandName}
      </span>
    </span>
  );
}
