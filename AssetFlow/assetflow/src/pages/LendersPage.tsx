import { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Info,
  SlidersHorizontal,
  XCircle,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { DashboardLayout } from '../components/DashboardLayout';
import { useAppState } from '../context/AppStateContext';
import { formatCurrency } from '../utils/formatters';
import { evaluateLendersForApplication } from '../utils/lenderEngine';

export function LendersPage() {
  const [searchParams] = useSearchParams();
  const { applications, lenders, eligibilityRules, updateEligibilityRules } =
    useAppState();

  const initialAppId = searchParams.get('app') || applications[0]?.id || 'AF-1024';
  const [selectedAppId, setSelectedAppId] = useState(initialAppId);

  const selectedApp =
    applications.find((a) => a.id === selectedAppId) || applications[0];

  const results = useMemo(() => {
    if (!selectedApp) return [];
    return evaluateLendersForApplication(selectedApp, lenders, eligibilityRules);
  }, [selectedApp, lenders, eligibilityRules]);

  return (
    <DashboardLayout
      title="Verification & Lender Matching"
      subtitle="Illustrative sample lender policy matching — subject to human credit review"
      tabs={[
        { label: 'Document Verification', to: '/dashboard/documents', active: false },
        { label: 'Lender Matching', to: '/dashboard/lenders', active: true },
      ]}
    >
      {/* Clear Boundary Notice */}
      <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50/80 p-4 flex items-start gap-3">
        <Info className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
          <span className="font-bold">Illustrative Recommendations Only:</span> Lenders
          and rate ranges shown below are fictional demonstration profiles. Results do
          not represent live lender API connections, formal pre-approvals, or credit
          underwriting decisions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Controls: Application Selector & Configurable Eligibility Rules */}
        <div className="lg:col-span-4 space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-bold text-[#0B1E3D]">Select Application</h2>
            <select
              aria-label="Select application for lender matching"
              value={selectedApp?.id || ''}
              onChange={(e) => setSelectedAppId(e.target.value)}
              className="mt-2.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
            >
              {applications.map((app) => (
                <option key={app.id} value={app.id}>
                  {app.id} — {app.businessName}
                </option>
              ))}
            </select>

            {selectedApp && (
              <dl className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs">
                <div className="flex justify-between">
                  <dt className="text-slate-500">Asset Type</dt>
                  <dd className="font-semibold text-slate-900">
                    {selectedApp.assetType}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Requested Amount</dt>
                  <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatCurrency(selectedApp.requestedAmount)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Years Trading</dt>
                  <dd className="font-medium text-slate-900 tabular-nums">
                    {selectedApp.yearsTrading} yrs
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Annual Turnover</dt>
                  <dd className="font-mono font-medium text-slate-900 tabular-nums">
                    {formatCurrency(selectedApp.annualRevenue)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Deposit Offered</dt>
                  <dd className="font-medium text-slate-900 tabular-nums">
                    {selectedApp.depositPercent}%
                  </dd>
                </div>
                <div className="pt-2">
                  <Link
                    to={`/dashboard/applications/${selectedApp.id}`}
                    className="text-xs font-semibold text-[#1D63ED] hover:underline"
                  >
                    Open Application Review →
                  </Link>
                </div>
              </dl>
            )}
          </div>

          {/* Configurable Eligibility Rules */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-[#1D63ED]" aria-hidden="true" />
              <h2 className="text-sm font-bold text-[#0B1E3D]">
                Configurable Policy Rules
              </h2>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <span>Maximum LVR Cap</span>
                <span className="font-mono font-bold tabular-nums">
                  {eligibilityRules.maxLvrPercent}%
                </span>
              </div>
              <input
                type="range"
                min={75}
                max={100}
                step={5}
                value={eligibilityRules.maxLvrPercent}
                onChange={(e) =>
                  updateEligibilityRules({
                    ...eligibilityRules,
                    maxLvrPercent: Number(e.target.value),
                  })
                }
                className="mt-1.5 w-full accent-[#1D63ED]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <span>Min Trading Years Floor</span>
                <span className="font-mono font-bold tabular-nums">
                  {eligibilityRules.minimumTradingYearsOverride} yrs
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={eligibilityRules.minimumTradingYearsOverride}
                onChange={(e) =>
                  updateEligibilityRules({
                    ...eligibilityRules,
                    minimumTradingYearsOverride: Number(e.target.value),
                  })
                }
                className="mt-1.5 w-full accent-[#1D63ED]"
              />
            </div>

            <label className="flex items-center justify-between gap-3 text-xs text-slate-700 cursor-pointer">
              <span>Require complete document checklist</span>
              <input
                type="checkbox"
                checked={eligibilityRules.strictDocumentCompleteness}
                onChange={(e) =>
                  updateEligibilityRules({
                    ...eligibilityRules,
                    strictDocumentCompleteness: e.target.checked,
                  })
                }
                className="h-4 w-4 rounded accent-[#1D63ED]"
              />
            </label>

            <label className="flex items-center justify-between gap-3 text-xs text-slate-700 cursor-pointer">
              <span>Prioritize faster turnaround lenders</span>
              <input
                type="checkbox"
                checked={eligibilityRules.prioritizeFastTurnaround}
                onChange={(e) =>
                  updateEligibilityRules({
                    ...eligibilityRules,
                    prioritizeFastTurnaround: e.target.checked,
                  })
                }
                className="h-4 w-4 rounded accent-[#1D63ED]"
              />
            </label>
          </div>
        </div>

        {/* Right: Sample Lender Evaluation Cards */}
        <div className="lg:col-span-8 space-y-4">
          {results.map(({ lender, suitability, matchedReasons, unmatchedReasons }) => {
            const badgeMeta =
              suitability === 'Strong Fit'
                ? {
                    classes: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
                    Icon: CheckCircle2,
                  }
                : suitability === 'Conditional Fit'
                ? {
                    classes: 'bg-amber-50 text-amber-800 border border-amber-200',
                    Icon: AlertCircle,
                  }
                : {
                    classes: 'bg-slate-100 text-slate-600 border border-slate-200',
                    Icon: XCircle,
                  };

            return (
              <div
                key={lender.id}
                className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-base font-bold text-[#0B1E3D]">
                        {lender.name}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold ${badgeMeta.classes}`}
                      >
                        <badgeMeta.Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{suitability}</span>
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">
                      {lender.shortDescription}
                    </p>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <p className="text-xs font-mono font-semibold text-slate-900 tabular-nums">
                      {formatCurrency(lender.minAmount)} – {formatCurrency(lender.maxAmount)}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {lender.indicativeRateRange}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 border-t border-slate-100 pt-3">
                  <span>
                    <strong className="text-slate-700">Assets:</strong>{' '}
                    {lender.supportedAssetTypes.join(', ')}
                  </span>
                  <span>
                    <strong className="text-slate-700">Turnaround:</strong>{' '}
                    {lender.turnaroundEstimate}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                      Matched Criteria
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                      {matchedReasons.map((r) => (
                        <li key={r} className="flex items-start gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Policy Exceptions / Unmatched
                    </p>
                    {unmatchedReasons.length === 0 ? (
                      <p className="mt-2 text-xs text-emerald-700 font-medium">
                        Meets all configured criteria for this sample application.
                      </p>
                    ) : (
                      <ul className="mt-2 space-y-1.5 text-xs text-amber-800">
                        {unmatchedReasons.map((u) => (
                          <li key={u} className="flex items-start gap-1.5">
                            <AlertCircle className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
                            <span>{u}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
