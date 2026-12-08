import { ReactNode } from 'react';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  dark?: boolean;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  action,
  dark = false,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col justify-between gap-4 border-b border-[#E4E0D8]/80 pb-6 md:flex-row md:items-end">
      <div className="max-w-2xl">
        {kicker && (
          <p
            className={`text-xs font-semibold tracking-widest uppercase ${
              dark ? 'text-[#E6CFA0]' : 'text-[#9A742B]'
            }`}
          >
            {kicker}
          </p>
        )}
        <h2
          className={`mt-2 font-display text-3xl font-semibold tracking-tight [text-wrap:balance] sm:text-4xl ${
            dark ? 'text-white' : 'text-[#0F2342]'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`mt-3 text-base leading-relaxed ${
              dark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
