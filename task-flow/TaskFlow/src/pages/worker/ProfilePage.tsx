import React, { useState } from 'react';
import { PortalLayout } from '../../components/PortalLayout';
import { StatusBadge } from '../../components/StatusBadge';
import { PAYMENT_METHODS } from '../../config';
import { useApp } from '../../context/AppContext';
import { WithdrawalMethod } from '../../types';
import { formatCurrency, formatShortDate } from '../../utils/format';

export function ProfilePage() {
  const { currentWorker, updateWorkerProfile } = useApp();

  const [name, setName] = useState(currentWorker.name);
  const [email, setEmail] = useState(currentWorker.email);
  const [country, setCountry] = useState(currentWorker.country);
  const [payMethod, setPayMethod] = useState<WithdrawalMethod>(
    currentWorker.paymentPreference.method
  );
  const [payDetails, setPayDetails] = useState(
    currentWorker.paymentPreference.accountDetails
  );
  const [notifyApprovals, setNotifyApprovals] = useState(
    currentWorker.notificationsEnabled.taskApprovals
  );
  const [notifyNewTasks, setNotifyNewTasks] = useState(
    currentWorker.notificationsEnabled.newTasks
  );
  const [notifyPayouts, setNotifyPayouts] = useState(
    currentWorker.notificationsEnabled.payoutUpdates
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateWorkerProfile({
      name: name.trim() || currentWorker.name,
      email: email.trim() || currentWorker.email,
      country: country.trim() || currentWorker.country,
      paymentPreference: {
        method: payMethod,
        accountDetails: payDetails.trim(),
      },
      notificationsEnabled: {
        taskApprovals: notifyApprovals,
        newTasks: notifyNewTasks,
        payoutUpdates: notifyPayouts,
      },
    });
  };

  return (
    <PortalLayout role="worker" pageTitle="Worker Profile">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Account Overview Header */}
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <img
              src={currentWorker.avatarUrl}
              alt={currentWorker.name}
              className="h-14 w-14 rounded-full border border-slate-200"
            />
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-lg font-bold text-slate-900">
                  {currentWorker.name}
                </h2>
                <StatusBadge status={currentWorker.status} />
              </div>
              <p className="mt-0.5 text-sm text-slate-500">
                {currentWorker.email} · Joined{' '}
                {formatShortDate(currentWorker.registrationDate)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 border-t border-slate-100 pt-3 sm:border-t-0 sm:pt-0">
            <div>
              <p className="text-xs text-slate-500">Completed Tasks</p>
              <p className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                {currentWorker.completedTasks}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Earned</p>
              <p className="font-mono text-lg font-bold text-emerald-700 tabular-nums">
                {formatCurrency(currentWorker.totalEarnings)}
              </p>
            </div>
          </div>
        </div>

        {/* Editable Preferences Form */}
        <form
          onSubmit={handleSave}
          className="space-y-6 rounded-xl border border-slate-200 bg-white p-6"
        >
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Personal Information
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Country
                </label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-6">
            <h3 className="text-base font-semibold text-slate-900">
              Default Payment Preferences
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Preferred Method
                </label>
                <select
                  value={payMethod}
                  onChange={(e) => setPayMethod(e.target.value as WithdrawalMethod)}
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
                <label className="block text-xs font-medium text-slate-700">
                  Payout Account Details
                </label>
                <input
                  type="text"
                  value={payDetails}
                  onChange={(e) => setPayDetails(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-6">
            <h3 className="text-base font-semibold text-slate-900">
              Notification Preferences
            </h3>
            <div className="mt-4 space-y-3">
              <label className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 cursor-pointer">
                <div>
                  <p className="text-sm font-medium text-slate-800">
                    Submission Review Alerts
                  </p>
                  <p className="text-xs text-slate-500">
                    Notify when an admin approves, rejects, or requests changes.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={notifyApprovals}
                  onChange={(e) => setNotifyApprovals(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
              </label>

              <label className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 cursor-pointer">
                <div>
                  <p className="text-sm font-medium text-slate-800">
                    New Task Drops
                  </p>
                  <p className="text-xs text-slate-500">
                    Notify when new tasks matching your profile are published.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={notifyNewTasks}
                  onChange={(e) => setNotifyNewTasks(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
              </label>

              <label className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 cursor-pointer">
                <div>
                  <p className="text-sm font-medium text-slate-800">
                    Payout Status Updates
                  </p>
                  <p className="text-xs text-slate-500">
                    Notify when withdrawal requests are approved or declined.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={notifyPayouts}
                  onChange={(e) => setNotifyPayouts(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
              </label>
            </div>
          </div>

          <div className="flex justify-end border-t border-slate-100 pt-4">
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Save Preferences
            </button>
          </div>
        </form>
      </div>
    </PortalLayout>
  );
}
