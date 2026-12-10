import { DarkPacketCta } from '../components/ConsultationCtaBand';
import { FEE_SCHEDULE_ROWS, SERVICE_COVERAGE_ROWS } from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ServicesAndFeesPage() {
  useDocumentTitle('Services and Fees');

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1D2742] text-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
            Owner Services · Services and Fees
          </div>
          <h1 className="mt-3 font-display text-[36px] sm:text-[46px] lg:text-[50px] font-extrabold tracking-[-0.025em] leading-[1.09] text-white max-w-3xl">
            Every service and every fee, in writing.
          </h1>
          <p className="mt-5 text-[16px] leading-[1.65] text-[#C5CEE0] max-w-2xl">
            A 2% base fee, four named shared-service fees, and no commissions on
            insurance or vendors. Download the Owner Packet for the full detail.
          </p>
        </div>
      </section>

      {/* What each fee covers */}
      <section className="bg-white py-20 border-b border-[#E3E6EC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#4C6753]">
              Services
            </div>
            <h2 className="mt-2.5 font-display text-[32px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#141C30]">
              What each fee covers.
            </h2>
            <p className="mt-3 text-[15.5px] text-[#4E5970] leading-relaxed">
              The 2% base fee covers day-to-day operations and revenue
              management. Accounting, HR, risk management and technology are
              shared services, each with its own set fee.
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-[#E3E6EC] bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8F9FB] border-b border-[#E3E6EC] text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#5B657A]">
                    <th className="px-6 py-3.5">Service</th>
                    <th className="px-6 py-3.5">What it covers</th>
                    <th className="px-6 py-3.5">Charged under</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEFF4] text-[14px]">
                  {SERVICE_COVERAGE_ROWS.map((row) => (
                    <tr key={row.service} className="hover:bg-[#FAFBFD]">
                      <td className="px-6 py-4 font-bold text-[#141C30] whitespace-nowrap">
                        {row.service}
                      </td>
                      <td className="px-6 py-4 text-[#3B465E]">{row.covers}</td>
                      <td className="px-6 py-4 text-[#3B465E]">
                        {row.chargedUnder}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* How we're paid */}
      <section className="bg-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#4C6753]">
              How we&apos;re paid
            </div>
            <h2 className="mt-2.5 font-display text-[32px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#141C30]">
              Every fee in writing, before you sign.
            </h2>
            <p className="mt-3 text-[15.5px] text-[#4E5970] leading-relaxed">
              Every fee connected to your hotel is listed here. Nothing is
              charged that is not on this schedule or approved by you in
              writing.
            </p>
          </div>

          {/* Shared services dark navy callout */}
          <div className="mt-8 rounded-xl bg-[#1D2742] text-white p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
                Shared services
              </div>
              <h3 className="mt-2 font-display text-[22px] sm:text-[24px] font-extrabold leading-snug text-white">
                Big-portfolio buying power, at a set price.
              </h3>
            </div>
            <div className="lg:col-span-7 text-[14.5px] leading-[1.65] text-[#D6DCE9]">
              Many management companies quote a base fee, then add open-ended
              charges and hidden markups. Popli charges a 2% base fee, with
              revenue management included, plus four named shared-service fees
              for accounting, HR, risk management and technology. Run centrally
              for all our hotels, they let us control costs, reduce fraud and
              buy as a collective.
            </div>
          </div>

          {/* Complete Fee Schedule Table */}
          <div className="mt-6 rounded-xl border border-[#E3E6EC] bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8F9FB] border-b border-[#E3E6EC] text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#5B657A]">
                    <th className="px-6 py-3.5">Item</th>
                    <th className="px-6 py-3.5">Basis</th>
                    <th className="px-6 py-3.5">Amount</th>
                    <th className="px-6 py-3.5">Paid by</th>
                    <th className="px-6 py-3.5">When</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEFF4] text-[14px] tabular-nums">
                  {FEE_SCHEDULE_ROWS.map((row) => (
                    <tr key={row.item} className="hover:bg-[#FAFBFD]">
                      <td className="px-6 py-4 font-bold text-[#141C30] whitespace-nowrap">
                        {row.item}
                      </td>
                      <td className="px-6 py-4 text-[#3B465E]">{row.basis}</td>
                      <td className="px-6 py-4 font-semibold text-[#141C30] whitespace-nowrap">
                        {row.amount}
                      </td>
                      <td className="px-6 py-4 text-[#3B465E] whitespace-nowrap">
                        {row.paidBy}
                      </td>
                      <td className="px-6 py-4 text-[#3B465E] whitespace-nowrap">
                        {row.when}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Note: no hidden commissions */}
          <div className="mt-6 rounded-xl border border-[#556F5B]/65 bg-white p-6 sm:p-7">
            <h3 className="font-display text-[17px] font-bold text-[#141C30]">
              Note: no hidden commissions
            </h3>
            <p className="mt-2 text-[14.5px] leading-[1.65] text-[#3B465E]">
              Popli takes{' '}
              <strong className="font-semibold text-[#141C30]">
                no commission on insurance
              </strong>{' '}
              and{' '}
              <strong className="font-semibold text-[#141C30]">
                no commissions, rebates or referral fees from vendors
              </strong>
              . Any volume savings go to your hotel. The only commission
              connected to your hotel is on group benefits: our benefits partner
              is paid by the carrier, at a disclosed standard rate shown on
              every annual renewal.
            </p>
          </div>

          <p className="mt-4 text-[13px] text-[#5B657A]">
            Termination terms, notice periods and any fees on exit are set out
            in the management agreement.
          </p>
        </div>
      </section>

      <DarkPacketCta
        title="Get the Owner Packet."
        description="Our services, every fee, the transition plan, roles and approvals, reporting calendar and how to get started, in one document."
      />
    </div>
  );
}
