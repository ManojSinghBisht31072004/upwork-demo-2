import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DarkPacketCta } from '../components/ConsultationCtaBand';
import { SampleReportModal } from '../components/SampleReportModal';
import {
  REPORTING_CALENDAR_ROWS,
  ROLES_APPROVALS_ROWS,
  TRANSITION_PHASES,
} from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function TransitionProcessPage() {
  useDocumentTitle('Transition Process');
  const [sampleModal, setSampleModal] = useState<'monthly' | 'annual' | null>(
    null
  );

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1D2742] text-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
            Owner Services · Transition Process
          </div>
          <h1 className="mt-3 font-display text-[36px] sm:text-[46px] lg:text-[50px] font-extrabold tracking-[-0.025em] leading-[1.09] text-white max-w-3xl">
            From signed agreement to handover in about 90 days.
          </h1>
          <p className="mt-5 text-[16px] leading-[1.65] text-[#C5CEE0] max-w-2xl">
            A clear five-phase plan, a named owner contact from day one, and a
            reporting calendar you can plan around.
          </p>
        </div>
      </section>

      {/* How a Takeover Works */}
      <section className="bg-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#4C6753]">
              How a takeover works
            </div>
            <h2 className="mt-2.5 font-display text-[32px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#141C30]">
              From signed agreement to handover in about 90 days.
            </h2>
            <p className="mt-3 text-[15.5px] text-[#4E5970]">
              Five phases, one accountable team, and a named owner contact from
              day one.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {TRANSITION_PHASES.map((phase) => (
              <div
                key={phase.step}
                className="pt-5 border-t-2 border-[#1D2742]/80"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-[#1D2742] text-white text-[12px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                    {phase.step}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#4C6753]">
                    {phase.timing}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[17px] font-bold text-[#141C30]">
                  {phase.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#4E5970]">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl bg-[#1D2742] text-white px-6 py-5 text-[14.5px] leading-relaxed">
            <strong className="font-semibold text-white">Our aim:</strong>{' '}
            <span className="text-[#D6DCE9]">
              no interruption for your guests, and no staff member loses pay or
              benefits coverage during the switch.
            </span>
          </div>
        </div>
      </section>

      {/* Roles and Approvals */}
      <section className="bg-[#F4F5F7] py-20 border-y border-[#E3E6EC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#4C6753]">
              Roles and approvals
            </div>
            <h2 className="mt-2.5 font-display text-[32px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#141C30]">
              You set direction. We run the hotel and report back.
            </h2>
            <p className="mt-3 text-[15.5px] text-[#4E5970] leading-relaxed">
              You approve budgets and major decisions; Popli runs the property
              within them. Your hotel stays its own operating entity, with its
              own bank accounts, books and payroll.
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-[#E3E6EC] bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8F9FB] border-b border-[#E3E6EC] text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#5B657A]">
                    <th className="px-6 py-3.5">Area</th>
                    <th className="px-6 py-3.5">You, the owner</th>
                    <th className="px-6 py-3.5">Popli</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEFF4] text-[14px]">
                  {ROLES_APPROVALS_ROWS.map((row) => (
                    <tr key={row.area} className="hover:bg-[#FAFBFD]">
                      <td className="px-6 py-4 font-bold text-[#141C30] whitespace-nowrap">
                        {row.area}
                      </td>
                      <td className="px-6 py-4 text-[#3B465E]">{row.owner}</td>
                      <td className="px-6 py-4 text-[#3B465E]">{row.popli}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Reporting */}
      <section className="bg-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#4C6753]">
              Reporting
            </div>
            <h2 className="mt-2.5 font-display text-[32px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#141C30]">
              Clear numbers, on a calendar you can plan around.
            </h2>
            <p className="mt-3 text-[15.5px] text-[#4E5970]">
              A monthly report, a quarterly review with our leadership and a
              yearly budget cycle.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setSampleModal('monthly')}
                className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#4C6753] hover:text-[#1D2742] transition-colors cursor-pointer"
              >
                See a sample monthly report
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setSampleModal('annual')}
                className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#4C6753] hover:text-[#1D2742] transition-colors cursor-pointer"
              >
                See a sample annual report
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-[#E3E6EC] bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8F9FB] border-b border-[#E3E6EC] text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#5B657A]">
                    <th className="px-6 py-3.5">Report</th>
                    <th className="px-6 py-3.5">What is in it</th>
                    <th className="px-6 py-3.5">When</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEFF4] text-[14px]">
                  {REPORTING_CALENDAR_ROWS.map((row) => (
                    <tr key={row.report} className="hover:bg-[#FAFBFD]">
                      <td className="px-6 py-4 font-bold text-[#141C30] whitespace-nowrap">
                        {row.report}
                      </td>
                      <td className="px-6 py-4 text-[#3B465E]">
                        {row.contents}
                      </td>
                      <td className="px-6 py-4 text-[#3B465E] whitespace-nowrap tabular-nums">
                        {row.when}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <DarkPacketCta
        title="Ready to start the transition?"
        description="Book a consultation and we'll walk you through each phase for your hotel, or download the Owner Packet for the full plan."
      />

      <SampleReportModal
        reportType={sampleModal}
        onClose={() => setSampleModal(null)}
      />
    </div>
  );
}
