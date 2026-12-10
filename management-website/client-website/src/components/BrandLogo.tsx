interface BrandLogoProps {
  compact?: boolean;
  darkText?: boolean;
  className?: string;
}

export function ArchwayMark({
  className = 'w-6 h-6',
  strokeColor = '#FFFFFF',
  foundationColor = '#A8C2AE',
}: {
  className?: string;
  strokeColor?: string;
  foundationColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7 25V13.5C7 8.53 11.03 4.5 16 4.5C20.97 4.5 25 8.53 25 13.5V25"
        stroke={strokeColor}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M11.5 25V14C11.5 11.515 13.515 9.5 16 9.5C18.485 9.5 20.5 11.515 20.5 14V25"
        stroke={strokeColor}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <line
        x1="4"
        y1="26"
        x2="28"
        y2="26"
        stroke={foundationColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandLogo({
  compact = false,
  darkText = false,
  className = '',
}: BrandLogoProps) {
  if (compact) {
    return (
      <ArchwayMark
        className={`w-5 h-5 shrink-0 ${className}`}
        strokeColor={darkText ? '#1D2742' : '#9AA8C7'}
        foundationColor="#A8C2AE"
      />
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <ArchwayMark
        className="w-6 h-6 shrink-0"
        strokeColor={darkText ? '#1D2742' : '#FFFFFF'}
        foundationColor={darkText ? '#556F5B' : '#A8C2AE'}
      />
      <span className="font-display text-[15px] tracking-[0.06em] uppercase leading-none">
        <span className={darkText ? 'font-extrabold text-[#1D2742]' : 'font-extrabold text-white'}>
          POPLI
        </span>{' '}
        <span className={darkText ? 'font-medium text-[#5A657D]' : 'font-medium text-[#9AA8C7]'}>
          MANAGEMENT GROUP
        </span>
      </span>
    </span>
  );
}
