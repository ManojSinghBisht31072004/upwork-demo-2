import { AlertCircle, CheckCircle2, MinusCircle } from 'lucide-react';
import type { ListingStatus } from '@/types/property';

interface PropertyStatusBadgeProps {
  status: ListingStatus;
  emphasis?: 'subtle' | 'prominent';
  className?: string;
}

export function PropertyStatusBadge({
  status,
  emphasis = 'subtle',
  className = '',
}: PropertyStatusBadgeProps) {
  const isAvailable = status === 'For Rent' || status === 'For Sale' || status === 'For Lease';
  const isUnavailable = status === 'Listing Information Unavailable';

  if (emphasis === 'prominent') {
    const toneClass = isAvailable
      ? 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]'
      : isUnavailable
        ? 'bg-slate-100 text-slate-600 border-slate-200'
        : 'bg-slate-100 text-slate-700 border-slate-300';

    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 ${toneClass} ${className}`}
      >
        {isAvailable ? (
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        ) : isUnavailable ? (
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <MinusCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        )}
        <span>{status}</span>
      </span>
    );
  }

  const textTone = isAvailable
    ? 'text-[#15803D]'
    : isUnavailable
      ? 'text-slate-500'
      : 'text-slate-600';

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${textTone} ${className}`}
    >
      {isAvailable ? (
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : isUnavailable ? (
        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <MinusCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{status}</span>
    </span>
  );
}
