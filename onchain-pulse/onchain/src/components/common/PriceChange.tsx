import { formatPercent } from '@/utils/formatters';

interface PriceChangeProps {
  value: number;
  className?: string;
}

export function PriceChange({ value, className = '' }: PriceChangeProps) {
  const isPositive = value >= 0;
  return (
    <span
      className={`inline-flex items-center gap-1 font-mono tabular-nums font-medium whitespace-nowrap ${
        isPositive
          ? 'text-emerald-600 dark:text-emerald-400'
          : 'text-rose-600 dark:text-rose-400'
      } ${className}`}
    >
      <span aria-hidden="true" className="text-[10px] leading-none">
        {isPositive ? '▲' : '▼'}
      </span>
      <span>{formatPercent(value)}</span>
    </span>
  );
}
