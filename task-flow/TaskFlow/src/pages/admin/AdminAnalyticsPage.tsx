import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PlatformArchitecture } from '../../components/PlatformArchitecture';
import { PortalLayout } from '../../components/PortalLayout';
import { TASK_CATEGORIES } from '../../config';
import { useApp } from '../../context/AppContext';
import { PLATFORM_DAILY_METRICS } from '../../data/mockData';
import { formatCurrency } from '../../utils/format';

type MainTab = 'reports' | 'architecture';
type DateRange = '7d' | '14d' | 'all';

export function AdminAnalyticsPage() {
  const { tasks, submissions, withdrawals } = useApp();
  const [activeTab, setActiveTab] = useState<MainTab>('reports');
  const [dateRange, setDateRange] = useState<DateRange>('14d');

  const chartSlice = useMemo(() => {
    if (dateRange === '7d') return PLATFORM_DAILY_METRICS.slice(-7);
    return PLATFORM_DAILY_METRICS;
  }, [dateRange]);

  const summary = useMemo(() => {
    const totalApproved = chartSlice.reduce((s, d) => s + d.approved, 0);
    const totalRejected = chartSlice.reduce((s, d) => s + d.rejected, 0);
    const totalReviewed = totalApproved + totalRejected;
    const approvalRate = totalReviewed
      ? ((totalApproved / totalReviewed) * 100).toFixed(1)
      : '92.4';
    const rejectionRate = totalReviewed
      ? ((totalRejected / totalReviewed) * 100).toFixed(1)
      : '7.6';
    const rewardsDistributed = chartSlice.reduce((s, d) => s + d.earnings, 0);
    const pendingPayouts = withdrawals
      .filter((w) => w.status === 'pending')
      .reduce((s, w) => s + w.amount, 0);

    return {
      approvalRate,
      rejectionRate,
      rewardsDistributed,
      pendingPayouts,
      totalCompletions: chartSlice.reduce((s, d) => s + d.completions, 0),
    };
  }, [chartSlice, withdrawals]);

  const categoryBreakdown = useMemo(() => {
    return TASK_CATEGORIES.map((category) => {
      const catTasks = tasks.filter((t) => t.category === category);
      const completions = catTasks.reduce((s, t) => s + t.completionCount, 0);
      const avgReward = catTasks.length
        ? catTasks.reduce((s, t) => s + t.reward, 0) / catTasks.length
        : 0;
      const estimatedVolume = catTasks.reduce(
        (s, t) => s + t.completionCount * t.reward,
        0
      );
      return {
        category: category.replace('Other Legitimate Online Tasks', 'Other Tasks'),
        tasksCount: catTasks.length,
        completions,
        avgReward,
        estimatedVolume,
      };
    });
  }, [tasks]);

  return (
    <PortalLayout role="admin" pageTitle="Analytics & Architecture">
      <div className="space-y-6">
        {/* Horizontal Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('reports')}
              className={`border-b-2 px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === 'reports'
                  ? 'border-blue-600 text-blue-700'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Analytics & Reports
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('architecture')}
              className={`border-b-2 px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === 'architecture'
                  ? 'border-blue-600 text-blue-700'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Platform Architecture
            </button>
          </div>

          {activeTab === 'reports' && (
            <div className="mb-2 flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
              {(
                [
                  { id: '7d', label: 'Last 7 Days' },
                  { id: '14d', label: 'Last 14 Days' },
                  { id: 'all', label: 'Cycle Total' },
                ] as const
              ).map((range) => (
                <button
                  key={range.id}
                  type="button"
                  onClick={() => setDateRange(range.id)}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                    dateRange === range.id
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {activeTab === 'architecture' ? (
          <PlatformArchitecture />
        ) : (
          <div className="space-y-6">
            {/* Key Analytics Strip */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-medium text-slate-500">
                  Task Completions
                </p>
                <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                  {summary.totalCompletions.toLocaleString()}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-medium text-slate-500">
                  Submission Approval Rate
                </p>
                <p className="mt-2 font-mono text-2xl font-bold text-emerald-700 tabular-nums">
                  {summary.approvalRate}%
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-medium text-slate-500">
                  Rejection Rate
                </p>
                <p className="mt-2 font-mono text-2xl font-bold text-red-700 tabular-nums">
                  {summary.rejectionRate}%
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-medium text-slate-500">
                  Rewards Distributed
                </p>
                <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                  {formatCurrency(summary.rewardsDistributed)}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-medium text-slate-500">
                  Pending Payouts
                </p>
                <p className="mt-2 font-mono text-2xl font-bold text-amber-700 tabular-nums">
                  {formatCurrency(summary.pendingPayouts)}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {submissions.filter((s) => s.status === 'pending_review').length} QA reviews open
                </p>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="text-base font-semibold text-slate-900">
                  Daily Task Completion & Rewards
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Daily verified task throughput across active marketplace campaigns
                </p>
                <div className="mt-5 h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartSlice}>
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
                      <Line
                        type="monotone"
                        dataKey="completions"
                        name="Completions"
                        stroke="#2563EB"
                        strokeWidth={2.2}
                        dot={{ r: 3 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="activeWorkers"
                        name="Active Workers"
                        stroke="#16A34A"
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="text-base font-semibold text-slate-900">
                  Task Performance by Category
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Completed tasks grouped across marketplace categories
                </p>
                <div className="mt-5 h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryBreakdown} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                      <XAxis
                        type="number"
                        tick={{ fill: '#64748B', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        dataKey="category"
                        type="category"
                        width={120}
                        tick={{ fill: '#334155', fontSize: 11 }}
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
                      <Bar
                        dataKey="completions"
                        name="Completions"
                        fill="#1D4ED8"
                        radius={[0, 4, 4, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Category Breakdown Table */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="border-b border-slate-200 px-6 py-4">
                <h2 className="text-base font-semibold text-slate-900">
                  Category Performance Summary
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-100 bg-slate-50 text-xs font-semibold text-slate-500">
                    <tr>
                      <th className="px-6 py-3">Category</th>
                      <th className="px-6 py-3 text-right">Active Tasks</th>
                      <th className="px-6 py-3 text-right">Completions</th>
                      <th className="px-6 py-3 text-right">Avg. Reward</th>
                      <th className="px-6 py-3 text-right">Payout Volume</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {categoryBreakdown.map((row) => (
                      <tr key={row.category} className="hover:bg-slate-50/70">
                        <td className="px-6 py-3 font-medium text-slate-900">
                          {row.category}
                        </td>
                        <td className="px-6 py-3 text-right font-mono text-slate-700 tabular-nums">
                          {row.tasksCount}
                        </td>
                        <td className="px-6 py-3 text-right font-mono text-slate-700 tabular-nums">
                          {row.completions}
                        </td>
                        <td className="px-6 py-3 text-right font-mono text-slate-700 tabular-nums">
                          {formatCurrency(row.avgReward)}
                        </td>
                        <td className="px-6 py-3 text-right font-mono font-semibold text-emerald-700 tabular-nums">
                          {formatCurrency(row.estimatedVolume)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
