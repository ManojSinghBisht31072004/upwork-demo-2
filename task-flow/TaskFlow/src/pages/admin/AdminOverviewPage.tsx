import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  DollarSign,
  Users,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PortalLayout } from '../../components/PortalLayout';
import { StatusBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { PLATFORM_DAILY_METRICS } from '../../data/mockData';
import { formatCurrency, formatDateTime } from '../../utils/format';

export function AdminOverviewPage() {
  const { workers, tasks, submissions, withdrawals } = useApp();

  const metrics = useMemo(() => {
    const activeWorkersCount = workers.filter((w) => w.status === 'active').length;
    const totalTasksCompleted = workers.reduce(
      (sum, w) => sum + w.completedTasks,
      0
    );
    const pendingSubmissionsCount = submissions.filter(
      (s) => s.status === 'pending_review'
    ).length;
    const approvedSubs = submissions.filter((s) => s.status === 'approved').length;
    const rejectedSubs = submissions.filter((s) => s.status === 'rejected').length;
    const totalReviewed = approvedSubs + rejectedSubs;
    const approvalRate =
      totalReviewed > 0 ? Math.round((approvedSubs / totalReviewed) * 100) : 92;
    const totalWorkerEarnings = workers.reduce(
      (sum, w) => sum + w.totalEarnings,
      0
    );
    const pendingPayoutTotal = withdrawals
      .filter((w) => w.status === 'pending')
      .reduce((sum, w) => sum + w.amount, 0);

    return {
      totalWorkers: 1280 + workers.length,
      activeWorkers: 432 + activeWorkersCount,
      totalTasks: tasks.length,
      tasksCompleted: totalTasksCompleted + 2410,
      pendingSubmissionsCount,
      totalWorkerEarnings: totalWorkerEarnings + 18420,
      pendingPayoutTotal,
      approvalRate,
      approvedSubs,
      rejectedSubs,
    };
  }, [workers, tasks, submissions, withdrawals]);

  const kpiCards = [
    {
      label: 'Registered Workers',
      value: metrics.totalWorkers.toLocaleString(),
      subtext: `${metrics.activeWorkers.toLocaleString()} active this week`,
      icon: Users,
    },
    {
      label: 'Catalog Tasks',
      value: metrics.totalTasks.toString(),
      subtext: `${tasks.filter((t) => t.status === 'active').length} currently active`,
      icon: Briefcase,
    },
    {
      label: 'Tasks Completed',
      value: metrics.tasksCompleted.toLocaleString(),
      subtext: 'Verified platform completions',
      icon: CheckCircle2,
    },
    {
      label: 'Pending Submissions',
      value: metrics.pendingSubmissionsCount.toString(),
      subtext: 'Awaiting QA review',
      icon: ClipboardCheck,
      linkTo: '/admin/reviews',
    },
    {
      label: 'Total Worker Earnings',
      value: formatCurrency(metrics.totalWorkerEarnings),
      subtext: 'Cumulative approved payouts',
      icon: DollarSign,
    },
    {
      label: 'Pending Payouts',
      value: formatCurrency(metrics.pendingPayoutTotal),
      subtext: `${withdrawals.filter((w) => w.status === 'pending').length} open requests`,
      icon: CreditCard,
      linkTo: '/admin/payments',
    },
  ];

  return (
    <PortalLayout role="admin" pageTitle="Overview">
      <div className="space-y-6">
        {/* KPI Summary Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {kpiCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    {card.label}
                  </span>
                  <Icon className="h-4 w-4 text-slate-400" />
                </div>
                <p className="mt-2 font-mono text-xl font-bold text-slate-900 tabular-nums">
                  {card.value}
                </p>
                {card.linkTo ? (
                  <Link
                    to={card.linkTo}
                    className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
                  >
                    <span>{card.subtext}</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                ) : (
                  <p className="mt-1 text-xs text-slate-500">{card.subtext}</p>
                )}
              </div>
            );
          })}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Daily Task Completion Chart */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Daily Task Completions
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Approved vs. rejected completions across the past 14 days
                </p>
              </div>
              <Link
                to="/admin/analytics"
                className="text-xs font-medium text-blue-600 hover:text-blue-700"
              >
                Full reports
              </Link>
            </div>
            <div className="mt-5 h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={PLATFORM_DAILY_METRICS}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: '#64748B', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#64748B', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '8px',
                      border: '1px solid #E2E8F0',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="approved" name="Approved" fill="#2563EB" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="rejected" name="Rejected" fill="#CBD5E1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Worker Growth Chart */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Daily Active Contributors
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Unique verified workers completing tasks per day
              </p>
            </div>
            <div className="mt-5 h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={PLATFORM_DAILY_METRICS}>
                  <defs>
                    <linearGradient id="workerGrowthGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#16A34A" stopOpacity={0.18} />
                      <stop offset="95%" stopColor="#16A34A" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: '#64748B', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#64748B', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '8px',
                      border: '1px solid #E2E8F0',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="activeWorkers"
                    name="Active Workers"
                    stroke="#16A34A"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#workerGrowthGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Bottom Grid: Recent Submissions + Approval Stats & Operations Summary */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900">
                Recent Submission Activity
              </h2>
              <Link
                to="/admin/reviews"
                className="text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                Open Review Queue
              </Link>
            </div>

            <div className="mt-4 divide-y divide-slate-100">
              {submissions.slice(0, 5).map((sub) => (
                <div
                  key={sub.id}
                  className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {sub.taskTitle}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      <span className="font-mono">{sub.id}</span> · {sub.workerName} ·{' '}
                      {formatDateTime(sub.submittedAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
                      {formatCurrency(sub.reward)}
                    </span>
                    <StatusBadge status={sub.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-blue-600" />
              <h2 className="text-base font-semibold text-slate-900">
                QA & Operations Summary
              </h2>
            </div>

            <div className="space-y-3 border-t border-slate-100 pt-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">QA Approval Rate</span>
                <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                  {metrics.approvalRate}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Pending QA Queue</span>
                <span className="font-mono font-semibold text-amber-700 tabular-nums">
                  {metrics.pendingSubmissionsCount} items
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Pending Payouts</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {withdrawals.filter((w) => w.status === 'pending').length} requests
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Demo Storage Mode</span>
                <span className="font-mono text-xs font-medium text-slate-700">
                  Browser LocalState
                </span>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <Link
                to="/admin/analytics"
                className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <span>View Platform Architecture</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
