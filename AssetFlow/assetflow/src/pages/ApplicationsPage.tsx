import React, { useMemo, useState } from 'react';
import { ArrowUpDown, Plus, Search, X } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { DashboardLayout } from '../components/DashboardLayout';
import { ApplicationStatusBadge } from '../components/StatusBadge';
import { useAppState } from '../context/AppStateContext';
import { CHECKLIST_TEMPLATES } from '../data/applications';
import {
  ApplicationStatus,
  AssetCategory,
  DocumentStatus,
  FinanceApplication,
} from '../types';
import { formatCurrency, formatShortDate } from '../utils/formatters';

type SortField = 'id' | 'requestedAmount' | 'applicationDate';

export function ApplicationsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { applications, searchQuery, setSearchQuery, addDemoApplication } = useAppState();

  const initialStatus = searchParams.get('status') || 'All';
  const [statusFilter, setStatusFilter] = useState<string>(initialStatus);
  const [assetFilter, setAssetFilter] = useState<string>('All');
  const [sortField, setSortField] = useState<SortField>('applicationDate');
  const [sortAsc, setSortAsc] = useState<boolean>(false);
  const [newModalOpen, setNewModalOpen] = useState(false);

  // New demo application form state
  const [businessName, setBusinessName] = useState('');
  const [applicantName, setApplicantName] = useState('');
  const [assetType, setAssetType] = useState<AssetCategory>(AssetCategory.CommercialVehicle);
  const [requestedAmount, setRequestedAmount] = useState('185000');
  const [assetDescription, setAssetDescription] = useState('');

  const handleStatusTab = (nextStatus: string) => {
    setStatusFilter(nextStatus);
    if (nextStatus === 'All') {
      searchParams.delete('status');
    } else {
      searchParams.set('status', nextStatus);
    }
    setSearchParams(searchParams);
  };

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc((prev) => !prev);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const filteredApplications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return applications
      .filter((app) => {
        if (statusFilter !== 'All' && app.status !== statusFilter) return false;
        if (assetFilter !== 'All' && app.assetType !== assetFilter) return false;
        if (q) {
          const hay = `${app.id} ${app.businessName} ${app.applicantName} ${app.assetType} ${app.assetDescription} ${app.assignedStaff}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        let cmp = 0;
        if (sortField === 'requestedAmount') {
          cmp = a.requestedAmount - b.requestedAmount;
        } else if (sortField === 'id') {
          cmp = a.id.localeCompare(b.id);
        } else {
          cmp = a.applicationDate.localeCompare(b.applicationDate);
        }
        return sortAsc ? cmp : -cmp;
      });
  }, [applications, statusFilter, assetFilter, searchQuery, sortField, sortAsc]);

  const handleCreateDemoApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !applicantName.trim()) return;

    const nextNum = 1025 + applications.length;
    const newId = `AF-${nextNum}`;
    const amountNum = Math.max(15000, Number(requestedAmount) || 150000);
    const checklist = CHECKLIST_TEMPLATES[assetType];
    const todayIso = new Date().toISOString().slice(0, 10);

    const newApp: FinanceApplication = {
      id: newId,
      applicantName: applicantName.trim(),
      businessName: businessName.trim(),
      registrationNumber: 'ABN 12 345 678 901',
      email: 'applicant@demo-submission.example',
      phone: '+61 2 9000 1200',
      industry: 'Commercial Services',
      yearsTrading: 4,
      annualRevenue: 1900000,
      assetType,
      assetDescription: assetDescription.trim() || `${assetType} Facility Unit`,
      assetYear: 2026,
      supplierName: 'Verified Equipment Dealer',
      requestedAmount: amountNum,
      termMonths: 60,
      depositPercent: 10,
      financePurpose: 'Demonstration application created inside AssetFlow prototype.',
      applicationDate: todayIso,
      assignedStaff: 'John Doe',
      status: ApplicationStatus.New,
      documents: checklist.map((item, idx) => ({
        id: `DOC-${nextNum}-${idx + 1}`,
        name: item.name,
        category: item.category,
        required: item.required,
        status: idx === 0 ? DocumentStatus.Received : DocumentStatus.Missing,
        fileName: idx === 0 ? `${newId.toLowerCase()}-kyc.pdf` : undefined,
        uploadedAt: idx === 0 ? `${todayIso} 10:00` : undefined,
        simulatedCheckNote:
          idx === 0
            ? 'Demo file attached on creation.'
            : 'Missing required checklist document.',
      })),
      copilotSummary: {
        overview: `Newly created demonstration application for ${businessName.trim()} requesting ${formatCurrency(amountNum)} for ${assetType}.`,
        highlights: ['4 years trading assumed in demo template', '10% deposit included'],
        missingItems: checklist.slice(1).filter((c) => c.required).map((c) => c.name),
        nextSteps: ['Upload simulated documents or request documents from applicant'],
      },
      notes: `Applicant: ${businessName.trim()} (${applicantName.trim()})\nFacility: ${formatCurrency(amountNum)} · 60 months\nStatus: Created via demo application modal.`,
      activity: [
        {
          id: `ACT-${Date.now()}`,
          timestamp: `${todayIso} 10:00`,
          actor: 'John Doe',
          actorType: 'staff',
          title: 'Demo application created',
          detail: 'Added locally for interactive workflow testing.',
        },
      ],
    };

    addDemoApplication(newApp);
    setNewModalOpen(false);
    setBusinessName('');
    setApplicantName('');
    setAssetDescription('');
    navigate(`/dashboard/applications/${newId}`);
  };

  const statusTabs = [
    'All',
    ApplicationStatus.New,
    ApplicationStatus.NeedsReview,
    ApplicationStatus.MissingDocuments,
    ApplicationStatus.UnderReview,
    ApplicationStatus.Approved,
  ];

  return (
    <DashboardLayout
      title="Applications"
      subtitle="Manage incoming asset finance deals · Click any row to review"
      actions={
        <button
          type="button"
          onClick={() => setNewModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#1D63ED] px-4 py-2 text-sm font-semibold text-white hover:bg-[#154ec4] transition-colors whitespace-nowrap cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>New Demo Application</span>
        </button>
      }
    >
      {/* Status filter segmented bar + Asset dropdown */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {statusTabs.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => handleStatusTab(status)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                statusFilter === status
                  ? 'bg-[#0B1E3D] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter table..."
              className="rounded-lg border border-slate-200 pl-8 pr-3 py-1.5 text-xs text-slate-900 focus:border-[#1D63ED] focus:outline-none"
            />
          </div>

          <select
            aria-label="Filter by asset type"
            value={assetFilter}
            onChange={(e) => setAssetFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 focus:border-[#1D63ED] focus:outline-none"
          >
            <option value="All">All Asset Types</option>
            {Object.values(AssetCategory).map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Applications Table */}
      <div className="mt-5 rounded-xl border border-slate-200 bg-white overflow-hidden">
        {filteredApplications.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm font-semibold text-slate-900">
              No matching applications found
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Try clearing your status filter or search query.
            </p>
            <button
              type="button"
              onClick={() => {
                handleStatusTab('All');
                setAssetFilter('All');
                setSearchQuery('');
              }}
              className="mt-4 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <>
            {/* Mobile Card List */}
            <div className="divide-y divide-slate-100 md:hidden">
              {filteredApplications.map((app) => (
                <div
                  key={app.id}
                  onClick={() => navigate(`/dashboard/applications/${app.id}`)}
                  className="p-4 hover:bg-blue-50/30 cursor-pointer space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#1D63ED] tabular-nums">
                      {app.id}
                    </span>
                    <ApplicationStatusBadge status={app.status} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0B1E3D]">{app.businessName}</p>
                    <p className="text-xs text-slate-500">
                      {app.applicantName} · {app.assetType}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      {formatCurrency(app.requestedAmount)}
                    </span>
                    <span className="text-slate-500 tabular-nums">
                      {formatShortDate(app.applicationDate)} · {app.assignedStaff}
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
                    <th className="py-3 px-5">
                      <button
                        type="button"
                        onClick={() => toggleSort('id')}
                        className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                      >
                        <span>Application ID</span>
                        <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </th>
                    <th className="py-3 px-4">Applicant / Business</th>
                    <th className="py-3 px-4">Asset Type</th>
                    <th className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => toggleSort('requestedAmount')}
                        className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                      >
                        <span>Requested Amount</span>
                        <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </th>
                    <th className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => toggleSort('applicationDate')}
                        className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                      >
                        <span>Date</span>
                        <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </th>
                    <th className="py-3 px-4">Assigned Staff</th>
                    <th className="py-3 px-5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredApplications.map((app) => (
                    <tr
                      key={app.id}
                      onClick={() => navigate(`/dashboard/applications/${app.id}`)}
                      className="hover:bg-blue-50/40 transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 px-5 font-mono text-xs font-semibold text-[#1D63ED] tabular-nums whitespace-nowrap">
                        {app.id}
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-slate-900">{app.businessName}</p>
                        <p className="text-xs text-slate-500">{app.applicantName}</p>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-700 whitespace-nowrap">
                        {app.assetType}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                        {formatCurrency(app.requestedAmount)}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        {formatShortDate(app.applicationDate)}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-700 whitespace-nowrap">
                        {app.assignedStaff}
                      </td>
                      <td className="py-3.5 px-5">
                        <ApplicationStatusBadge status={app.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* New Demo Application Modal */}
      {newModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0B1E3D]">Add Demo Application</h2>
              <button
                type="button"
                onClick={() => setNewModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Creates a local demonstration application record with checklist items.
            </p>

            <form onSubmit={handleCreateDemoApplication} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Business Name
                </label>
                <input
                  required
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Pacific Earthworks Pty Ltd"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Primary Applicant Name
                </label>
                <input
                  required
                  type="text"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder="Jordan Reid"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Asset Category
                  </label>
                  <select
                    value={assetType}
                    onChange={(e) => setAssetType(e.target.value as AssetCategory)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    {Object.values(AssetCategory).map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Amount ($)
                  </label>
                  <input
                    required
                    type="number"
                    min={15000}
                    step={5000}
                    value={requestedAmount}
                    onChange={(e) => setRequestedAmount(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Asset Description
                </label>
                <input
                  type="text"
                  value={assetDescription}
                  onChange={(e) => setAssetDescription(e.target.value)}
                  placeholder="2026 Isuzu NPR Refrigerated Truck"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setNewModalOpen(false)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#1D63ED] px-4 py-2 text-sm font-semibold text-white hover:bg-[#154ec4]"
                >
                  Create & Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
