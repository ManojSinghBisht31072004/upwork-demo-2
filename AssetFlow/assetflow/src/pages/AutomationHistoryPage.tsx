import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Workflow } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../components/DashboardLayout';
import { useAppState } from '../context/AppStateContext';
import { POWER_AUTOMATE_FLOW_BLUEPRINTS } from '../data/automation';
import { AutomationStepType } from '../types';

export function AutomationHistoryPage() {
  const { automationHistory } = useAppState();
  const [viewTab, setViewTab] = useState<'log' | 'flows'>('log');
  const [channelFilter, setChannelFilter] = useState<string>('All');
  const [stepFilter, setStepFilter] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(
    automationHistory[0]?.id || null
  );

  const filteredHistory = useMemo(() => {
    return automationHistory.filter((item) => {
      if (channelFilter !== 'All' && item.channel !== channelFilter) return false;
      if (stepFilter !== 'All' && item.step !== stepFilter) return false;
      return true;
    });
  }, [automationHistory, channelFilter, stepFilter]);

  return (
    <DashboardLayout
      title="Automation History"
      subtitle="Simulated Microsoft 365 & Copilot workflow events across applications"
    >
      {/* Horizontal Sub-Tabs */}
      <div className="mb-5 flex items-center gap-6 border-b border-slate-200">
        <button
          type="button"
          onClick={() => setViewTab('log')}
          className={`border-b-2 pb-3 text-sm font-semibold cursor-pointer ${
            viewTab === 'log'
              ? 'border-[#1D63ED] text-[#1D63ED]'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Activity Log ({automationHistory.length})
        </button>
        <button
          type="button"
          onClick={() => setViewTab('flows')}
          className={`border-b-2 pb-3 text-sm font-semibold cursor-pointer ${
            viewTab === 'flows'
              ? 'border-[#1D63ED] text-[#1D63ED]'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Power Automate Blueprints ({POWER_AUTOMATE_FLOW_BLUEPRINTS.length})
        </button>
      </div>

      {viewTab === 'log' ? (
        <div className="space-y-4">
          {/* Filter controls */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-wrap items-center gap-3">
            <select
              aria-label="Filter by Microsoft 365 channel"
              value={channelFilter}
              onChange={(e) => setChannelFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
            >
              <option value="All">All Channels</option>
              <option value="Outlook">Outlook</option>
              <option value="SharePoint">SharePoint</option>
              <option value="Power Automate">Power Automate</option>
              <option value="Copilot">Copilot</option>
              <option value="Teams">Teams</option>
            </select>

            <select
              aria-label="Filter by workflow step"
              value={stepFilter}
              onChange={(e) => setStepFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
            >
              <option value="All">All Workflow Steps</option>
              {Object.values(AutomationStepType).map((step) => (
                <option key={step} value={step}>
                  {step}
                </option>
              ))}
            </select>

            {(channelFilter !== 'All' || stepFilter !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setChannelFilter('All');
                  setStepFilter('All');
                }}
                className="text-xs font-semibold text-[#1D63ED] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Mobile Activity Card List */}
          <div className="md:hidden divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white overflow-hidden">
            {filteredHistory.map((item) => {
              const isExpanded = expandedId === item.id;
              const statusStyle =
                item.status === 'Completed'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : item.status === 'Action Required'
                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                  : 'bg-blue-50 text-blue-700 border-blue-200';

              return (
                <div
                  key={item.id}
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  className="p-4 space-y-2 cursor-pointer hover:bg-slate-50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                      {item.timestamp} · {item.channel}
                    </span>
                    <span
                      className={`inline-block rounded-md border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${statusStyle}`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#0B1E3D]">{item.step}</p>
                  <p className="text-xs text-slate-700">{item.summary}</p>
                  <div className="flex items-center justify-between text-xs pt-1">
                    <Link
                      to={`/dashboard/applications/${item.applicationId}`}
                      onClick={(e) => e.stopPropagation()}
                      className="font-mono font-semibold text-[#1D63ED] hover:underline"
                    >
                      {item.applicationId} · {item.businessName}
                    </Link>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4 text-slate-500 shrink-0" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" />
                    )}
                  </div>
                  {isExpanded && (
                    <div className="mt-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-700 border border-slate-200">
                      <span className="font-semibold text-slate-900">Simulated Payload: </span>
                      {item.details}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop Activity Table */}
          <div className="hidden md:block rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-5">Timestamp</th>
                    <th className="py-3 px-4">Application</th>
                    <th className="py-3 px-4">Workflow Step</th>
                    <th className="py-3 px-4">Channel</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-5 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredHistory.map((item) => {
                    const isExpanded = expandedId === item.id;
                    const statusStyle =
                      item.status === 'Completed'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : item.status === 'Action Required'
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-blue-50 text-blue-700 border-blue-200';

                    return (
                      <>
                        <tr
                          key={item.id}
                          onClick={() => setExpandedId(isExpanded ? null : item.id)}
                          className="hover:bg-slate-50 cursor-pointer"
                        >
                          <td className="py-3.5 px-5 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                            {item.timestamp}
                          </td>
                          <td className="py-3.5 px-4">
                            <Link
                              to={`/dashboard/applications/${item.applicationId}`}
                              onClick={(e) => e.stopPropagation()}
                              className="font-mono text-xs font-semibold text-[#1D63ED] hover:underline"
                            >
                              {item.applicationId}
                            </Link>
                            <p className="text-xs text-slate-500 truncate max-w-[200px]">
                              {item.businessName}
                            </p>
                          </td>
                          <td className="py-3.5 px-4">
                            <p className="text-xs font-semibold text-slate-900">
                              {item.step}
                            </p>
                            <p className="text-xs text-slate-500 truncate max-w-xs">
                              {item.summary}
                            </p>
                          </td>
                          <td className="py-3.5 px-4 text-xs font-medium text-slate-700 whitespace-nowrap">
                            {item.channel}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-block rounded-md border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${statusStyle}`}
                            >
                              {item.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            <button
                              type="button"
                              aria-label="Toggle event details"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900"
                            >
                              {isExpanded ? (
                                <ChevronUp className="h-4 w-4" />
                              ) : (
                                <ChevronDown className="h-4 w-4" />
                              )}
                            </button>
                          </td>
                        </tr>
                        {isExpanded && (
                          <tr key={`${item.id}-detail`} className="bg-slate-50/70">
                            <td colSpan={6} className="px-5 py-3 text-xs text-slate-700">
                              <span className="font-semibold text-slate-900">
                                Simulated Event Payload:{' '}
                              </span>
                              {item.details}
                            </td>
                          </tr>
                        )}
                      </>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {POWER_AUTOMATE_FLOW_BLUEPRINTS.map((flow) => (
            <div
              key={flow.id}
              className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#1D63ED]">
                    {flow.id}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500">
                    {flow.cadence}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#1D63ED]">
                    <Workflow className="h-4 w-4" />
                  </div>
                  <h2 className="text-sm font-bold text-[#0B1E3D]">{flow.name}</h2>
                </div>
                <p className="mt-3 text-xs text-slate-500">
                  <strong className="text-slate-700">Trigger:</strong> {flow.trigger}
                </p>
                <ul className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-700">
                  {flow.actions.map((act) => (
                    <li key={act}>• {act}</li>
                  ))}
                </ul>
              </div>
              <p className="mt-4 text-[11px] text-slate-400">
                Conceptual Power Automate flow blueprint
              </p>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
