import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileCheck2,
  FileText,
  Landmark,
  Layers,
  Mail,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { DemoRequestModal } from '../components/DemoRequestModal';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { MicrosoftEcosystemDiagram } from '../components/MicrosoftEcosystemDiagram';
import { PublicFooter } from '../components/PublicFooter';
import { PublicHeader } from '../components/PublicHeader';

const CORE_BENEFITS = [
  {
    icon: Zap,
    title: 'Automate',
    subtitle: 'Emails & Follow-ups',
    description: 'Draft polite missing-document requests and intake acknowledgements.',
  },
  {
    icon: FileCheck2,
    title: 'Verify Documents',
    subtitle: 'Checklist Coverage',
    description: 'Cross-check bank statements, KYC IDs, and supplier quotes automatically.',
  },
  {
    icon: Layers,
    title: 'Find the Right',
    subtitle: 'Lender Faster',
    description: 'Screen deals against configurable policy criteria for indicative fit.',
  },
  {
    icon: FileText,
    title: 'Generate Notes',
    subtitle: 'Structured Summaries',
    description: 'Produce consistent credit summary notes ready for staff review.',
  },
];

const PLATFORM_FEATURES = [
  {
    title: 'Email automation & smart follow-ups',
    detail: 'Parse inbound broker and client submissions from Outlook into structured deals.',
  },
  {
    title: 'Document verification & checklists',
    detail: 'Dynamic checklists adapt to Heavy Equipment, Fleet, Medical, or CNC assets.',
  },
  {
    title: 'Lender eligibility matching',
    detail: 'Evaluate asset type, deal size, trading history, and deposit against policy rules.',
  },
  {
    title: 'Copilot-assisted application notes',
    detail: 'Editable structured deal summaries ready to copy into credit files.',
  },
  {
    title: 'Required document tracking',
    detail: 'Instant visibility into received, flagged, and missing files across every deal.',
  },
  {
    title: 'Workflow tracking & approvals',
    detail: 'Complete chronological audit trail keeping human staff in final control.',
  },
];

const WORKFLOW_STEPS = [
  {
    number: '01',
    icon: Mail,
    title: 'Receive Application',
    detail: 'Outlook email & PDF attachments captured into SharePoint.',
  },
  {
    number: '02',
    icon: FileCheck2,
    title: 'Verify Documents',
    detail: 'Checklist matched against asset type requirements.',
  },
  {
    number: '03',
    icon: Landmark,
    title: 'Match Suitable Lenders',
    detail: 'Indicative lender fit ranked by policy rules.',
  },
  {
    number: '04',
    icon: FileText,
    title: 'Generate Application Notes',
    detail: 'Structured summary drafted for analyst review.',
  },
  {
    number: '05',
    icon: ShieldCheck,
    title: 'Staff Review & Approval',
    detail: 'Operations team confirms final credit sign-off.',
  },
];

const OPERATIONAL_OUTCOMES = [
  {
    icon: Clock,
    title: 'Less Repetitive Work',
    detail: 'Eliminate manual email triage, file renaming, and repetitive checklist copying.',
  },
  {
    icon: Zap,
    title: 'Faster Application Processing',
    detail: 'Spot missing bank statements or quotes immediately instead of days later.',
  },
  {
    icon: ClipboardCheck,
    title: 'Consistent Documentation',
    detail: 'Every application receives standardized notes and verifiable SharePoint records.',
  },
  {
    icon: Users,
    title: 'Clear Pipeline Visibility',
    detail: 'Operations managers track awaiting review, missing docs, and approvals in one view.',
  },
];

export function HomePage() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FC] text-slate-900">
      <PublicHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#EDF3FC] via-[#F6F8FC] to-white pt-10 pb-14 lg:pt-14 lg:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1D63ED]">
                  <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Microsoft Copilot & Power Automate Workflow Concept</span>
                </div>

                <h1
                  className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1E3D] leading-[1.12] text-balance"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Automate Your Asset Finance Workflows with{' '}
                  <span className="text-[#1D63ED]">Copilot</span>
                </h1>

                <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed">
                  Reduce manual triage across incoming finance applications, document
                  checklists, and illustrative lender selection — while keeping your
                  operations specialists firmly in control of every decision.
                </p>

                <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                  <Link
                    to="/solutions"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1D63ED] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#154ec4] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Explore Solutions</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/dashboard"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0B1E3D] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Play className="h-4 w-4 text-[#1D63ED]" aria-hidden="true" />
                    <span>View Platform Demo</span>
                  </Link>
                </div>

                <p className="mt-5 text-xs text-slate-500">
                  Interactive frontend prototype · Simulated demonstration data · Built around Microsoft 365 &amp; Copilot workflows
                </p>
              </div>

              <div className="lg:col-span-6 space-y-3">
                <div className="relative h-64 sm:h-80 lg:h-full lg:min-h-[420px] overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1E3D] shadow-lg">
                  <ImageWithFallback
                    src="/images/hero-finance-office.jpg"
                    alt="Finance operations director reviewing commercial asset finance applications on a laptop in a modern office"
                    className="h-full w-full object-cover"
                    fallbackLabel="Asset Finance Operations Workspace"
                  />
                  <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#071426]/80 via-[#071426]/15 to-transparent" />

                  <div className="hidden sm:grid absolute bottom-4 left-4 right-4 grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/15 bg-[#0B1E3D]/90 backdrop-blur-sm px-4 py-3 text-white">
                      <p className="text-[11px] font-medium text-sky-300">
                        Checklist Status · Demo #AF-1024
                      </p>
                      <p className="mt-0.5 text-sm font-semibold">
                        3 of 4 Mandatory Docs Verified
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/15 bg-[#0B1E3D]/90 backdrop-blur-sm px-4 py-3 text-white">
                      <p className="text-[11px] font-medium text-sky-300">
                        Copilot Draft Action
                      </p>
                      <p className="mt-0.5 text-sm font-semibold">
                        Outlook Reminder Ready for Review
                      </p>
                    </div>
                  </div>
                </div>

                {/* Clean stacked summary cards on mobile so the photo remains unobstructed */}
                <div className="grid grid-cols-1 gap-2.5 sm:hidden">
                  <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                    <p className="text-[11px] font-semibold text-[#1D63ED]">
                      Checklist Status · Demo #AF-1024
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#0B1E3D]">
                      3 of 4 Mandatory Docs Verified
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                    <p className="text-[11px] font-semibold text-[#1D63ED]">
                      Copilot Draft Action
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#0B1E3D]">
                      Outlook Reminder Ready for Review
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Column Core Benefits Strip */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 shadow-sm">
              {CORE_BENEFITS.map((item) => (
                <div key={item.title} className="bg-white p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#1D63ED] shrink-0">
                      <item.icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-[#0B1E3D] leading-snug">
                        {item.title}
                      </h2>
                      <p className="text-xs font-medium text-slate-500">{item.subtitle}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Features + Microsoft Ecosystem Section */}
        <section id="features" className="bg-white py-16 lg:py-24 border-t border-slate-200/70">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold text-[#1D63ED]">
                  Smart Automation for Asset Finance
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1E3D] text-balance">
                  Key Features Built Around Your Existing Tools
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  See how Microsoft Outlook, SharePoint, Teams, Power Automate, and
                  Copilot could work together to prepare cleaner submissions without
                  replacing human judgement.
                </p>

                <ul className="mt-7 space-y-4">
                  {PLATFORM_FEATURES.map((feat) => (
                    <li key={feat.title} className="flex items-start gap-3">
                      <CheckCircle2
                        className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{feat.title}</p>
                        <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                          {feat.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to="/solutions"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0B1E3D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132d56] transition-colors"
                  >
                    <span>Explore All Solutions</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/how-it-works"
                    className="text-sm font-semibold text-[#1D63ED] hover:underline"
                  >
                    Read the 5-step workflow →
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <MicrosoftEcosystemDiagram />
              </div>
            </div>
          </div>
        </section>

        {/* Five-Step Process & Operational Outcomes (Dark Navy Band) */}
        <section className="bg-[#0B1E3D] py-16 lg:py-22 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-sky-300">
                  End-to-End Workflow Automation
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white text-balance">
                  From Inbound Email to Staff Approval in Five Steps
                </h2>
              </div>
              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>Inspect detailed flow</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* 5-step horizontal process */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {WORKFLOW_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-xl border border-white/15 bg-white/5 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1D63ED]/25 text-sky-300">
                        <step.icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-sky-300 tabular-nums">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="mt-4 text-sm font-bold text-white">{step.title}</h3>
                    <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Qualitative Benefits (no invented stats) */}
            <div className="mt-14 pt-12 border-t border-white/15">
              <div className="max-w-2xl">
                <h3 className="text-xl font-bold text-white">
                  Practical Operational Impact for Commercial Finance Teams
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Designed to assist analysts and brokers with cleaner intake and
                  consistent credit files — without making automated lending decisions.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {OPERATIONAL_OUTCOMES.map((outcome) => (
                  <div key={outcome.title} className="space-y-2">
                    <div className="flex items-center gap-2.5 text-sky-300">
                      <outcome.icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <h4 className="text-sm font-bold text-white">{outcome.title}</h4>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {outcome.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose AssetFlow Section */}
        <section id="about" className="bg-[#F6F8FC] py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-xs font-semibold text-[#1D63ED]">Why Choose AssetFlow</p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1E3D] text-balance">
                  Stronger Operations with Human Oversight at Every Step
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  Asset finance deals depend on accurate documentation, clear client
                  communication, and sound credit judgement. AssetFlow demonstrates how
                  automation handles repetitive assembly while your team owns approvals.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <Zap className="h-5 w-5 text-[#1D63ED]" aria-hidden="true" />
                    <h3 className="mt-3 text-sm font-bold text-[#0B1E3D]">
                      Less Repetitive Work
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      Pre-fill applicant summaries and draft follow-up emails instead of
                      starting from blank templates.
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <Landmark className="h-5 w-5 text-[#1D63ED]" aria-hidden="true" />
                    <h3 className="mt-3 text-sm font-bold text-[#0B1E3D]">
                      Clearer Lender Fit
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      Compare deal criteria against documented policy thresholds with
                      transparent match explanations.
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <ShieldCheck className="h-5 w-5 text-[#1D63ED]" aria-hidden="true" />
                    <h3 className="mt-3 text-sm font-bold text-[#0B1E3D]">
                      Consistent Credit Files
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      Keep required documents, notes, and staff actions auditable inside a
                      single workspace.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="h-full min-h-[300px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <ImageWithFallback
                    src="/images/why-choose-advisor.jpg"
                    alt="Asset finance operations specialist holding a tablet in a bright corporate office"
                    className="h-full w-full object-cover"
                    fallbackLabel="AssetFlow Operations Leadership"
                  />
                </div>
              </div>
            </div>

            {/* 3 Visual Outcome Cards */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <ImageWithFallback
                    src="/images/card-client-handshake.jpg"
                    alt="Finance specialists shaking hands across a modern conference table"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-base font-bold text-[#0B1E3D]">
                    Build Stronger Client Relationships
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    Respond faster to applicants and brokers with clear missing-document
                    checklists and timely status updates.
                  </p>
                  <Link
                    to="/dashboard/applications"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D63ED] hover:underline"
                  >
                    <span>Explore Applications Queue</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <ImageWithFallback
                    src="/images/card-business-growth.jpg"
                    alt="Commercial heavy equipment and fleet hub at morning light"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-base font-bold text-[#0B1E3D]">
                    Support Complex Asset Portfolios
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    Handle heavy machinery, commercial fleets, medical devices, and CNC
                    tooling with tailored document checklists.
                  </p>
                  <Link
                    to="/dashboard/lenders"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D63ED] hover:underline"
                  >
                    <span>Try Lender Matching Demo</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md">
                <div className="aspect-[4/3] overflow-hidden bg-[#0B1E3D]">
                  <ImageWithFallback
                    src="/images/compliance-shield.svg"
                    alt="Security and compliance governance shield illustration"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-base font-bold text-[#0B1E3D]">
                    Stay Compliant & Audit-Ready
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    Every simulated Copilot note, document flag, and staff approval is
                    recorded in a transparent activity timeline.
                  </p>
                  <Link
                    to="/dashboard/automation"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D63ED] hover:underline"
                  >
                    <span>Inspect Automation History</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Phase 2 Copilot Opportunities & Handover Readiness */}
            <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
                <div>
                  <p className="text-xs font-semibold text-[#1D63ED]">
                    Beyond Initial Automation · Handover &amp; Expansion
                  </p>
                  <h2 className="mt-1.5 text-2xl font-extrabold text-[#0B1E3D]">
                    Additional Copilot Opportunities for Finance Operations
                  </h2>
                </div>
                <Link
                  to="/dashboard/settings"
                  className="text-xs font-semibold text-[#1D63ED] hover:underline whitespace-nowrap"
                >
                  View Handover &amp; Roadmap in Demo →
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <h3 className="text-sm font-bold text-[#0B1E3D]">
                    Teams Lender Policy Q&amp;A
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    A Copilot Studio agent inside Microsoft Teams answering staff
                    questions on lender LVR limits and asset age policies.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <h3 className="text-sm font-bold text-[#0B1E3D]">
                    Call &amp; Meeting Note Capture
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    Summarize broker calls and Teams check-ins directly into structured
                    deal file updates for credit review.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <h3 className="text-sm font-bold text-[#0B1E3D]">
                    SharePoint &amp; Portal Sync
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    Bridge Outlook attachments, SharePoint libraries, and internal
                    ASP.NET / Azure workflows via Power Automate connectors.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <h3 className="text-sm font-bold text-[#0B1E3D]">
                    Playbooks &amp; Team Training
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    Delivered with clear step-by-step SOPs, prompt templates, and live
                    handover walkthroughs for operations staff.
                  </p>
                </div>
              </div>
            </div>

            {/* Final CTA Banner */}
            <div className="mt-12 rounded-2xl bg-gradient-to-r from-[#0B1E3D] via-[#133A73] to-[#1D63ED] p-6 sm:p-10 text-white shadow-md">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    Ready to Explore AssetFlow Operations?
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm text-blue-100 leading-relaxed">
                    Launch the interactive operations dashboard to review sample deals,
                    simulate document uploads, draft Outlook follow-up emails, edit
                    Copilot notes, and test lender eligibility rules.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
                  <Link
                    to="/dashboard"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#0B1E3D] hover:bg-blue-50 transition-colors whitespace-nowrap"
                  >
                    <span>Launch Platform Demo</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDemoModalOpen(true)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Request Walkthrough</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
      <DemoRequestModal open={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
    </div>
  );
}
