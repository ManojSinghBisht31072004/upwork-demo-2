import {
  AlertCircle,
  Ban,
  CheckCircle2,
  Clock,
  PauseCircle,
  PlayCircle,
  RefreshCw,
} from 'lucide-react';

type StatusVariant =
  | 'active'
  | 'paused'
  | 'closed'
  | 'in_progress'
  | 'pending_review'
  | 'pending'
  | 'approved'
  | 'completed'
  | 'rejected'
  | 'changes_requested'
  | 'suspended';

const STATUS_MAP: Record<
  StatusVariant,
  { label: string; classes: string; icon: typeof CheckCircle2 }
> = {
  active: {
    label: 'Active',
    classes: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    icon: PlayCircle,
  },
  paused: {
    label: 'Paused',
    classes: 'text-amber-700 bg-amber-50 border-amber-200',
    icon: PauseCircle,
  },
  closed: {
    label: 'Closed',
    classes: 'text-slate-600 bg-slate-100 border-slate-200',
    icon: Ban,
  },
  in_progress: {
    label: 'In Progress',
    classes: 'text-blue-700 bg-blue-50 border-blue-200',
    icon: Clock,
  },
  pending_review: {
    label: 'Pending Review',
    classes: 'text-amber-700 bg-amber-50 border-amber-200',
    icon: Clock,
  },
  pending: {
    label: 'Pending',
    classes: 'text-amber-700 bg-amber-50 border-amber-200',
    icon: Clock,
  },
  approved: {
    label: 'Approved',
    classes: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    icon: CheckCircle2,
  },
  completed: {
    label: 'Completed',
    classes: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    icon: CheckCircle2,
  },
  rejected: {
    label: 'Rejected',
    classes: 'text-red-700 bg-red-50 border-red-200',
    icon: AlertCircle,
  },
  changes_requested: {
    label: 'Changes Requested',
    classes: 'text-amber-700 bg-amber-50 border-amber-200',
    icon: RefreshCw,
  },
  suspended: {
    label: 'Suspended',
    classes: 'text-red-700 bg-red-50 border-red-200',
    icon: Ban,
  },
};

export function StatusBadge({ status }: { status: StatusVariant }) {
  const config = STATUS_MAP[status];
  const Icon = config.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap shrink-0 ${config.classes}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{config.label}</span>
    </span>
  );
}
