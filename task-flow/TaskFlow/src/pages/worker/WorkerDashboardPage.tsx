import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  DollarSign,
  Wallet,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PortalLayout } from '../../components/PortalLayout';
import { StatusBadge } from '../../components/StatusBadge';
import { TaskDetailDrawer } from '../../components/TaskDetailDrawer';
import { useApp } from '../../context/AppContext';
import { WORKER_WEEKLY_EARNINGS } from '../../data/mockData';
import { Task } from '../../types';
import { formatCurrency, formatDateTime } from '../../utils/format';

export function WorkerDashboardPage() {
  const { currentWorker, tasks, assignments, transactions } = useApp();
  const navigate = useNavigate();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const workerAssignments = useMemo(
    () => assignments.filter((a) => a.workerId === currentWorker.id),
    [assignments, currentWorker.id]
  );

  const pendingReviewsCount = workerAssignments.filter(
    (a) => a.status === 'pending_review'
  ).length;

  const activeAvailableTasks = tasks.filter(
    (t) => t.status === 'active' && t.completionCount < t.maxCompletions
  );

  // Reflect realistic baseline marketplace scale alongside live active tasks
  const availableTasksHeadline = 114 + activeAvailableTasks.length;

  const recommendedTasks = useMemo(() => {
    const claimedIds = new Set(workerAssignments.map((a) => a.taskId));
    return activeAvailableTasks
      .filter((t) => !claimedIds.has(t.id) && !t.reservedByWorkerId)
      .slice(0, 4);
  }, [activeAvailableTasks, workerAssignments]);

  const recentTransactions = useMemo(
    () =>
      transactions
        .filter((t) => t.workerId === currentWorker.id)
        .slice(0, 5),
    [transactions, currentWorker.id]
  );

  const stats = [
    {
      label: 'Available Tasks',
      value: availableTasksHeadline.toString(),
      subtext: `${activeAvailableTasks.length} featured open now`,
      icon: Briefcase,
    },
    {
      label: 'Tasks Completed',
      value: currentWorker.completedTasks.toString(),
      subtext: 'Lifetime approved tasks',
      icon: CheckCircle2,
    },
    {
      label: 'Pending Approvals',
      value: pendingReviewsCount.toString(),
      subtext: `${formatCurrency(currentWorker.pendingEarnings)} under QA review`,
      icon: Clock,
    },
    {
      label: 'Total Earnings',
      value: formatCurrency(currentWorker.totalEarnings),
      subtext: 'Cumulative approved payouts',
      icon: DollarSign,
    },
    {
      label: 'Available Balance',
      value: formatCurrency(currentWorker.availableBalance),
      subtext: 'Ready for withdrawal',
      icon: Wallet,
      highlight: true,
    },
  ];

  return (
    <PortalLayout role="worker" pageTitle="Dashboard">
      <div className="space-y-6">
        {/* Welcome Banner */}
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Welcome back, {currentWorker.name}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              You have{' '}
              <span className="font-semibold text-slate-900">
                {
                  workerAssignments.filter(
                    (a) =>
                      a.status === 'in_progress' || a.status === 'changes_requested'
                  ).length
                }
              </span>{' '}
              active tasks in progress and{' '}
              <span className="font-semibold text-emerald-700 tabular-nums">
                {formatCurrency(currentWorker.availableBalance)}
              </span>{' '}
              available to withdraw.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to="/worker/browse"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
            >
              Browse Tasks
            </Link>
            <Link
              to="/worker/wallet"
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
            >
              Request Withdrawal
            </Link>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    {stat.label}
                  </span>
                  <Icon className="h-4 w-4 text-slate-400" />
                </div>
                <p
                  className={`mt-2 font-mono text-2xl font-bold tabular-nums ${
                    stat.highlight ? 'text-emerald-700' : 'text-slate-900'
                  }`}
                >
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-slate-500">{stat.subtext}</p>
              </div>
            );
          })}
        </div>

        {/* Chart + Quick Actions */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  7-Day Earnings Overview
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Approved task payouts over the past week
                </p>
              </div>
              <span className="font-mono text-sm font-semibold text-emerald-700 tabular-nums">
                {formatCurrency(
                  WORKER_WEEKLY_EARNINGS.reduce((acc, d) => acc + d.amount, 0)
                )}{' '}
                this week
              </span>
            </div>

            <div className="mt-6 h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={WORKER_WEEKLY_EARNINGS}>
                  <defs>
                    <linearGradient id="workerEarningsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.18} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: '#64748B', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#64748B', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `$${v}`}
                  />
                  <Tooltip
                    formatter={(val) => [formatCurrency(Number(val)), 'Earnings']}
                    contentStyle={{
                      borderRadius: '8px',
                      border: '1px solid #E2E8F0',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="amount"
                    stroke="#2563EB"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#workerEarningsGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-slate-900">
                  Recent Activity
                </h3>
                <Link
                  to="/worker/wallet"
                  className="text-xs font-medium text-blue-600 hover:text-blue-700"
                >
                  View all
                </Link>
              </div>
              <div className="mt-4 divide-y divide-slate-100">
                {recentTransactions.map((tx) => (
                  <div key={tx.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-medium text-slate-800 line-clamp-2">
                        {tx.description}
                      </p>
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                          tx.amount >= 0 ? 'text-emerald-700' : 'text-slate-700'
                        }`}
                      >
                        {tx.amount >= 0 ? '+' : ''}
                        {formatCurrency(tx.amount)}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
                      <span>{formatDateTime(tx.date)}</span>
                      <StatusBadge status={tx.status} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => navigate('/worker/my-tasks')}
                className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
              >
                <span>Open My Tasks Queue</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Recommended Tasks */}
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Recommended Tasks
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Open assignments matched to your contributor profile
              </p>
            </div>
            <Link
              to="/worker/browse"
              className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
            >
              <span>Explore full marketplace</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 divide-y divide-slate-100">
            {recommendedTasks.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-500">
                You have claimed all featured tasks. Check My Tasks for active submissions.
              </p>
            ) : (
              recommendedTasks.map((task) => {
                const remaining = Math.max(0, task.maxCompletions - task.completionCount);
                return (
                  <div
                    key={task.id}
                    className="flex flex-col justify-between gap-4 py-4 first:pt-2 last:pb-0 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => setSelectedTask(task)}
                        className="text-left text-sm font-semibold text-slate-900 hover:text-blue-600"
                      >
                        {task.title}
                      </button>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span>{task.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{task.difficulty}</span>
                        <span aria-hidden="true">·</span>
                        <span>{task.estimatedMinutes} min</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{remaining} slots left</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-mono text-base font-bold text-emerald-700 tabular-nums">
                        {formatCurrency(task.reward)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedTask(task)}
                        className="rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                      >
                        View Task
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      <TaskDetailDrawer
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
      />
    </PortalLayout>
  );
}
