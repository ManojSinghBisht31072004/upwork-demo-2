import React, { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, DollarSign, Wallet } from 'lucide-react';
import { PortalLayout } from '../../components/PortalLayout';
import { StatusBadge } from '../../components/StatusBadge';
import { PAYMENT_METHODS } from '../../config';
import { useApp } from '../../context/AppContext';
import { WithdrawalMethod } from '../../types';
import { formatCurrency, formatDateTime } from '../../utils/format';

export function WalletPage() {
  const { currentWorker, transactions, withdrawals, requestWithdrawal } = useApp();

  const [amount, setAmount] = useState<string>('');
  const [method, setMethod] = useState<WithdrawalMethod>(
    currentWorker.paymentPreference.method
  );
  const [accountDetails, setAccountDetails] = useState<string>(
    currentWorker.paymentPreference.accountDetails
  );
  const [formError, setFormError] = useState<string>('');
  const [formSuccess, setFormSuccess] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'transactions' | 'withdrawals'>(
    'transactions'
  );

  const workerTransactions = useMemo(
    () => transactions.filter((t) => t.workerId === currentWorker.id),
    [transactions, currentWorker.id]
  );

  const workerWithdrawals = useMemo(
    () => withdrawals.filter((w) => w.workerId === currentWorker.id),
    [withdrawals, currentWorker.id]
  );

  const handleWithdrawalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    const parsedAmount = Number.parseFloat(amount);
    const result = requestWithdrawal(parsedAmount, method, accountDetails);
    if (!result.ok) {
      setFormError(result.message);
      return;
    }

    setAmount('');
    setFormSuccess(
      `Withdrawal request for ${formatCurrency(
        parsedAmount
      )} submitted. An administrator will review it in Payment Management.`
    );
  };

  const summaryCards = [
    {
      label: 'Total Earned',
      value: formatCurrency(currentWorker.totalEarnings),
      icon: DollarSign,
      color: 'text-slate-900',
    },
    {
      label: 'Pending Earnings',
      value: formatCurrency(currentWorker.pendingEarnings),
      icon: Clock,
      color: 'text-amber-700',
    },
    {
      label: 'Available Balance',
      value: formatCurrency(currentWorker.availableBalance),
      icon: Wallet,
      color: 'text-emerald-700',
    },
    {
      label: 'Withdrawn Amount',
      value: formatCurrency(currentWorker.withdrawnAmount),
      icon: CheckCircle2,
      color: 'text-slate-900',
    },
  ];

  return (
    <PortalLayout role="worker" pageTitle="Earnings & Wallet">
      <div className="space-y-6">
        {/* Financial Summary Strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {summaryCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    {card.label}
                  </span>
                  <Icon className="h-4 w-4 text-slate-400" />
                </div>
                <p
                  className={`mt-2 font-mono text-2xl font-bold tabular-nums ${card.color}`}
                >
                  {card.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Withdrawal Request Form */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-base font-semibold text-slate-900">
              Request Withdrawal
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Simulated payout request flow. No real payment transfer is executed.
            </p>

            <form onSubmit={handleWithdrawalSubmit} className="mt-5 space-y-4">
              {formError && (
                <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {formSuccess && (
                <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{formSuccess}</span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="withdraw-amount"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Amount (USD)
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setAmount(currentWorker.availableBalance.toFixed(2))
                    }
                    className="text-xs font-medium text-blue-600 hover:text-blue-700"
                  >
                    Max ({formatCurrency(currentWorker.availableBalance)})
                  </button>
                </div>
                <input
                  id="withdraw-amount"
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="25.00"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="withdraw-method"
                  className="block text-xs font-medium text-slate-700"
                >
                  Payment Method
                </label>
                <select
                  id="withdraw-method"
                  value={method}
                  onChange={(e) => setMethod(e.target.value as WithdrawalMethod)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
                >
                  {PAYMENT_METHODS.map((pm) => (
                    <option key={pm} value={pm}>
                      {pm}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="withdraw-details"
                  className="block text-xs font-medium text-slate-700"
                >
                  Payment Account Details
                </label>
                <input
                  id="withdraw-details"
                  type="text"
                  value={accountDetails}
                  onChange={(e) => setAccountDetails(e.target.value)}
                  placeholder="PayPal email or IBAN / account ID"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={
                  currentWorker.availableBalance <= 0 ||
                  currentWorker.status === 'suspended'
                }
                className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Submit Withdrawal Request
              </button>
            </form>
          </div>

          {/* Transaction History & Withdrawal Requests */}
          <div className="rounded-xl border border-slate-200 bg-white lg:col-span-2">
            <div className="flex items-center gap-1 border-b border-slate-200 px-6 pt-3">
              <button
                type="button"
                onClick={() => setActiveTab('transactions')}
                className={`border-b-2 px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === 'transactions'
                    ? 'border-blue-600 text-blue-700'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                Transaction History ({workerTransactions.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('withdrawals')}
                className={`border-b-2 px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === 'withdrawals'
                    ? 'border-blue-600 text-blue-700'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                Withdrawal Requests ({workerWithdrawals.length})
              </button>
            </div>

            {activeTab === 'transactions' ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-100 bg-slate-50 text-xs font-semibold text-slate-500">
                    <tr>
                      <th className="px-6 py-3">Date</th>
                      <th className="px-6 py-3">Description</th>
                      <th className="px-6 py-3">Status</th>
                      <th className="px-6 py-3 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {workerTransactions.map((tx) => (
                      <tr key={tx.id} className="hover:bg-slate-50/70">
                        <td className="px-6 py-3.5 font-mono text-xs text-slate-500 whitespace-nowrap">
                          {formatDateTime(tx.date)}
                        </td>
                        <td className="px-6 py-3.5 text-slate-800">
                          <p className="font-medium">{tx.description}</p>
                          <p className="font-mono text-[11px] text-slate-400">
                            {tx.id} · Ref {tx.referenceId}
                          </p>
                        </td>
                        <td className="px-6 py-3.5">
                          <StatusBadge status={tx.status} />
                        </td>
                        <td
                          className={`px-6 py-3.5 text-right font-mono font-semibold tabular-nums whitespace-nowrap ${
                            tx.amount >= 0 ? 'text-emerald-700' : 'text-slate-700'
                          }`}
                        >
                          {tx.amount >= 0 ? '+' : ''}
                          {formatCurrency(tx.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="overflow-x-auto">
                {workerWithdrawals.length === 0 ? (
                  <p className="p-8 text-center text-sm text-slate-500">
                    No withdrawal requests submitted yet.
                  </p>
                ) : (
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-100 bg-slate-50 text-xs font-semibold text-slate-500">
                      <tr>
                        <th className="px-6 py-3">Request ID</th>
                        <th className="px-6 py-3">Method & Account</th>
                        <th className="px-6 py-3">Status</th>
                        <th className="px-6 py-3 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {workerWithdrawals.map((req) => (
                        <tr key={req.id} className="hover:bg-slate-50/70">
                          <td className="px-6 py-3.5 whitespace-nowrap">
                            <p className="font-mono text-xs font-semibold text-slate-900">
                              {req.id}
                            </p>
                            <p className="font-mono text-[11px] text-slate-400">
                              {formatDateTime(req.requestedAt)}
                            </p>
                          </td>
                          <td className="px-6 py-3.5">
                            <p className="font-medium text-slate-800">{req.method}</p>
                            <p className="text-xs text-slate-500">
                              {req.accountDetails}
                            </p>
                            {req.rejectionReason && (
                              <p className="mt-1 text-xs text-red-700">
                                Reason: {req.rejectionReason}
                              </p>
                            )}
                          </td>
                          <td className="px-6 py-3.5">
                            <StatusBadge status={req.status} />
                          </td>
                          <td className="px-6 py-3.5 text-right font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                            {formatCurrency(req.amount)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
