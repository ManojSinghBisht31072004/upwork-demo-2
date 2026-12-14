import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  FileText,
  Landmark,
  Mail,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { DemoRequestModal } from '../components/DemoRequestModal';
import { PublicFooter } from '../components/PublicFooter';
import { PublicHeader } from '../components/PublicHeader';

const SOLUTIONS = [
  {
    id: 'email-automation',
    icon: Mail,
    title: 'Email Intake & Follow-Up Automation',
    subtitle: 'Microsoft Outlook + Power Automate Concept',
    summary:
      'Monitors shared application mailboxes, extracts key deal parameters into structured records, and prepares missing-document reminder drafts for staff approval.',
    capabilities: [
      'Automatic extraction of applicant, ABN, supplier, and requested amount',
      'Standardized SharePoint folder creation per application ID',
      'Polite, customizable follow-up drafts when required PDFs are missing',
    ],
    demoLink: '/dashboard/automation',
    demoLabel: 'View Automation Log',
  },
  {
    id: 'document-verification',
    icon: FileCheck2,
    title: 'Document Checklist & Verification Workspace',
    subtitle: 'SharePoint Document Library + Checklist Rules',
    summary:
      'Matches incoming attachments against asset-specific compliance checklists so analysts immediately see what is verified, pending review, flagged, or missing.',
    capabilities: [
      'Dynamic required checklists by asset category (Heavy Plant, Fleet, Medical, CNC)',
      'Clear distinction between simulated initial checks and staff sign-off',
      'One-click flag for manual review and missing document requests',
    ],
    demoLink: '/dashboard/documents',
    demoLabel: 'Open Document Verification',
  },
  {
    id: 'lender-matching',
    icon: Landmark,
    title: 'Configurable Lender Eligibility Matching',
    subtitle: 'Policy Matrix + Illustrative Ranking',
    summary:
      'Evaluates deal size, years trading, turnover, deposit LVR, and asset class against internal lender policy criteria — surfacing clear match and mismatch reasons.',
    capabilities: [
      'Transparent pass/fail criteria breakdown per lender',
      'Configurable policy rules (minimum trading years, max LVR, strict docs)',
      'Explicitly illustrative recommendations subject to human credit review',
    ],
    demoLink: '/dashboard/lenders',
    demoLabel: 'Try Lender Matching',
  },
  {
    id: 'application-notes',
    icon: FileText,
    title: 'Copilot-Style Application Notes & Review',
    subtitle: 'Structured Credit File Preparation',
    summary:
      'Assembles applicant profile, asset details, checklist gaps, and next steps into clean, editable notes ready to copy into credit systems or lender portals.',
    capabilities: [
      'Structured note generation directly from application fields',
      'Full analyst editing with local save and one-click clipboard copy',
      'Chronological activity log recording every human and automated event',
    ],
    demoLink: '/dashboard/applications/AF-1024',
    demoLabel: 'Inspect Sample Review',
  },
];

export function SolutionsPage() {
  const [selectedId, setSelectedId] = useState(SOLUTIONS[0].id);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const active = SOLUTIONS.find((s) => s.id === selectedId) || SOLUTIONS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FC] text-slate-900">
      <PublicHeader />

      <main className="flex-1 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#1D63ED]">AssetFlow Solutions</p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1E3D] text-balance">
              Focused Automation Modules for Asset Finance Operations
            </h1>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Explore each capability in our demonstration architecture and jump directly
              into the corresponding interactive dashboard screen.
            </p>
          </div>

          {/* Interactive Module Selector */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-3">
              {SOLUTIONS.map((sol) => {
                const isSelected = sol.id === selectedId;
                return (
                  <button
                    key={sol.id}
                    type="button"
                    onClick={() => setSelectedId(sol.id)}
                    className={`w-full text-left rounded-xl border p-5 transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#1D63ED] bg-white shadow-sm ring-1 ring-[#1D63ED]/20'
                        : 'border-slate-200 bg-white/70 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg shrink-0 ${
                          isSelected
                            ? 'bg-[#1D63ED] text-white'
                            : 'bg-blue-50 text-[#1D63ED]'
                        }`}
                      >
                        <sol.icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h2 className="text-sm font-bold text-[#0B1E3D]">{sol.title}</h2>
                        <p className="mt-0.5 text-xs text-slate-500">{sol.subtitle}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#1D63ED]">
                      <active.icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#1D63ED]">
                        {active.subtitle}
                      </p>
                      <h2 className="text-xl sm:text-2xl font-bold text-[#0B1E3D]">
                        {active.title}
                      </h2>
                    </div>
                  </div>

                  <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {active.summary}
                  </p>

                  <h3 className="mt-7 text-xs font-bold uppercase tracking-wider text-slate-500">
                    What This Module Demonstrates
                  </h3>
                  <ul className="mt-3 space-y-3">
                    {active.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2
                          className="h-4 w-4 text-emerald-600 shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <Link
                    to={active.demoLink}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1D63ED] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#154ec4] transition-colors"
                  >
                    <span>{active.demoLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDemoModalOpen(true)}
                    className="text-sm font-semibold text-slate-700 hover:text-[#1D63ED]"
                  >
                    Request Architecture Walkthrough →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <PublicFooter />
      <DemoRequestModal open={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
    </div>
  );
}
