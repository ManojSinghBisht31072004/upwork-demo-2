import { Info } from 'lucide-react';

interface SampleNoticeProps {
  text: string;
  className?: string;
}

export function SampleNotice({ text, className = '' }: SampleNoticeProps) {
  return (
    <div
      className={`flex items-start gap-3 px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-600 leading-relaxed ${className}`}
    >
      <Info className="w-4 h-4 text-steel-600 shrink-0 mt-0.5" aria-hidden="true" />
      <p>{text}</p>
    </div>
  );
}
