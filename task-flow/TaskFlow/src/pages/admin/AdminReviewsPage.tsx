import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import { SlideDrawer } from '../../components/ModalDrawer';
import { PortalLayout } from '../../components/PortalLayout';
import { StatusBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { Submission, SubmissionStatus } from '../../types';
import { formatCurrency, formatDateTime } from '../../utils/format';

type FilterTab = 'pending_review' | 'all' | 'approved' | 'rejected' | 'changes_requested';

export function AdminReviewsPage() {
  const { submissions, tasks, workers, reviewSubmission } = useApp();
  const [filterTab, setFilterTab] = useState<FilterTab>('pending_review');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [actionMode, setActionMode] = useState<'none' | 'reject' | 'changes'>('none');
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackError, setFeedbackError] = useState('');

  const selectedSubmission: Submission | null = useMemo(
    () => submissions.find((s) => s.id === selectedId) || null,
    [submissions, selectedId]
  );

  const selectedTask = useMemo(
    () =>
      selectedSubmission
        ? tasks.find((t) => t.id === selectedSubmission.taskId) || null
        : null,
    [tasks, selectedSubmission]
  );

  const selectedWorker = useMemo(
    () =>
      selectedSubmission
        ? workers.find((w) => w.id === selectedSubmission.workerId) || null
        : null,
    [workers, selectedSubmission]
  );

  const counts = useMemo(() => {
    const count = (status: SubmissionStatus) =>
      submissions.filter((s) => s.status === status).length;
    return {
      pending_review: count('pending_review'),
      all: submissions.length,
      approved: count('approved'),
      rejected: count('rejected'),
      changes_requested: count('changes_requested'),
    };
  }, [submissions]);

  const filteredSubmissions = useMemo(() => {
    if (filterTab === 'all') return submissions;
    return submissions.filter((s) => s.status === filterTab);
  }, [submissions, filterTab]);

  const openPanel = (sub: Submission) => {
    setSelectedId(sub.id);
    setActionMode('none');
    setFeedbackText('');
    setFeedbackError('');
  };

  const handleApprove = () => {
    if (!selectedSubmission) return;
    reviewSubmission(
      selectedSubmission.id,
      'approved',
      'Evidence verified and meets all task instructions.'
    );
    setSelectedId(null);
  };

  const handleSubmitFeedbackAction = () => {
    if (!selectedSubmission) return;
    if (feedbackText.trim().length < 8) {
      setFeedbackError('Please provide clear feedback (at least 8 characters) for the worker.');
      return;
    }
    const decision = actionMode === 'reject' ? 'rejected' : 'changes_requested';
    reviewSubmission(selectedSubmission.id, decision, feedbackText.trim());
    setActionMode('none');
    setFeedbackText('');
    setSelectedId(null);
  };

  const tabs: { key: FilterTab; label: string }[] = [
    { key: 'pending_review', label: 'Pending Review' },
    { key: 'all', label: 'All Submissions' },
    { key: 'approved', label: 'Approved' },
    { key: 'rejected', label: 'Rejected' },
    { key: 'changes_requested', label: 'Changes Requested' },
  ];

  return (
    <PortalLayout role="admin" pageTitle="Submission Review">
      <div className="space-y-6">
        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto border-b border-slate-200">
          {tabs.map((tab) => {
            const active = filterTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilterTab(tab.key)}
                className={`border-b-2 px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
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

        {/* Submission Review Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Submission ID</th>
                  <th className="px-5 py-3.5">Worker</th>
                  <th className="px-5 py-3.5">Task</th>
                  <th className="px-5 py-3.5">Submitted</th>
                  <th className="px-5 py-3.5">Evidence</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Review</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredSubmissions.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-12 text-center text-sm text-slate-500"
                    >
                      No submissions in this queue.
                    </td>
                  </tr>
                ) : (
                  filteredSubmissions.map((sub) => (
                    <tr key={sub.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                        {sub.id}
                      </td>
                      <td className="px-5 py-3.5 font-medium text-slate-800 whitespace-nowrap">
                        {sub.workerName}
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-slate-900 line-clamp-1">
                          {sub.taskTitle}
                        </p>
                        <p className="font-mono text-[11px] text-slate-400">
                          {sub.taskId} · {formatCurrency(sub.reward)}
                        </p>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-slate-500 whitespace-nowrap">
                        {formatDateTime(sub.submittedAt)}
                      </td>
                      <td className="px-5 py-3.5 text-xs">
                        <a
                          href={sub.evidenceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-blue-600 hover:underline"
                        >
                          <span>Link</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        {sub.fileName && (
                          <span className="ml-2 text-slate-400">· Attachment</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={sub.status} />
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => openPanel(sub)}
                          className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                            sub.status === 'pending_review'
                              ? 'bg-blue-600 text-white hover:bg-blue-700'
                              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {sub.status === 'pending_review' ? 'Review' : 'Inspect'}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Submission Review Drawer */}
      <SlideDrawer
        open={Boolean(selectedSubmission)}
        onClose={() => setSelectedId(null)}
        title={
          selectedSubmission
            ? `Review ${selectedSubmission.id}`
            : 'Submission Review'
        }
        subtitle={
          selectedSubmission
            ? `${selectedSubmission.taskTitle} (${selectedSubmission.taskId})`
            : ''
        }
      >
        {selectedSubmission && (
          <div className="space-y-6">
            {/* Status + Reward Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <StatusBadge status={selectedSubmission.status} />
              <span className="font-mono text-lg font-bold text-emerald-700 tabular-nums">
                Reward: {formatCurrency(selectedSubmission.reward)}
              </span>
            </div>

            {/* Worker Details */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-500">Contributor</p>
              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {selectedSubmission.workerName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {selectedWorker?.email} · {selectedWorker?.country}
                  </p>
                </div>
                <div className="text-right font-mono text-xs text-slate-600 tabular-nums">
                  {selectedWorker?.completedTasks ?? 0} completed tasks
                </div>
              </div>
            </div>

            {/* Task Instructions */}
            {selectedTask && (
              <div>
                <h3 className="text-xs font-semibold tracking-wider text-slate-500">
                  Task Instructions Reference
                </h3>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-xs leading-relaxed text-slate-600">
                  {selectedTask.instructions.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>
            )}

            {/* Submitted Completion Notes */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Worker Completion Notes
              </h3>
              <p className="mt-2 rounded-lg border border-slate-200 bg-white p-3.5 text-sm leading-relaxed text-slate-700">
                {selectedSubmission.completionNotes}
              </p>
            </div>

            {/* Evidence URL + Attachment Preview */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">
                Submitted Evidence
              </h3>
              <a
                href={selectedSubmission.evidenceUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-medium text-blue-700 hover:bg-blue-50/40"
              >
                <span className="truncate">{selectedSubmission.evidenceUrl}</span>
                <ExternalLink className="ml-2 h-3.5 w-3.5 shrink-0" />
              </a>

              {selectedSubmission.fileName && (
                <div className="rounded-lg border border-slate-200 bg-white p-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <FileText className="h-4 w-4 text-blue-600" />
                    <span>{selectedSubmission.fileName}</span>
                  </div>
                  {selectedSubmission.filePreviewUrl && (
                    <div className="mt-2.5 overflow-hidden rounded-md border border-slate-200 bg-slate-50">
                      <img
                        src={selectedSubmission.filePreviewUrl}
                        alt="Submitted evidence preview"
                        className="max-h-60 w-full object-contain"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Existing Admin Feedback */}
            {selectedSubmission.adminFeedback && (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs">
                <p className="font-semibold text-slate-900">Latest Review Feedback</p>
                <p className="mt-1 text-slate-700">
                  {selectedSubmission.adminFeedback}
                </p>
              </div>
            )}

            {/* Submission History */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Submission History
              </h3>
              <div className="mt-2 space-y-2 border-t border-slate-100 pt-3">
                {selectedSubmission.history.map((item) => (
                  <div key={item.id} className="text-xs text-slate-600">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-800">
                        {item.action} · {item.actor}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {formatDateTime(item.timestamp)}
                      </span>
                    </div>
                    {item.note && (
                      <p className="mt-0.5 text-slate-500">{item.note}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Review Action Bar */}
            {selectedSubmission.status !== 'approved' && (
              <div className="space-y-4 border-t border-slate-200 pt-4">
                {actionMode === 'none' ? (
                  <div className="flex flex-wrap items-center justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setActionMode('reject');
                        setFeedbackText('');
                        setFeedbackError('');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                    >
                      <XCircle className="h-4 w-4" />
                      <span>Reject</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActionMode('changes');
                        setFeedbackText('');
                        setFeedbackError('');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100"
                    >
                      <RefreshCw className="h-4 w-4" />
                      <span>Request Changes</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleApprove}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Approve & Credit Worker</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-semibold text-slate-900">
                      {actionMode === 'reject'
                        ? 'Enter Rejection Reason (visible to worker)'
                        : 'Enter Requested Revision Feedback (visible to worker)'}
                    </p>
                    {feedbackError && (
                      <p className="text-xs text-red-600">{feedbackError}</p>
                    )}
                    <textarea
                      rows={3}
                      value={feedbackText}
                      onChange={(e) => setFeedbackText(e.target.value)}
                      placeholder={
                        actionMode === 'reject'
                          ? 'Explain why the submission failed quality checks...'
                          : 'Specify what needs to be updated before resubmission...'
                      }
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setActionMode('none')}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleSubmitFeedbackAction}
                        className={`rounded-lg px-4 py-1.5 text-xs font-semibold text-white ${
                          actionMode === 'reject'
                            ? 'bg-red-600 hover:bg-red-700'
                            : 'bg-amber-600 hover:bg-amber-700'
                        }`}
                      >
                        {actionMode === 'reject'
                          ? 'Confirm Rejection'
                          : 'Send Revision Request'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </SlideDrawer>
    </PortalLayout>
  );
}
