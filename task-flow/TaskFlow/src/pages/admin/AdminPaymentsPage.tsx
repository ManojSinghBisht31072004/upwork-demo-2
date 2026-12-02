import { useMemo, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { Modal } from '../../components/ModalDrawer';
import { PortalLayout } from '../../components/PortalLayout';
import { StatusBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { WithdrawalRequest, WithdrawalStatus } from '../../types';
import { formatCurrency, formatDateTime } from '../../utils/format';

type PaymentTab = 'pending' | 'approved' | 'rejected' | 'all';

export function AdminPaymentsPage() {
  const { withdrawals, processWithdrawal } = useApp();
  const [activeTab, setActiveTab] = useState<PaymentTab>('pending');
  const [rejectTarget, setRejectTarget] = useState<WithdrawalRequest | null>(
    null
  );
  const [rejectReason, setRejectReason] = useState('');
  const [rejectError, setRejectError] = useState('');

  const counts = useMemo(() => {
    const count = (status: WithdrawalStatus) =>
      withdrawals.filter((w) => w.status === status).length;
    return {
      pending: count('pending'),
      approved: count('approved'),
      rejected: count('rejected'),
      all: withdrawals.length,
    };
  }, [withdrawals]);

  const filteredRequests = useMemo(() => {
    if (activeTab === 'all') return withdrawals;
    return withdrawals.filter((w) => w.status === activeTab);
  }, [withdrawals, activeTab]);

  const totalPendingAmount = useMemo(
    () =>
      withdrawals
        .filter((w) => w.status === 'pending')
        .reduce((sum, w) => sum + w.amount, 0),
    [withdrawals]
  );

  const totalApprovedAmount = useMemo(
    () =>
      withdrawals
        .filter((w) => w.status === 'approved')
        .reduce((sum, w) => sum + w.amount, 0),
    [withdrawals]
  );

  const handleConfirmReject = () => {
    if (!rejectTarget) return;
    if (rejectReason.trim().length < 6) {
      setRejectError('Please provide a brief reason for declining this payout.');
      return;
    }
    processWithdrawal(rejectTarget.id, 'rejected', rejectReason.trim());
    setRejectTarget(null);
    setRejectReason('');
    setRejectError('');
  };

  const tabs: { key: PaymentTab; label: string }[] = [
    { key: 'pending', label: 'Pending Requests' },
    { key: 'approved', label: 'Approved Payouts' },
    { key: 'rejected', label: 'Rejected Requests' },
    { key: 'all', label: 'Payment History' },
  ];

  return (
    <PortalLayout role="admin" pageTitle="Payment Management">
      <div className="space-y-6">
        {/* Summary Banner */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">
              Pending Withdrawal Volume
            </p>
            <p className="mt-2 font-mono text-2xl font-bold text-amber-700 tabular-nums">
              {formatCurrency(totalPendingAmount)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {counts.pending} awaiting approval
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">
              Approved Payouts (Demo Ledger)
            </p>
            <p className="mt-2 font-mono text-2xl font-bold text-emerald-700 tabular-nums">
              {formatCurrency(totalApprovedAmount)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {counts.approved} settled requests
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">
              Simulation Notice
            </p>
            <p className="mt-2 text-sm font-semibold text-slate-900">
              Ledger-Only Prototype
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Approvals update demo wallet balances without live bank transfers.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto border-b border-slate-200">
          {tabs.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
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

        {/* Payout Requests Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Request ID</th>
                  <th className="px-5 py-3.5">Worker</th>
                  <th className="px-5 py-3.5">Payment Method</th>
                  <th className="px-5 py-3.5">Requested</th>
                  <th className="px-5 py-3.5 text-right">Amount</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRequests.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-12 text-center text-sm text-slate-500"
                    >
                      No withdrawal requests in this view.
                    </td>
                  </tr>
                ) : (
                  filteredRequests.map((req) => (
                    <tr key={req.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                        {req.id}
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-semibold text-slate-900">
                          {req.workerName}
                        </p>
                        <p className="text-xs text-slate-500">{req.workerEmail}</p>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-slate-800">{req.method}</p>
                        <p className="font-mono text-xs text-slate-500">
                          {req.accountDetails}
                        </p>
                        {req.rejectionReason && (
                          <p className="mt-1 text-xs text-red-700">
                            Reason: {req.rejectionReason}
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-slate-500 whitespace-nowrap">
                        {formatDateTime(req.requestedAt)}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono font-bold text-slate-900 tabular-nums whitespace-nowrap">
                        {formatCurrency(req.amount)}
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={req.status} />
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        {req.status === 'pending' ? (
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                processWithdrawal(req.id, 'approved')
                              }
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 whitespace-nowrap"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              <span>Approve Payout</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setRejectTarget(req);
                                setRejectReason('');
                                setRejectError('');
                              }}
                              className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 whitespace-nowrap"
                            >
                              <XCircle className="h-3.5 w-3.5" />
                              <span>Reject</span>
                            </button>
                          </div>
                        ) : (
                          <span className="font-mono text-xs text-slate-400">
                            {req.processedAt
                              ? formatDateTime(req.processedAt)
                              : 'Processed'}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Reject Payout Reason Modal */}
      <Modal
        open={Boolean(rejectTarget)}
        onClose={() => setRejectTarget(null)}
        title={`Reject Payout Request (${rejectTarget?.id || ''})`}
        subtitle={
          rejectTarget
            ? `Funds (${formatCurrency(
                rejectTarget.amount
              )}) will be returned to ${rejectTarget.workerName}'s available balance.`
            : ''
        }
      >
        <div className="space-y-4">
          {rejectError && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {rejectError}
            </p>
          )}
          <div>
            <label className="block text-xs font-medium text-slate-700">
              Rejection Reason *
            </label>
            <textarea
              rows={3}
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="e.g. Account details mismatch or compliance verification required."
              className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setRejectTarget(null)}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmReject}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              Confirm Rejection
            </button>
          </div>
        </div>
      </Modal>
    </PortalLayout>
  );
}
