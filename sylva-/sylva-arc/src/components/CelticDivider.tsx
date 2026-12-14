interface CelticDividerProps {
  tone?: 'dark' | 'light';
  className?: string;
}

export function CelticDivider({ tone = 'light', className = '' }: CelticDividerProps) {
  const lineColor = tone === 'dark' ? 'bg-[#B89A62]/30' : 'bg-[#493B2D]/20';
  const strokeColor = tone === 'dark' ? '#B89A62' : '#493B2D';

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className={`h-px flex-1 max-w-28 ${lineColor}`} />
      <svg
        width="34"
        height="20"
        viewBox="0 0 34 20"
        fill="none"
        className="shrink-0 opacity-75"
      >
        <path
          d="M17 2.5C20.5 6.5 20.5 13.5 17 17.5C13.5 13.5 13.5 6.5 17 2.5Z"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <path
          d="M6.5 10C10.5 6.5 14.5 6.5 17 10C14.5 13.5 10.5 13.5 6.5 10Z"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <path
          d="M27.5 10C23.5 6.5 19.5 6.5 17 10C19.5 13.5 23.5 13.5 27.5 10Z"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
      </svg>
      <span className={`h-px flex-1 max-w-28 ${lineColor}`} />
    </div>
  );
}

export function OrganicEdge({
  fillClassName,
  flip = false,
}: {
  fillClassName: string;
  flip?: boolean;
}) {
  return (
    <div
      className={`pointer-events-none w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className={`block h-8 w-full sm:h-12 ${fillClassName}`}
      >
        <path
          d="M0,24 C240,56 480,0 720,26 C960,52 1200,12 1440,32 L1440,56 L0,56 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
