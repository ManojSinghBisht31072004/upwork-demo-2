import { useMemo, useState } from 'react';
import { Ban, CheckCircle2, Eye, Search } from 'lucide-react';
import { SlideDrawer } from '../../components/ModalDrawer';
import { PortalLayout } from '../../components/PortalLayout';
import { StatusBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { Worker, WorkerStatus } from '../../types';
import { formatCurrency, formatShortDate } from '../../utils/format';

export function AdminWorkersPage() {
  const { workers, submissions, toggleWorkerStatus } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | WorkerStatus>('all');
  const [selectedWorkerId, setSelectedWorkerId] = useState<string | null>(null);

  const selectedWorker: Worker | null = useMemo(
    () => workers.find((w) => w.id === selectedWorkerId) || null,
    [workers, selectedWorkerId]
  );

  const filteredWorkers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return workers.filter((w) => {
      if (statusFilter !== 'all' && w.status !== statusFilter) return false;
      if (
        q &&
        !w.name.toLowerCase().includes(q) &&
        !w.email.toLowerCase().includes(q) &&
        !w.country.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [workers, search, statusFilter]);

  const workerSubmissions = useMemo(
    () =>
      selectedWorker
        ? submissions.filter((s) => s.workerId === selectedWorker.id)
        : [],
    [submissions, selectedWorker]
  );

  return (
    <PortalLayout role="admin" pageTitle="Worker Management">
      <div className="space-y-6">
        {/* Search & Filter */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search workers by name, email, country..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>

            <select
              aria-label="Filter workers by status"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'all' | WorkerStatus)
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-blue-500 focus:outline-none"
            >
              <option value="all">All Account Statuses</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>

          <p className="font-mono text-xs text-slate-500 tabular-nums">
            {filteredWorkers.length} contributor accounts
          </p>
        </div>

        {/* Workers Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Worker</th>
                  <th className="px-5 py-3.5">Country</th>
                  <th className="px-5 py-3.5">Registered</th>
                  <th className="px-5 py-3.5 text-right">Completed</th>
                  <th className="px-5 py-3.5 text-right">Earnings</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredWorkers.map((worker) => (
                  <tr key={worker.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => setSelectedWorkerId(worker.id)}
                        className="text-left font-semibold text-slate-900 hover:text-blue-600"
                      >
                        {worker.name}
                      </button>
                      <p className="text-xs text-slate-500">{worker.email}</p>
                    </td>
                    <td className="px-5 py-3.5 text-slate-700 whitespace-nowrap">
                      {worker.country}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-500 whitespace-nowrap">
                      {formatShortDate(worker.registrationDate)}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono font-medium text-slate-800 tabular-nums">
                      {worker.completedTasks}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                      {formatCurrency(worker.totalEarnings)}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={worker.status} />
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedWorkerId(worker.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Details</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWorkerStatus(worker.id)}
                          className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${
                            worker.status === 'active'
                              ? 'border border-red-200 bg-red-50 text-red-700 hover:bg-red-100'
                              : 'border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                          }`}
                        >
                          {worker.status === 'active' ? (
                            <>
                              <Ban className="h-3.5 w-3.5" />
                              <span>Suspend</span>
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              <span>Reactivate</span>
                            </>
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Worker Detail Drawer */}
      <SlideDrawer
        open={Boolean(selectedWorker)}
        onClose={() => setSelectedWorkerId(null)}
        title={selectedWorker?.name || 'Worker Profile'}
        subtitle={
          selectedWorker
            ? `${selectedWorker.id} · ${selectedWorker.email}`
            : ''
        }
      >
        {selectedWorker && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <StatusBadge status={selectedWorker.status} />
              <button
                type="button"
                onClick={() => toggleWorkerStatus(selectedWorker.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
                  selectedWorker.status === 'active'
                    ? 'border border-red-200 bg-red-50 text-red-700 hover:bg-red-100'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700'
                }`}
              >
                {selectedWorker.status === 'active'
                  ? 'Suspend Account'
                  : 'Reactivate Account'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs sm:grid-cols-4">
              <div>
                <p className="text-slate-500">Completed</p>
                <p className="mt-1 font-mono text-base font-bold text-slate-900 tabular-nums">
                  {selectedWorker.completedTasks}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Total Earned</p>
                <p className="mt-1 font-mono text-base font-bold text-slate-900 tabular-nums">
                  {formatCurrency(selectedWorker.totalEarnings)}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Available</p>
                <p className="mt-1 font-mono text-base font-bold text-emerald-700 tabular-nums">
                  {formatCurrency(selectedWorker.availableBalance)}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Withdrawn</p>
                <p className="mt-1 font-mono text-base font-bold text-slate-900 tabular-nums">
                  {formatCurrency(selectedWorker.withdrawnAmount)}
                </p>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <h3 className="font-semibold text-slate-900">Account Metadata</h3>
              <p className="text-slate-600">
                Country: <span className="font-medium text-slate-900">{selectedWorker.country}</span>
              </p>
              <p className="text-slate-600">
                Registered:{' '}
                <span className="font-mono text-xs text-slate-900">
                  {formatShortDate(selectedWorker.registrationDate)}
                </span>
              </p>
              <p className="text-slate-600">
                Preferred Payout:{' '}
                <span className="font-medium text-slate-900">
                  {selectedWorker.paymentPreference.method} (
                  {selectedWorker.paymentPreference.accountDetails})
                </span>
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Recent Submissions ({workerSubmissions.length})
              </h3>
              <div className="mt-2 divide-y divide-slate-100 rounded-lg border border-slate-200">
                {workerSubmissions.length === 0 ? (
                  <p className="p-4 text-xs text-slate-500">
                    No submissions logged in current session.
                  </p>
                ) : (
                  workerSubmissions.map((sub) => (
                    <div
                      key={sub.id}
                      className="flex items-center justify-between gap-3 px-4 py-3 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-slate-800">
                          {sub.taskTitle}
                        </p>
                        <p className="font-mono text-[11px] text-slate-400">
                          {sub.id} · {formatCurrency(sub.reward)}
                        </p>
                      </div>
                      <StatusBadge status={sub.status} />
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </SlideDrawer>
    </PortalLayout>
  );
}
