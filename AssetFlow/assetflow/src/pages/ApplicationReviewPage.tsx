import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  FileText,
  Flag,
  Mail,
  RefreshCw,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { DashboardLayout } from '../components/DashboardLayout';
import {
  ApplicationStatusBadge,
  DocumentStatusBadge,
} from '../components/StatusBadge';
import { useAppState } from '../context/AppStateContext';
import {
  ApplicationDocument,
  ApplicationStatus,
  DocumentStatus,
} from '../types';
import { formatCurrency, formatShortDate } from '../utils/formatters';
import { evaluateLendersForApplication } from '../utils/lenderEngine';

type ReviewTab = 'overview' | 'documents' | 'ai-summary' | 'email-draft' | 'notes' | 'activity';

export function ApplicationReviewPage() {
  const { id } = useParams<{ id: string }>();
  const {
    applications,
    lenders,
    eligibilityRules,
    updateApplicationStatus,
    updateApplicationNotes,
    regenerateApplicationNotes,
    updateDocumentStatus,
    simulateDocumentUpload,
    logOutlookDraftSent,
    addToast,
  } = useAppState();

  const application = applications.find((a) => a.id === id) || applications[0];
  const [activeTab, setActiveTab] = useState<ReviewTab>('ai-summary');
  const [notesDraft, setNotesDraft] = useState(application?.notes || '');
  const [copied, setCopied] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<ApplicationDocument | null>(null);
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');

  useEffect(() => {
    if (application) {
      setNotesDraft(application.notes);
      const missingOrFlagged = application.documents.filter(
        (d) => d.status === DocumentStatus.Missing || d.status === DocumentStatus.Flagged
      );
      setEmailSubject(
        missingOrFlagged.length > 0
          ? `Action Required: Supporting Documents for ${application.id} (${application.businessName})`
          : `Application Update: ${application.id} (${application.businessName})`
      );
      setEmailBody(
        missingOrFlagged.length > 0
          ? [
              `Hi ${application.applicantName},`,
              '',
              `Thank you for submitting your asset finance application (${application.id}) for ${formatCurrency(application.requestedAmount)} (${application.assetDescription}).`,
              '',
              'To progress your file to lender review, please reply with the following outstanding item(s):',
              ...missingOrFlagged.map((d) => `- ${d.name} (${d.simulatedCheckNote})`),
              '',
              'Once received, our team will complete verification and confirm next steps.',
              '',
              'Kind regards,',
              `${application.assignedStaff}`,
              'AssetFlow Operations Team',
            ].join('\n')
          : [
              `Hi ${application.applicantName},`,
              '',
              `We have received all mandatory documents for application ${application.id} (${application.businessName}).`,
              'Your file is currently moving through final operations & lender suitability review.',
              '',
              'Kind regards,',
              `${application.assignedStaff}`,
              'AssetFlow Operations Team',
            ].join('\n')
      );
    }
  }, [application?.id, application?.notes, application?.documents]);

  const lenderMatches = useMemo(() => {
    if (!application) return [];
    return evaluateLendersForApplication(application, lenders, eligibilityRules);
  }, [application, lenders, eligibilityRules]);

  if (!application) {
    return (
      <DashboardLayout title="Application Not Found">
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm text-slate-600">No application record found.</p>
          <Link
            to="/dashboard/applications"
            className="mt-4 inline-block text-sm font-semibold text-[#1D63ED] hover:underline"
          >
            ← Back to Applications
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const handleApprove = () => {
    updateApplicationStatus(
      application.id,
      ApplicationStatus.Approved,
      'Approved by John Doe after operations checklist review.'
    );
    addToast(
      `Application ${application.id} approved`,
      `${application.businessName} marked Approved in demo workspace.`,
      'success'
    );
  };

  const handleRequestDocuments = () => {
    const missing = application.documents
      .filter((d) => d.status === DocumentStatus.Missing || d.status === DocumentStatus.Flagged)
      .map((d) => d.name);

    updateApplicationStatus(
      application.id,
      ApplicationStatus.MissingDocuments,
      missing.length > 0
        ? `Simulated Outlook reminder prepared for: ${missing.join(', ')}.`
        : 'Requested updated supporting documentation from applicant.'
    );
    addToast(
      'Document request prepared',
      `Draft Outlook follow-up logged for ${application.applicantName}.`,
      'info'
    );
  };

  const handleFlagForReview = () => {
    updateApplicationStatus(
      application.id,
      ApplicationStatus.NeedsReview,
      'Flagged for senior credit operations review.'
    );
    addToast(
      `Flagged ${application.id} for review`,
      'Application status set to Needs Review.',
      'warning'
    );
  };

  const handleCopyNotes = async () => {
    try {
      await navigator.clipboard.writeText(notesDraft);
      setCopied(true);
      addToast('Notes copied', 'Application notes copied to clipboard.', 'success');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      addToast('Copy ready', 'Selected notes text locally.', 'info');
    }
  };

  const reviewTabs: Array<{ id: ReviewTab; label: string }> = [
    { id: 'overview', label: 'Overview' },
    { id: 'documents', label: `Documents (${application.documents.length})` },
    { id: 'ai-summary', label: 'AI Summary' },
    { id: 'email-draft', label: 'Outlook Draft' },
    { id: 'notes', label: 'Application Notes' },
    { id: 'activity', label: `Activity (${application.activity.length})` },
  ];

  return (
    <DashboardLayout
      title={`Application Review · ${application.id}`}
      subtitle={`${application.businessName} · ${application.assetType}`}
      actions={
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto">
          <Link
            to="/dashboard/applications"
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to List</span>
          </Link>
          <button
            type="button"
            onClick={handleFlagForReview}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100 cursor-pointer"
          >
            <Flag className="h-3.5 w-3.5" />
            <span>Flag Review</span>
          </button>
          <button
            type="button"
            onClick={() => {
              handleRequestDocuments();
              setActiveTab('email-draft');
            }}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Request Docs</span>
          </button>
          <button
            type="button"
            onClick={handleApprove}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Approve</span>
          </button>
        </div>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Summary Card */}
        <div className="lg:col-span-4 space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-xs font-semibold text-[#1D63ED]">
                  {application.id}
                </p>
                <h2 className="mt-0.5 text-base font-bold text-[#0B1E3D]">
                  {application.businessName}
                </h2>
                <p className="text-xs text-slate-500">{application.applicantName}</p>
              </div>
              <ApplicationStatusBadge status={application.status} />
            </div>

            <dl className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-xs">
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Requested Amount</dt>
                <dd className="font-mono font-bold text-slate-900 tabular-nums">
                  {formatCurrency(application.requestedAmount)}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Term / Deposit</dt>
                <dd className="font-medium text-slate-800 tabular-nums">
                  {application.termMonths} mos · {application.depositPercent}%
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Asset Category</dt>
                <dd className="font-medium text-slate-800">{application.assetType}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Industry</dt>
                <dd className="font-medium text-slate-800">{application.industry}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Assigned Staff</dt>
                <dd className="font-medium text-slate-800">{application.assignedStaff}</dd>
              </div>
            </dl>
          </div>

          {/* Quick Checklist Snapshot */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#0B1E3D]">Document Checklist</h3>
              <button
                type="button"
                onClick={() => setActiveTab('documents')}
                className="text-xs font-semibold text-[#1D63ED] hover:underline cursor-pointer"
              >
                Manage →
              </button>
            </div>
            <ul className="mt-3.5 space-y-2.5">
              {application.documents.map((doc) => (
                <li
                  key={doc.id}
                  className="flex items-center justify-between gap-2 text-xs"
                >
                  <span className="text-slate-700 truncate">{doc.name}</span>
                  <DocumentStatusBadge status={doc.status} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Detail Panel with 5 Tabs */}
        <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="flex items-center gap-5 overflow-x-auto border-b border-slate-200 px-5 pt-3">
            {reviewTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`border-b-2 pb-3 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-[#1D63ED] text-[#1D63ED]'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-5 sm:p-6">
            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Applicant & Business Details
                    </h3>
                    <dl className="mt-3 space-y-2 text-sm">
                      <div>
                        <dt className="text-xs text-slate-500">Legal Entity</dt>
                        <dd className="font-semibold text-slate-900">
                          {application.businessName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Registration</dt>
                        <dd className="font-mono text-xs text-slate-800">
                          {application.registrationNumber}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Primary Contact</dt>
                        <dd className="text-slate-800">
                          {application.applicantName} · {application.phone}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Email</dt>
                        <dd className="text-slate-800">{application.email}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">
                          Trading History & Reported Turnover
                        </dt>
                        <dd className="text-slate-800 tabular-nums">
                          {application.yearsTrading} years ·{' '}
                          {formatCurrency(application.annualRevenue)} / yr
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Asset & Finance Structure
                    </h3>
                    <dl className="mt-3 space-y-2 text-sm">
                      <div>
                        <dt className="text-xs text-slate-500">Asset Description</dt>
                        <dd className="font-semibold text-slate-900">
                          {application.assetDescription}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Model Year & Supplier</dt>
                        <dd className="text-slate-800">
                          {application.assetYear} · {application.supplierName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Requested Facility</dt>
                        <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                          {formatCurrency(application.requestedAmount)} over{' '}
                          {application.termMonths} months ({application.depositPercent}%
                          deposit)
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Application Date</dt>
                        <dd className="text-slate-800 tabular-nums">
                          {formatShortDate(application.applicationDate)}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Finance Purpose
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-800 leading-relaxed">
                    {application.financePurpose}
                  </p>
                </div>
              </div>
            )}

            {/* TAB 2: DOCUMENTS */}
            {activeTab === 'documents' && (
              <div className="space-y-4">
                <div className="rounded-lg border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs text-blue-900">
                  Simulated Document Verification: Checklist statuses and file previews are
                  demonstration interactions only (no live OCR or SharePoint API calls).
                </div>

                <div className="divide-y divide-slate-200 rounded-xl border border-slate-200">
                  {application.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-semibold text-slate-900">
                            {doc.name}
                          </p>
                          <DocumentStatusBadge status={doc.status} />
                          {doc.required && (
                            <span className="text-[11px] font-medium text-slate-500">
                              Required
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                          {doc.category}
                          {doc.fileName ? ` · ${doc.fileName}` : ' · No file attached'}
                        </p>
                        <p className="mt-1 text-xs text-slate-600">
                          {doc.simulatedCheckNote}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {doc.fileName ? (
                          <button
                            type="button"
                            onClick={() => setPreviewDoc(doc)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>Preview</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              simulateDocumentUpload(
                                application.id,
                                doc.name,
                                doc.category,
                                `${application.id.toLowerCase()}-${doc.category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.pdf`,
                                doc.id
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-[#1D63ED] bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-[#1D63ED] hover:bg-blue-100 cursor-pointer"
                          >
                            <Upload className="h-3.5 w-3.5" />
                            <span>Simulate Upload</span>
                          </button>
                        )}

                        {doc.status !== DocumentStatus.Verified && doc.fileName && (
                          <button
                            type="button"
                            onClick={() => {
                              updateDocumentStatus(
                                application.id,
                                doc.id,
                                DocumentStatus.Verified
                              );
                              addToast('Document marked Verified', doc.name, 'success');
                            }}
                            className="rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                          >
                            Verify
                          </button>
                        )}

                        {doc.status !== DocumentStatus.Flagged && doc.fileName && (
                          <button
                            type="button"
                            onClick={() => {
                              updateDocumentStatus(
                                application.id,
                                doc.id,
                                DocumentStatus.Flagged,
                                'Flagged for manual analyst verification.'
                              );
                              addToast('Document flagged', doc.name, 'warning');
                            }}
                            className="rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100 cursor-pointer"
                          >
                            Flag
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: AI SUMMARY */}
            {activeTab === 'ai-summary' && (
              <div className="space-y-5">
                <div className="rounded-xl border border-blue-200 bg-gradient-to-br from-[#F4F8FF] to-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0B1E3D]">
                      <Sparkles className="h-4 w-4 text-[#1D63ED]" aria-hidden="true" />
                      <span>Copilot Insights (Simulated Demo Output)</span>
                    </div>
                    <span className="text-[11px] font-medium text-slate-500">
                      Subject to human review
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                    {application.copilotSummary.overview}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-slate-200 p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Key Application Highlights
                    </h3>
                    <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-700">
                      {application.copilotSummary.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-slate-200 p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Missing Information & Next Steps
                    </h3>
                    {application.copilotSummary.missingItems.length > 0 ? (
                      <ul className="mt-3 space-y-2 text-xs sm:text-sm text-amber-800">
                        {application.copilotSummary.missingItems.map((m) => (
                          <li key={m} className="flex items-start gap-2">
                            <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                            <span>{m}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-3 text-xs text-emerald-700 font-medium">
                        No missing mandatory items flagged in summary.
                      </p>
                    )}

                    <ul className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                      {application.copilotSummary.nextSteps.map((step) => (
                        <li key={step}>• {step}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Suggested Illustrative Lenders */}
                <div className="rounded-xl border border-slate-200 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-[#0B1E3D]">
                        Illustrative Lender Fit
                      </h3>
                      <p className="text-xs text-slate-500">
                        Sample rule evaluation — not live lender approvals
                      </p>
                    </div>
                    <Link
                      to={`/dashboard/lenders?app=${application.id}`}
                      className="text-xs font-semibold text-[#1D63ED] hover:underline"
                    >
                      Open Lender Matching →
                    </Link>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {lenderMatches
                      .filter((m) => m.suitability !== 'Not Eligible')
                      .slice(0, 3)
                      .map((match) => (
                        <Link
                          key={match.lender.id}
                          to={`/dashboard/lenders?app=${application.id}`}
                          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0B1E3D] hover:border-[#1D63ED]"
                        >
                          <span>{match.lender.name}</span>
                          <span className="text-[11px] font-medium text-blue-700">
                            ({match.suitability})
                          </span>
                        </Link>
                      ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: OUTLOOK EMAIL DRAFT */}
            {activeTab === 'email-draft' && (
              <div className="space-y-4">
                <div className="rounded-lg border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs text-blue-900">
                  Copilot + Outlook Draft Simulation: Automatically lists missing or
                  flagged checklist items so staff can review before sending.
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Recipient
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={application.email}
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Subject
                      </label>
                      <input
                        type="text"
                        value={emailSubject}
                        onChange={(e) => setEmailSubject(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Email Body
                    </label>
                    <textarea
                      rows={10}
                      value={emailBody}
                      onChange={(e) => setEmailBody(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50/50 p-3.5 text-xs sm:text-sm text-slate-800 leading-relaxed focus:border-[#1D63ED] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(`Subject: ${emailSubject}\n\n${emailBody}`);
                        addToast('Email draft copied', 'Copied Outlook draft to clipboard.', 'info');
                      } catch {
                        addToast('Draft ready', 'Review email text above.', 'info');
                      }
                    }}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => logOutlookDraftSent(application.id, emailSubject, application.email)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#1D63ED] px-4 py-2 text-xs font-semibold text-white hover:bg-[#154ec4] cursor-pointer"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Simulate Send via Outlook</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 5: APPLICATION NOTES */}
            {activeTab === 'notes' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-[#0B1E3D]">
                      Editable Application Notes
                    </h3>
                    <p className="text-xs text-slate-500">
                      Structured credit notes generated from sample data. Edit and copy
                      into your credit file.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const topFits = lenderMatches
                          .filter((m) => m.suitability !== 'Not Eligible')
                          .slice(0, 2)
                          .map((m) => `${m.lender.name} (${m.suitability})`);
                        const line =
                          topFits.length > 0
                            ? `\n\nIndicative Lender Fit (Demo): ${topFits.join(', ')}`
                            : '\n\nIndicative Lender Fit (Demo): No strong fit under current policy rules.';
                        setNotesDraft((prev) => `${prev.trimEnd()}${line}`);
                        addToast('Lender fit inserted', 'Added lender summary to notes draft.', 'info');
                      }}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <span>+ Insert Lender Fit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next = regenerateApplicationNotes(application.id);
                        setNotesDraft(next);
                      }}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      <span>Regenerate</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyNotes}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copied ? 'Copied' : 'Copy Notes'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateApplicationNotes(application.id, notesDraft)}
                      className="min-h-[38px] rounded-lg bg-[#1D63ED] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#154ec4] cursor-pointer"
                    >
                      Save Notes
                    </button>
                  </div>
                </div>

                <textarea
                  rows={11}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  aria-label="Application notes editor"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-4 font-mono text-xs sm:text-sm text-slate-800 leading-relaxed focus:border-[#1D63ED] focus:bg-white focus:outline-none"
                />
              </div>
            )}

            {/* TAB 5: ACTIVITY */}
            {activeTab === 'activity' && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-[#0B1E3D]">
                  Application Timeline & Staff Actions
                </h3>
                <ol className="space-y-4 border-l border-slate-200 ml-2 pl-5">
                  {application.activity.map((event) => (
                    <li key={event.id} className="relative">
                      <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#1D63ED] ring-4 ring-white" />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-900">
                          {event.title}
                        </p>
                        <span className="font-mono text-xs text-slate-500 tabular-nums">
                          {event.timestamp}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Actor: {event.actor}
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {event.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Document Preview Placeholder Modal */}
      {previewDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5 text-[#1D63ED]" />
                <div>
                  <h2 className="text-base font-bold text-[#0B1E3D]">{previewDoc.name}</h2>
                  <p className="text-xs text-slate-500 font-mono">
                    {previewDoc.fileName}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Simulated Document Preview Placeholder
              </p>
              <p className="text-sm text-slate-700">
                In production, this viewer loads the PDF securely from Microsoft
                SharePoint via Microsoft Graph.
              </p>
              <p className="text-xs text-slate-500">
                Category: {previewDoc.category} · Uploaded: {previewDoc.uploadedAt || 'Demo file'}
              </p>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="rounded-lg bg-[#0B1E3D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132d56]"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
