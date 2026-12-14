import { useState } from 'react';
import { CheckCircle2, Info, RotateCcw } from 'lucide-react';
import { DashboardLayout } from '../components/DashboardLayout';
import { useAppState } from '../context/AppStateContext';

export function SettingsPage() {
  const {
    connectors,
    updateConnectors,
    eligibilityRules,
    updateEligibilityRules,
    resetDemoData,
  } = useAppState();
  const [tab, setTab] = useState<'connectors' | 'rules' | 'roadmap' | 'workspace'>('connectors');

  const connectorItems = [
    {
      key: 'outlookIntake' as const,
      title: 'Microsoft Outlook Shared Mailbox Intake',
      endpoint: '/api/integrations/graph/outlook-intake',
      detail: 'Polls or subscribes to Graph webhook notifications for new broker submissions.',
    },
    {
      key: 'sharePointArchive' as const,
      title: 'SharePoint Document Library Sync',
      endpoint: '/api/integrations/graph/sharepoint-folders',
      detail: 'Creates standardized application folders and indexes attachment metadata.',
    },
    {
      key: 'teamsAlerts' as const,
      title: 'Microsoft Teams Operations Alerts',
      endpoint: '/api/integrations/teams/adaptive-cards',
      detail: 'Posts review reminders to #credit-ops when an application awaits approval.',
    },
    {
      key: 'powerAutomateReminders' as const,
      title: 'Power Automate Missing-Document Follow-Ups',
      endpoint: '/api/integrations/power-automate/reminders',
      detail: 'Prepares draft Outlook follow-up emails for staff sign-off.',
    },
    {
      key: 'copilotDraftNotes' as const,
      title: 'Copilot Structured Note Drafting',
      endpoint: '/api/integrations/copilot/draft-notes',
      detail: 'Generates editable application summaries from extracted metadata.',
    },
  ];

  return (
    <DashboardLayout
      title="Settings"
      subtitle="Prototype integration architecture, policy defaults, and demo workspace controls"
    >
      <div className="mb-6 flex items-center gap-6 border-b border-slate-200 overflow-x-auto">
        <button
          type="button"
          onClick={() => setTab('connectors')}
          className={`border-b-2 pb-3 text-sm font-semibold whitespace-nowrap cursor-pointer ${
            tab === 'connectors'
              ? 'border-[#1D63ED] text-[#1D63ED]'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Microsoft 365 Connectors
        </button>
        <button
          type="button"
          onClick={() => setTab('rules')}
          className={`border-b-2 pb-3 text-sm font-semibold whitespace-nowrap cursor-pointer ${
            tab === 'rules'
              ? 'border-[#1D63ED] text-[#1D63ED]'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Lender Policy Defaults
        </button>
        <button
          type="button"
          onClick={() => setTab('roadmap')}
          className={`border-b-2 pb-3 text-sm font-semibold whitespace-nowrap cursor-pointer ${
            tab === 'roadmap'
              ? 'border-[#1D63ED] text-[#1D63ED]'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Handover &amp; Copilot Roadmap
        </button>
        <button
          type="button"
          onClick={() => setTab('workspace')}
          className={`border-b-2 pb-3 text-sm font-semibold whitespace-nowrap cursor-pointer ${
            tab === 'workspace'
              ? 'border-[#1D63ED] text-[#1D63ED]'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Demo Workspace
        </button>
      </div>

      {tab === 'connectors' && (
        <div className="space-y-5 max-w-4xl">
          <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 flex items-start gap-3">
            <Info className="h-5 w-5 text-[#1D63ED] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              These switches demonstrate future backend API integration points for
              Microsoft Graph, SharePoint, Teams, Power Automate, and Copilot. No live
              tenant credentials or OAuth tokens are stored in this browser prototype.
            </p>
          </div>

          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {connectorItems.map((item) => (
              <label
                key={item.key}
                className="flex items-start justify-between gap-4 p-5 cursor-pointer hover:bg-slate-50/70"
              >
                <div>
                  <p className="text-sm font-bold text-[#0B1E3D]">{item.title}</p>
                  <p className="mt-1 text-xs text-slate-600">{item.detail}</p>
                  <p className="mt-1.5 font-mono text-[11px] text-slate-400">
                    Future API adapter: {item.endpoint}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={connectors[item.key]}
                  onChange={(e) =>
                    updateConnectors({
                      ...connectors,
                      [item.key]: e.target.checked,
                    })
                  }
                  className="mt-1 h-4 w-4 rounded accent-[#1D63ED] shrink-0"
                />
              </label>
            ))}
          </div>
        </div>
      )}

      {tab === 'rules' && (
        <div className="max-w-2xl rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <div>
            <h2 className="text-base font-bold text-[#0B1E3D]">
              Default Lender Matching Thresholds
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Changes apply immediately to the Lender Matching demonstration screen.
            </p>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Maximum LVR Percentage</span>
              <span className="font-mono tabular-nums">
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
              className="mt-2 w-full accent-[#1D63ED]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Minimum Trading Years Override</span>
              <span className="font-mono tabular-nums">
                {eligibilityRules.minimumTradingYearsOverride} years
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
              className="mt-2 w-full accent-[#1D63ED]"
            />
          </div>

          <label className="flex items-center justify-between gap-3 text-sm text-slate-700 cursor-pointer pt-2 border-t border-slate-100">
            <span>Require full document completeness for Strong Fit</span>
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
        </div>
      )}

      {tab === 'roadmap' && (
        <div className="space-y-6 max-w-4xl">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-base font-bold text-[#0B1E3D]">
              4-Week Delivery, Testing &amp; Handover Blueprint
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              Illustrative implementation schedule for deploying these workflows inside a
              client Microsoft 365 tenant.
            </p>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  week: 'Week 1 · Workflow Discovery',
                  items: [
                    'Walk through existing inbox, SharePoint, and CRM / ASP.NET intake path',
                    'Confirm document checklists per asset class & lender policy thresholds',
                    'Map what belongs in Power Automate vs. Copilot Studio prompts',
                  ],
                },
                {
                  week: 'Week 2 · Core Intake & Docs',
                  items: [
                    'Build Outlook shared-mailbox ingestion & SharePoint folder filing',
                    'Configure automated missing-document checklist & email draft triggers',
                    'Connect Teams notifications for analyst review queues',
                  ],
                },
                {
                  week: 'Week 3 · Lender Fit & Notes',
                  items: [
                    'Configure SharePoint/Dataverse lender criteria matrix',
                    'Build Copilot structured application note generation prompt',
                    'End-to-end UAT with sample asset finance applications',
                  ],
                },
                {
                  week: 'Week 4 · Handover & Training',
                  items: [
                    'Deliver flow architecture diagrams & prompt maintenance guide',
                    'Conduct live training session for finance operations staff',
                    'Present Phase 2 Copilot recommendations for operations',
                  ],
                },
              ].map((phase) => (
                <div
                  key={phase.week}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <h3 className="text-sm font-bold text-[#0B1E3D]">{phase.week}</h3>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700">
                    {phase.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-base font-bold text-[#0B1E3D]">
              Recommended Phase 2 Copilot Opportunities
            </h2>
            <ul className="mt-3 space-y-2.5 text-xs sm:text-sm text-slate-700">
              <li>
                <strong>Teams Policy Assistant:</strong> Copilot Studio Q&amp;A bot
                indexed on lender guidelines so brokers check LVR or asset age rules in
                seconds.
              </li>
              <li>
                <strong>Call &amp; Meeting Summaries:</strong> Automatic extraction of
                action items from Microsoft Teams / voice calls into application notes.
              </li>
              <li>
                <strong>Renewal &amp; Settlement Alerts:</strong> Automated reminders 90
                days prior to lease or balloon maturity dates.
              </li>
            </ul>
          </div>
        </div>
      )}

      {tab === 'workspace' && (
        <div className="max-w-2xl rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="text-base font-bold text-[#0B1E3D]">
            Reset Demonstration State
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            All edits to application statuses, uploaded demo files, notes, and rules
            are saved locally in your browser&apos;s storage. Resetting restores the
            original 8 sample applications.
          </p>
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Restore Original Demo Data</span>
          </button>
        </div>
      )}
    </DashboardLayout>
  );
}
