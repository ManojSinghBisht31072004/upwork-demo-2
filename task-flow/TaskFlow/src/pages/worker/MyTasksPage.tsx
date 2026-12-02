import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertTriangle, ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { PortalLayout } from '../../components/PortalLayout';
import { StatusBadge } from '../../components/StatusBadge';
import { TaskDetailDrawer } from '../../components/TaskDetailDrawer';
import { useApp } from '../../context/AppContext';
import { AssignmentStatus, Task } from '../../types';
import { formatCurrency, formatDateTime } from '../../utils/format';

type TabKey = 'all' | 'in_progress' | 'submitted' | 'approved' | 'rejected';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'all', label: 'All Tasks' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'submitted', label: 'Submitted' },
  { key: 'approved', label: 'Approved' },
  { key: 'rejected', label: 'Rejected' },
];

export function MyTasksPage() {
  const { assignments, tasks, submissions, currentWorker } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey>('all');
  const [drawerTask, setDrawerTask] = useState<Task | null>(null);

  const workerRows = useMemo(() => {
    return assignments
      .filter((a) => a.workerId === currentWorker.id)
      .map((assignment) => {
        const task = tasks.find((t) => t.id === assignment.taskId);
        const submission = submissions.find((s) => s.assignmentId === assignment.id);
        return { assignment, task, submission };
      })
      .filter((item): item is { assignment: typeof item.assignment; task: Task; submission: typeof item.submission } =>
        Boolean(item.task)
      );
  }, [assignments, tasks, submissions, currentWorker.id]);

  const counts = useMemo(() => {
    const countStatus = (statuses: AssignmentStatus[]) =>
      workerRows.filter((r) => statuses.includes(r.assignment.status)).length;
    return {
      all: workerRows.length,
      in_progress: countStatus(['in_progress', 'changes_requested']),
      submitted: countStatus(['pending_review']),
      approved: countStatus(['approved']),
      rejected: countStatus(['rejected']),
    };
  }, [workerRows]);

  const filteredRows = useMemo(() => {
    if (activeTab === 'all') return workerRows;
    if (activeTab === 'in_progress') {
      return workerRows.filter(
        (r) =>
          r.assignment.status === 'in_progress' ||
          r.assignment.status === 'changes_requested'
      );
    }
    if (activeTab === 'submitted') {
      return workerRows.filter((r) => r.assignment.status === 'pending_review');
    }
    if (activeTab === 'approved') {
      return workerRows.filter((r) => r.assignment.status === 'approved');
    }
    return workerRows.filter((r) => r.assignment.status === 'rejected');
  }, [workerRows, activeTab]);

  return (
    <PortalLayout role="worker" pageTitle="My Tasks">
      <div className="space-y-6">
        {/* Horizontal Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200">
          <div className="flex items-center gap-1 overflow-x-auto">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`border-b-2 px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-blue-600 text-blue-700'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="ml-2 font-mono text-xs text-slate-400 tabular-nums">
                    {counts[tab.key]}
                  </span>
                </button>
              );
            })}
          </div>

          <Link
            to="/worker/browse"
            className="mb-2 inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 whitespace-nowrap"
          >
            <span>Find More Tasks</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Task List */}
        {filteredRows.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
            <h3 className="text-base font-semibold text-slate-900">
              No tasks in this view
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Claim an available task from the Marketplace to begin earning.
            </p>
            <Link
              to="/worker/browse"
              className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Browse Marketplace
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRows.map(({ assignment, task, submission }) => {
              const canSubmit =
                assignment.status === 'in_progress' ||
                assignment.status === 'changes_requested';

              return (
                <div
                  key={assignment.id}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setDrawerTask(task)}
                          className="text-left text-base font-semibold text-slate-900 hover:text-blue-600"
                        >
                          {task.title}
                        </button>
                        <StatusBadge status={assignment.status} />
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono">{task.id}</span>
                        <span aria-hidden="true">·</span>
                        <span>{task.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>Claimed {formatDateTime(assignment.claimedAt)}</span>
                        {submission && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Submitted {formatDateTime(submission.submittedAt)}</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-base font-bold text-emerald-700 tabular-nums">
                        {formatCurrency(task.reward)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setDrawerTask(task)}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                      >
                        Instructions
                      </button>
                      {canSubmit && (
                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/worker/submit/${assignment.id}`)
                          }
                          className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 whitespace-nowrap"
                        >
                          {assignment.status === 'changes_requested'
                            ? 'Resubmit Work'
                            : 'Submit Work'}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Submission Summary & Reviewer Feedback */}
                  {submission && (
                    <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                          <FileText className="h-3.5 w-3.5 text-slate-400" />
                          Submission ID: <span className="font-mono">{submission.id}</span>
                        </span>
                        <a
                          href={submission.evidenceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 hover:underline truncate max-w-xs"
                        >
                          {submission.evidenceUrl}
                        </a>
                      </div>

                      {submission.adminFeedback && (
                        <div
                          className={`flex items-start gap-2.5 rounded-lg border p-3 text-xs ${
                            submission.status === 'rejected'
                              ? 'border-red-200 bg-red-50 text-red-800'
                              : submission.status === 'changes_requested'
                                ? 'border-amber-200 bg-amber-50 text-amber-900'
                                : 'border-emerald-200 bg-emerald-50 text-emerald-800'
                          }`}
                        >
                          {submission.status === 'approved' ? (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                          ) : (
                            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                          )}
                          <div>
                            <p className="font-semibold">
                              {submission.status === 'rejected'
                                ? 'Rejection Reason'
                                : submission.status === 'changes_requested'
                                  ? 'Requested Changes'
                                  : 'Reviewer Note'}
                            </p>
                            <p className="mt-0.5">{submission.adminFeedback}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <TaskDetailDrawer
        task={drawerTask}
        onClose={() => setDrawerTask(null)}
      />
    </PortalLayout>
  );
}
