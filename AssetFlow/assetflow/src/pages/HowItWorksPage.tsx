import { useState } from 'react';
import {
  ArrowRight,
  FileCheck2,
  FileText,
  Landmark,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { MicrosoftEcosystemDiagram } from '../components/MicrosoftEcosystemDiagram';
import { PublicFooter } from '../components/PublicFooter';
import { PublicHeader } from '../components/PublicHeader';

const STEPS = [
  {
    step: 1,
    icon: Mail,
    title: 'Receive Application via Outlook',
    microsoftTool: 'Microsoft Outlook + Power Automate',
    whatHappens:
      'A broker or business applicant emails an equipment finance request with attached quotes and bank statements to the shared intake inbox.',
    humanControl:
      'Staff can inspect the original email payload, reassign ownership, or manually add walk-in applications directly in AssetFlow.',
  },
  {
    step: 2,
    icon: FileCheck2,
    title: 'Verify Documents in SharePoint',
    microsoftTool: 'SharePoint Document Library + Checklist Rules',
    whatHappens:
      'Attachments are indexed into an application folder and cross-checked against the checklist required for that asset type (e.g. Heavy Equipment vs Medical).',
    humanControl:
      'Simulated checks only highlight coverage gaps; credit analysts explicitly mark documents as Verified or Flagged.',
  },
  {
    step: 3,
    icon: Landmark,
    title: 'Match Suitable Lenders',
    microsoftTool: 'Configurable Policy Table',
    whatHappens:
      'Deal size, trading years, annual turnover, and deposit percentage are compared against documented lender panel thresholds.',
    humanControl:
      'All results are labeled illustrative and subject to human credit assessment — never live lender API approvals.',
  },
  {
    step: 4,
    icon: FileText,
    title: 'Generate Structured Application Notes',
    microsoftTool: 'Copilot Draft Assistant',
    whatHappens:
      'Copilot drafts a consistent summary listing business background, asset specification, checklist completeness, and recommended next steps.',
    humanControl:
      'Analysts edit, refine, save, and copy the structured notes directly inside the Application Review workspace.',
  },
  {
    step: 5,
    icon: ShieldCheck,
    title: 'Staff Review & Approval',
    microsoftTool: 'Microsoft Teams + AssetFlow Console',
    whatHappens:
      'Teams notifications alert the assigned operations lead when a deal is ready for final sign-off or requires missing-document follow-up.',
    humanControl:
      'Final Approve, Request Documents, and Flag for Review decisions are always executed by authorized team members.',
  },
];

export function HowItWorksPage() {
  const [activeStep, setActiveStep] = useState(1);
  const current = STEPS.find((s) => s.step === activeStep) || STEPS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FC] text-slate-900">
      <PublicHeader />

      <main className="flex-1 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#1D63ED]">How AssetFlow Works</p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1E3D] text-balance">
              Five-Step Workflow with Clear Human Oversight
            </h1>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Walk through how an application moves from an inbound email to a
              structured credit file, and see where Microsoft 365 services support
              each stage.
            </p>
          </div>

          {/* Interactive 5-step selector */}
          <div className="mt-10 flex flex-wrap gap-2">
            {STEPS.map((s) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setActiveStep(s.step)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeStep === s.step
                    ? 'bg-[#0B1E3D] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="font-mono tabular-nums">0{s.step}.</span>
                <span>{s.title.split(' via ')[0].split(' in ')[0]}</span>
              </button>
            ))}
          </div>

          {/* Active Step Detail */}
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-7 sm:p-9">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1D63ED]">
                    <current.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#1D63ED]">
                      Step 0{current.step} · {current.microsoftTool}
                    </p>
                    <h2 className="text-xl font-bold text-[#0B1E3D]">{current.title}</h2>
                  </div>
                </div>

                <div className="mt-6 space-y-5">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Automated Assistance
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                      {current.whatHappens}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B1E3D]">
                      Human Review Boundary
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {current.humanControl}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1D63ED] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#154ec4] transition-colors"
                  >
                    <span>Try This in the Live Dashboard</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveStep((prev) => (prev < 5 ? prev + 1 : 1))}
                    className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Next Step →
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <MicrosoftEcosystemDiagram />
              </div>
            </div>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
