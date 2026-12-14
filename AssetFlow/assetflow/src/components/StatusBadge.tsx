import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileWarning,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { ApplicationStatus, DocumentStatus } from '../types';
import { getApplicationStatusMeta, getDocumentStatusMeta } from '../utils/formatters';

export function ApplicationStatusBadge({ status }: { status: ApplicationStatus }) {
  const meta = getApplicationStatusMeta(status);

  const Icon =
    status === ApplicationStatus.Approved
      ? CheckCircle2
      : status === ApplicationStatus.Declined
      ? XCircle
      : status === ApplicationStatus.MissingDocuments
      ? FileWarning
      : status === ApplicationStatus.NeedsReview
      ? AlertCircle
      : status === ApplicationStatus.New
      ? Sparkles
      : Clock;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 ${meta.classes}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{meta.label}</span>
    </span>
  );
}

export function DocumentStatusBadge({ status }: { status: DocumentStatus }) {
  const meta = getDocumentStatusMeta(status);

  const Icon =
    status === DocumentStatus.Verified
      ? CheckCircle2
      : status === DocumentStatus.Missing
      ? XCircle
      : status === DocumentStatus.Flagged
      ? AlertCircle
      : Clock;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 ${meta.classes}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{meta.label}</span>
    </span>
  );
}
