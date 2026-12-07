import { Database, RotateCcw, SearchX } from 'lucide-react';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: ReactNode;
}

export function EmptyState({ title, description, actionLabel, onAction, icon }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <div className="w-11 h-11 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] flex items-center justify-center text-slate-500 dark:text-slate-400 mb-3">
        {icon ?? <SearchX className="w-5 h-5" />}
      </div>
      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
        {title}
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium transition-colors whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{actionLabel}</span>
        </button>
      )}
    </div>
  );
}

export function TableLoadingSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
      <div className="h-10 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 flex items-center gap-4">
        <div className="h-3 w-24 rounded bg-slate-200 dark:bg-slate-800 animate-pulse" />
        <div className="h-3 w-16 rounded bg-slate-200 dark:bg-slate-800 animate-pulse ml-auto" />
        <div className="h-3 w-16 rounded bg-slate-200 dark:bg-slate-800 animate-pulse" />
        <div className="h-3 w-20 rounded bg-slate-200 dark:bg-slate-800 animate-pulse" />
      </div>
      <div className="divide-y divide-[var(--border-hairline)]">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="h-11 px-4 flex items-center gap-4">
            <div className="w-7 h-7 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse shrink-0" />
            <div className="h-3.5 w-28 rounded bg-slate-200 dark:bg-slate-800 animate-pulse" />
            <div className="h-3.5 w-16 rounded bg-slate-200 dark:bg-slate-800 animate-pulse ml-auto" />
            <div className="h-3.5 w-14 rounded bg-slate-200 dark:bg-slate-800 animate-pulse" />
            <div className="h-3.5 w-20 rounded bg-slate-200 dark:bg-slate-800 animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function DemoDataNotice({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <span
        title="Simulated local demo dataset for prototype evaluation"
        className="inline-flex items-center gap-1.5 text-xs text-blue-700 dark:text-cyan-300/90 whitespace-nowrap shrink-0"
      >
        <Database className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
        <span>Demo Data</span>
      </span>
    );
  }
  return (
    <div className="flex items-center justify-between gap-3 px-3.5 py-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-xs text-slate-600 dark:text-slate-300">
      <div className="flex items-center gap-2 min-w-0">
        <Database className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0" />
        <span className="truncate">
          <strong className="text-slate-900 dark:text-slate-100 font-medium">
            Simulated Demo Dataset:
          </strong>{' '}
          Prices, pools, and transactions are local mock data structured for API & Supabase integration.
        </span>
      </div>
    </div>
  );
}
