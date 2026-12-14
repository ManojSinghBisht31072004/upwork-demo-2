import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileWarning,
  Inbox,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../components/DashboardLayout';
import {
  ApplicationVolumeChart,
  PipelineStatusChart,
} from '../components/PipelineCharts';
import { ApplicationStatusBadge } from '../components/StatusBadge';
import { useAppState } from '../context/AppStateContext';
import { ApplicationStatus, DocumentStatus } from '../types';
import { formatCurrency, formatShortDate } from '../utils/formatters';

export function DashboardOverviewPage() {
  const navigate = useNavigate();
  const { applications, automationHistory } = useAppState();
  const [secondaryTab, setSecondaryTab] = useState<'recent' | 'tasks' | 'activity'>('recent');

  const newCount = applications.filter((a) => a.status === ApplicationStatus.New).length;
  const missingDocsCount = applications.filter(
    (a) =>
      a.status === ApplicationStatus.MissingDocuments ||
      a.documents.some((d) => d.required && d.status === DocumentStatus.Missing)
  ).length;
  const awaitingReviewCount = applications.filter(
    (a) =>
      a.status === ApplicationStatus.NeedsReview ||
      a.status === ApplicationStatus.UnderReview
  ).length;
  const processedCount = applications.filter(
    (a) =>
      a.status === ApplicationStatus.Approved ||
      a.status === ApplicationStatus.Declined
  ).length;

  const kpiCards = [
    {
      label: 'New Applications',
      value: newCount,
      hint: 'Inbound intake queue',
      icon: Inbox,
      accent: 'text-blue-600 bg-blue-50',
      filterStatus: ApplicationStatus.New,
    },
    {
      label: 'Missing Documents',
      value: missingDocsCount,
      hint: 'Requires follow-up',
      icon: FileWarning,
      accent: 'text-amber-600 bg-amber-50',
      filterStatus: ApplicationStatus.MissingDocuments,
    },
    {
      label: 'Awaiting Review',
      value: awaitingReviewCount,
      hint: 'Analyst sign-off needed',
      icon: Clock,
      accent: 'text-sky-600 bg-sky-50',
      filterStatus: ApplicationStatus.NeedsReview,
    },
    {
      label: 'Processed Applications',
      value: processedCount,
      hint: 'Approved or finalized',
      icon: CheckCircle2,
      accent: 'text-emerald-600 bg-emerald-50',
      filterStatus: ApplicationStatus.Approved,
    },
  ];

  const pendingTasks = applications
    .filter(
      (a) =>
        a.status !== ApplicationStatus.Approved &&
        a.status !== ApplicationStatus.Declined
    )
    .map((app) => {
      const missingCount = app.documents.filter(
        (d) => d.required && d.status === DocumentStatus.Missing
      ).length;
      const flaggedCount = app.documents.filter(
        (d) => d.status === DocumentStatus.Flagged
      ).length;
      return {
        app,
        taskLabel:
          missingCount > 0
            ? `Follow up ${missingCount} missing required document(s)`
            : flaggedCount > 0
            ? `Resolve ${flaggedCount} flagged document check`
            : 'Complete final operations credit review',
      };
    });

  return (
    <DashboardLayout
      title="Operations Dashboard"
      subtitle="Asset finance triage overview · Simulated demonstration data"
      actions={
        <Link
          to="/dashboard/applications"
          className="inline-flex items-center gap-2 rounded-lg bg-[#1D63ED] px-4 py-2 text-sm font-semibold text-white hover:bg-[#154ec4] transition-colors whitespace-nowrap"
        >
          <span>View All Applications</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      }
    >
      {/* 4 Primary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map((card) => (
          <button
            key={card.label}
            type="button"
            onClick={() =>
              navigate(`/dashboard/applications?status=${encodeURIComponent(card.filterStatus)}`)
            }
            className="text-left rounded-xl border border-slate-200 bg-white p-5 hover:border-[#1D63ED] transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.accent}`}
              >
                <card.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="text-xs font-medium text-slate-400">Filter →</span>
            </div>
            <p className="mt-4 text-3xl font-extrabold text-[#0B1E3D] tabular-nums">
              {card.value}
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{card.label}</p>
            <p className="mt-0.5 text-xs text-slate-500">{card.hint}</p>
          </button>
        ))}
      </div>

      {/* 2 Core Charts */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PipelineStatusChart applications={applications} />
        <ApplicationVolumeChart />
      </div>

      {/* Tabbed Secondary Workspace (Recent Applications / Pending Tasks / Activity Timeline) */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 pt-3">
          <div className="flex items-center gap-6" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={secondaryTab === 'recent'}
              onClick={() => setSecondaryTab('recent')}
              className={`border-b-2 pb-3 text-sm font-semibold whitespace-nowrap cursor-pointer ${
                secondaryTab === 'recent'
                  ? 'border-[#1D63ED] text-[#1D63ED]'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Recent Applications
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={secondaryTab === 'tasks'}
              onClick={() => setSecondaryTab('tasks')}
              className={`border-b-2 pb-3 text-sm font-semibold whitespace-nowrap cursor-pointer ${
                secondaryTab === 'tasks'
                  ? 'border-[#1D63ED] text-[#1D63ED]'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Pending Tasks ({pendingTasks.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={secondaryTab === 'activity'}
              onClick={() => setSecondaryTab('activity')}
              className={`border-b-2 pb-3 text-sm font-semibold whitespace-nowrap cursor-pointer ${
                secondaryTab === 'activity'
                  ? 'border-[#1D63ED] text-[#1D63ED]'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Recent Activity
            </button>
          </div>
          <Link
            to={
              secondaryTab === 'activity'
                ? '/dashboard/automation'
                : '/dashboard/applications'
            }
            className="pb-3 text-xs font-semibold text-[#1D63ED] hover:underline"
          >
            Open full view →
          </Link>
        </div>

        {secondaryTab === 'recent' && (
          <>
            {/* Mobile Card List */}
            <div className="divide-y divide-slate-100 md:hidden">
              {applications.slice(0, 5).map((app) => (
                <div
                  key={app.id}
                  onClick={() => navigate(`/dashboard/applications/${app.id}`)}
                  className="p-4 hover:bg-slate-50 cursor-pointer space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#1D63ED] tabular-nums">
                      {app.id}
                    </span>
                    <ApplicationStatusBadge status={app.status} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {app.businessName}
                    </p>
                    <p className="text-xs text-slate-500">
                      {app.applicantName} · {app.assetType}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      {formatCurrency(app.requestedAmount)}
                    </span>
                    <span className="text-slate-500 tabular-nums">
                      {formatShortDate(app.applicationDate)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-5">Application ID</th>
                    <th className="py-3 px-4">Applicant / Business</th>
                    <th className="py-3 px-4">Asset Type</th>
                    <th className="py-3 px-4 text-right">Amount</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {applications.slice(0, 5).map((app) => (
                    <tr
                      key={app.id}
                      onClick={() => navigate(`/dashboard/applications/${app.id}`)}
                      className="hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <td className="py-3 px-5 font-mono text-xs font-semibold text-[#1D63ED] tabular-nums">
                        {app.id}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-slate-900">{app.businessName}</p>
                        <p className="text-xs text-slate-500">{app.applicantName}</p>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-700">{app.assetType}</td>
                      <td className="py-3 px-4 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                        {formatCurrency(app.requestedAmount)}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        {formatShortDate(app.applicationDate)}
                      </td>
                      <td className="py-3 px-5">
                        <ApplicationStatusBadge status={app.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {secondaryTab === 'tasks' && (
          <div className="divide-y divide-slate-100">
            {pendingTasks.length === 0 ? (
              <p className="p-6 text-sm text-slate-500">All sample applications are finalized.</p>
            ) : (
              pendingTasks.map(({ app, taskLabel }) => (
                <div
                  key={app.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5 hover:bg-slate-50"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-[#1D63ED]">{app.id}</span>
                      <span>·</span>
                      <span>{app.businessName}</span>
                      <span>·</span>
                      <span>Assigned: {app.assignedStaff}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-slate-900">{taskLabel}</p>
                  </div>
                  <Link
                    to={`/dashboard/applications/${app.id}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    <span>Review Deal</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))
            )}
          </div>
        )}

        {secondaryTab === 'activity' && (
          <div className="divide-y divide-slate-100">
            {automationHistory.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-3.5"
              >
                <div>
                  <p className="text-sm font-medium text-slate-900">{item.summary}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {item.channel} · {item.step} ·{' '}
                    <Link
                      to={`/dashboard/applications/${item.applicationId}`}
                      className="font-mono font-semibold text-[#1D63ED] hover:underline"
                    >
                      {item.applicationId}
                    </Link>
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                  {item.timestamp}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
