import { Calendar, CheckCircle2, Clock, FileCheck, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Task } from '../types';
import { formatCurrency, formatShortDate } from '../utils/format';
import { SlideDrawer } from './ModalDrawer';
import { StatusBadge } from './StatusBadge';

interface TaskDetailDrawerProps {
  task: Task | null;
  onClose: () => void;
}

export function TaskDetailDrawer({ task, onClose }: TaskDetailDrawerProps) {
  const { assignments, currentWorker, claimTask } = useApp();
  const navigate = useNavigate();

  if (!task) return null;

  const existingAssignment = assignments.find(
    (a) => a.taskId === task.id && a.workerId === currentWorker.id
  );
  const isReservedByOther =
    Boolean(task.reservedByWorkerId) &&
    task.reservedByWorkerId !== currentWorker.id;
  const remainingSlots = Math.max(0, task.maxCompletions - task.completionCount);
  const canClaim =
    task.status === 'active' &&
    remainingSlots > 0 &&
    !existingAssignment &&
    !isReservedByOther &&
    currentWorker.status === 'active';

  const handleClaim = () => {
    const result = claimTask(task.id);
    if (result.ok) {
      onClose();
      navigate('/worker/my-tasks');
    }
  };

  return (
    <SlideDrawer
      open={Boolean(task)}
      onClose={onClose}
      title={task.title}
      subtitle={`${task.id} · ${task.category} · ${task.difficulty}`}
    >
      <div className="space-y-6">
        {/* Top Metrics Strip */}
        <div className="grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-4">
          <div>
            <p className="text-xs text-slate-500">Reward</p>
            <p className="mt-1 font-mono text-lg font-bold text-emerald-700 tabular-nums">
              {formatCurrency(task.reward)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Est. Time</p>
            <p className="mt-1 flex items-center gap-1 font-mono text-sm font-semibold text-slate-900 tabular-nums">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              {task.estimatedMinutes} min
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Availability</p>
            <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums">
              {remainingSlots} / {task.maxCompletions} left
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Deadline</p>
            <p className="mt-1 flex items-center gap-1 font-mono text-sm font-semibold text-slate-900 tabular-nums">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              {formatShortDate(task.endDate)}
            </p>
          </div>
        </div>

        {/* Status / Reservation notice */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">Task Status:</span>
            <StatusBadge status={task.status} />
          </div>
          {existingAssignment && (
            <div className="flex items-center gap-1.5 text-xs font-medium text-blue-700">
              <CheckCircle2 className="h-4 w-4" />
              <span>Already claimed in your My Tasks queue</span>
            </div>
          )}
          {isReservedByOther && !existingAssignment && (
            <div className="flex items-center gap-1.5 text-xs font-medium text-amber-700">
              <Lock className="h-4 w-4" />
              <span>Reserved by another worker in demo state</span>
            </div>
          )}
        </div>

        {/* Description */}
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Task Overview</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {task.description}
          </p>
        </div>

        {/* Step-by-step instructions */}
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Completion Instructions
          </h3>
          <ol className="mt-3 space-y-2.5">
            {task.instructions.map((step, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-sm text-slate-700"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-100 font-mono text-xs font-semibold text-slate-700">
                  {index + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Required evidence */}
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-start gap-2.5">
            <FileCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
            <div>
              <p className="text-xs font-semibold text-slate-900">
                Required Evidence for QA Approval
              </p>
              <p className="mt-1 text-sm text-slate-600">{task.requiredEvidence}</p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            Close
          </button>

          {existingAssignment ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate(
                  existingAssignment.status === 'in_progress' ||
                    existingAssignment.status === 'changes_requested'
                    ? `/worker/submit/${existingAssignment.id}`
                    : '/worker/my-tasks'
                );
              }}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              {existingAssignment.status === 'in_progress' ||
              existingAssignment.status === 'changes_requested'
                ? 'Continue & Submit Work'
                : 'View in My Tasks'}
            </button>
          ) : (
            <button
              type="button"
              disabled={!canClaim}
              onClick={handleClaim}
              className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
            >
              {isReservedByOther
                ? 'Reserved by Another Worker'
                : currentWorker.status === 'suspended'
                  ? 'Account Suspended'
                  : remainingSlots === 0
                    ? 'No Slots Remaining'
                    : 'Claim Task'}
            </button>
          )}
        </div>
      </div>
    </SlideDrawer>
  );
}
