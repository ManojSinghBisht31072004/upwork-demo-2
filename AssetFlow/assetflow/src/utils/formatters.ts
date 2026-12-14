import { ApplicationStatus, DocumentStatus } from '../types';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatShortDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getTodayDisplayDate(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getApplicationStatusMeta(status: ApplicationStatus): {
  label: string;
  classes: string;
} {
  switch (status) {
    case ApplicationStatus.Approved:
      return {
        label: 'Approved',
        classes: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
      };
    case ApplicationStatus.UnderReview:
      return {
        label: 'Under Review',
        classes: 'bg-blue-50 text-blue-700 border border-blue-200',
      };
    case ApplicationStatus.NeedsReview:
      return {
        label: 'Needs Review',
        classes: 'bg-amber-50 text-amber-800 border border-amber-200',
      };
    case ApplicationStatus.MissingDocuments:
      return {
        label: 'Missing Documents',
        classes: 'bg-orange-50 text-orange-800 border border-orange-200',
      };
    case ApplicationStatus.New:
      return {
        label: 'New',
        classes: 'bg-sky-50 text-sky-700 border border-sky-200',
      };
    case ApplicationStatus.Declined:
      return {
        label: 'Declined',
        classes: 'bg-rose-50 text-rose-700 border border-rose-200',
      };
  }
}

export function getDocumentStatusMeta(status: DocumentStatus): {
  label: string;
  classes: string;
} {
  switch (status) {
    case DocumentStatus.Verified:
      return {
        label: 'Verified',
        classes: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
      };
    case DocumentStatus.Received:
      return {
        label: 'Received',
        classes: 'bg-blue-50 text-blue-700 border border-blue-200',
      };
    case DocumentStatus.Flagged:
      return {
        label: 'Flagged',
        classes: 'bg-amber-50 text-amber-800 border border-amber-200',
      };
    case DocumentStatus.Missing:
      return {
        label: 'Missing',
        classes: 'bg-rose-50 text-rose-700 border border-rose-200',
      };
  }
}
