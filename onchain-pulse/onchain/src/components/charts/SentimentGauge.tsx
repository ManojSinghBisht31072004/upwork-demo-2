interface SentimentGaugeProps {
  score: number;
  label: string;
}

export function SentimentGauge({ score, label }: SentimentGaugeProps) {
  const clamped = Math.max(0, Math.min(100, score));
  const radius = 44;
  const circumference = Math.PI * radius;
  const dashOffset = circumference * (1 - clamped / 100);

  const toneColor =
    clamped >= 60 ? '#10B981' : clamped >= 40 ? '#F59E0B' : '#EF4444';

  return (
    <div className="flex items-center justify-between gap-3 mt-1">
      <svg viewBox="0 0 112 64" className="w-28 h-16 overflow-visible shrink-0">
        <defs>
          <linearGradient id="sentiment_arc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="65%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
        </defs>
        <path
          d="M 12 56 A 44 44 0 0 1 100 56"
          fill="none"
          className="stroke-slate-200 dark:stroke-[#192848]"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M 12 56 A 44 44 0 0 1 100 56"
          fill="none"
          stroke="url(#sentiment_arc)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>

      <div className="text-right">
        <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white leading-none">
          {clamped}%
        </div>
        <div
          className="text-sm font-semibold mt-1"
          style={{ color: toneColor }}
        >
          {label}
        </div>
      </div>
    </div>
  );
}
