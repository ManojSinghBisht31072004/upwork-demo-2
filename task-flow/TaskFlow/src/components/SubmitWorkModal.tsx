import React, { useState } from 'react';
import { FileText, Upload, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Task, TaskAssignment } from '../types';
import { formatCurrency } from '../utils/format';

interface SubmitWorkFormProps {
  assignment: TaskAssignment;
  task: Task;
  initialNotes?: string;
  initialUrl?: string;
  adminFeedback?: string;
  onSuccess: () => void;
  onCancel: () => void;
}

export function SubmitWorkForm({
  assignment,
  task,
  initialNotes = '',
  initialUrl = '',
  adminFeedback,
  onSuccess,
  onCancel,
}: SubmitWorkFormProps) {
  const { submitWork } = useApp();
  const [completionNotes, setCompletionNotes] = useState(initialNotes);
  const [evidenceUrl, setEvidenceUrl] = useState(initialUrl);
  const [fileName, setFileName] = useState<string>('');
  const [filePreviewUrl, setFilePreviewUrl] = useState<string>('');
  const [fileType, setFileType] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setFileType(file.type || 'application/octet-stream');
    if (file.type.startsWith('image/')) {
      const objectUrl = URL.createObjectURL(file);
      setFilePreviewUrl(objectUrl);
    } else {
      setFilePreviewUrl('');
    }
  };

  const handleUseSampleAttachment = () => {
    setFileName('verification-capture.svg');
    setFileType('image/svg+xml');
    setFilePreviewUrl('/images/evidence-sample-1.svg');
  };

  const handleClearFile = () => {
    setFileName('');
    setFilePreviewUrl('');
    setFileType('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (completionNotes.trim().length < 15) {
      setError('Please enter completion notes (at least 15 characters describing your work).');
      return;
    }

    if (!evidenceUrl.trim()) {
      setError('Please provide an evidence URL or deliverable link.');
      return;
    }

    try {
      const parsed = new URL(evidenceUrl.trim());
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        setError('Evidence URL must start with http:// or https://');
        return;
      }
    } catch {
      setError('Please enter a valid URL (e.g. https://docs.example.com/report).');
      return;
    }

    const res = submitWork(assignment.id, {
      completionNotes: completionNotes.trim(),
      evidenceUrl: evidenceUrl.trim(),
      fileName: fileName || undefined,
      filePreviewUrl: filePreviewUrl || undefined,
      fileType: fileType || undefined,
    });

    if (!res.ok) {
      setError(res.message);
      return;
    }

    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {adminFeedback && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
          <p className="text-xs font-semibold text-amber-900">
            Reviewer Requested Changes
          </p>
          <p className="mt-1 text-sm text-amber-800">{adminFeedback}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3">
        <div>
          <p className="text-xs text-slate-500">Task ID</p>
          <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900">
            {task.id}
          </p>
        </div>
        <div className="sm:col-span-2">
          <p className="text-xs text-slate-500">Task Title</p>
          <p className="mt-0.5 text-sm font-semibold text-slate-900">{task.title}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Reward Upon Approval</p>
          <p className="mt-0.5 font-mono text-sm font-semibold text-emerald-700 tabular-nums">
            {formatCurrency(task.reward)}
          </p>
        </div>
        <div className="sm:col-span-2">
          <p className="text-xs text-slate-500">Required Evidence</p>
          <p className="mt-0.5 text-xs text-slate-700">{task.requiredEvidence}</p>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div>
        <label
          htmlFor="completion-notes"
          className="block text-sm font-medium text-slate-800"
        >
          Completion Notes <span className="text-red-600">*</span>
        </label>
        <p className="mt-0.5 text-xs text-slate-500">
          Summarize the steps completed, key findings, or edge cases observed.
        </p>
        <textarea
          id="completion-notes"
          rows={4}
          value={completionNotes}
          onChange={(e) => setCompletionNotes(e.target.value)}
          placeholder="Example: Tested mobile checkout across 375px and 414px viewports. Documented 3 validation issues and attached annotated capture."
          className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
          required
        />
      </div>

      <div>
        <label
          htmlFor="evidence-url"
          className="block text-sm font-medium text-slate-800"
        >
          Evidence URL <span className="text-red-600">*</span>
        </label>
        <p className="mt-0.5 text-xs text-slate-500">
          Link to your shared Google Doc, spreadsheet, staging report, or test log.
        </p>
        <input
          id="evidence-url"
          type="url"
          value={evidenceUrl}
          onChange={(e) => setEvidenceUrl(e.target.value)}
          placeholder="https://docs.example.com/your-deliverable"
          className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
          required
        />
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-slate-800">
            Screenshot or Document Attachment (Optional Preview)
          </label>
          {!fileName && (
            <button
              type="button"
              onClick={handleUseSampleAttachment}
              className="text-xs font-medium text-blue-600 hover:text-blue-700"
            >
              Attach sample screenshot
            </button>
          )}
        </div>

        {!fileName ? (
          <label className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 px-6 py-6 text-center transition-colors hover:border-blue-400 hover:bg-blue-50/30">
            <Upload className="h-6 w-6 text-slate-400" />
            <span className="mt-2 text-sm font-medium text-slate-700">
              Select a screenshot or document
            </span>
            <span className="mt-0.5 text-xs text-slate-500">
              PNG, JPG, SVG, or PDF (frontend preview only)
            </span>
            <input
              type="file"
              accept="image/*,.pdf,.doc,.docx,.csv"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        ) : (
          <div className="mt-2 rounded-lg border border-slate-200 bg-white p-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="h-4 w-4 shrink-0 text-blue-600" />
                <span className="truncate text-sm font-medium text-slate-800">
                  {fileName}
                </span>
                <span className="text-xs text-slate-400">{fileType}</span>
              </div>
              <button
                type="button"
                onClick={handleClearFile}
                aria-label="Remove attached file"
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {filePreviewUrl && (
              <div className="mt-3 overflow-hidden rounded-md border border-slate-200 bg-slate-50">
                <img
                  src={filePreviewUrl}
                  alt="Attachment preview"
                  className="max-h-52 w-full object-contain"
                />
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Submit for Review
        </button>
      </div>
    </form>
  );
}
