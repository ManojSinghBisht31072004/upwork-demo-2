import { LightConsultationCta } from '../components/ConsultationCtaBand';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ResultsPage() {
  useDocumentTitle('Results');

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1D2742] text-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
            Results
          </div>
          <h1 className="mt-3 font-display text-[36px] sm:text-[46px] lg:text-[50px] font-extrabold tracking-[-0.025em] leading-[1.09] text-white max-w-3xl">
            Numbers owners can check.
          </h1>
          <p className="mt-5 text-[16px] leading-[1.65] text-[#C5CEE0] max-w-2xl">
            Real results from hotels our leadership has turned around,
            re-branded and opened. We add new results as each property completes
            a full year with Popli.
          </p>
        </div>
      </section>

      {/* Flagship Case Study */}
      <section className="bg-[#F4F5F7] py-20 border-b border-[#E3E6EC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#4C6753]">
              Results
            </div>
            <h2 className="mt-2.5 font-display text-[32px] sm:text-[38px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#141C30]">
              From receivership to market leader.
            </h2>
            <p className="mt-3.5 text-[15.5px] text-[#4E5970] leading-relaxed">
              Our leadership took a struggling hotel in Grande Prairie, Alberta,
              out of receivership, re-branded it, and opened a brand-new Delta
              Hotels by Marriott alongside it.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Phase 1 */}
            <div className="rounded-xl bg-white border border-[#E3E6EC] p-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5B657A]">
                Phase 1 · Turnaround in receivership · 12 months
              </div>
              <h3 className="mt-2 font-display text-[21px] font-extrabold text-[#141C30]">
                Stabilized a hotel in receivership
              </h3>
              <p className="mt-2 text-[14.5px] text-[#4E5970] leading-relaxed">
                Reset operations, pricing and staffing, and trained the
                management team at a sister property.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-lg bg-[#F4F5F7] p-4">
                  <div className="font-display text-[17px] font-extrabold text-[#141C30] tabular-nums">
                    35% → 55%
                  </div>
                  <div className="mt-1 text-[12px] text-[#5B657A]">
                    Occupancy
                  </div>
                </div>
                <div className="rounded-lg bg-[#F4F5F7] p-4">
                  <div className="font-display text-[17px] font-extrabold text-[#141C30] tabular-nums">
                    $76.92 → $93.79
                  </div>
                  <div className="mt-1 text-[12px] text-[#5B657A]">RevPAR</div>
                </div>
                <div className="rounded-lg bg-[#F4F5F7] p-4">
                  <div className="font-display text-[17px] font-extrabold text-[#141C30] tabular-nums">
                    38% → 47%
                  </div>
                  <div className="mt-1 text-[12px] text-[#5B657A]">
                    GOP margin
                  </div>
                </div>
              </div>
            </div>

            {/* Phase 2 */}
            <div className="rounded-xl bg-white border border-[#E3E6EC] p-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5B657A]">
                Phase 2 · Re-brand and new opening · 23 months
              </div>
              <h3 className="mt-2 font-display text-[21px] font-extrabold text-[#141C30]">
                Re-branded the hotel and opened a new Delta
              </h3>
              <p className="mt-2 text-[14.5px] text-[#4E5970] leading-relaxed">
                Led the full re-brand, then served as pre-opening GM alongside
                the project manager to open a new Delta Hotels by Marriott.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-lg bg-[#F4F5F7] p-4">
                  <div className="font-display text-[17px] font-extrabold text-[#141C30] tabular-nums">
                    55% → 69.3%
                  </div>
                  <div className="mt-1 text-[12px] text-[#5B657A]">
                    Occupancy
                  </div>
                </div>
                <div className="rounded-lg bg-[#F4F5F7] p-4">
                  <div className="font-display text-[17px] font-extrabold text-[#141C30] tabular-nums">
                    $93.79 → $108.02
                  </div>
                  <div className="mt-1 text-[12px] text-[#5B657A]">RevPAR</div>
                </div>
                <div className="rounded-lg bg-[#F4F5F7] p-4">
                  <div className="font-display text-[17px] font-extrabold text-[#141C30] tabular-nums">
                    32.7%
                  </div>
                  <div className="mt-1 text-[12px] text-[#5B657A] leading-snug">
                    Revenue share vs a fair share of 8.9%
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Summary Proof Strip */}
          <div className="mt-6 rounded-xl bg-[#1D2742] text-white px-7 py-8 grid grid-cols-1 md:grid-cols-3 gap-7">
            <div>
              <div className="font-display text-[28px] sm:text-[32px] font-extrabold text-[#C8DACB] tabular-nums">
                35% → 69%
              </div>
              <div className="mt-1 text-[13.5px] text-[#C5CEE0]">
                Occupancy, start to finish
              </div>
            </div>
            <div>
              <div className="font-display text-[28px] sm:text-[32px] font-extrabold text-[#C8DACB] tabular-nums">
                +40%
              </div>
              <div className="mt-1 text-[13.5px] text-[#C5CEE0]">
                RevPAR growth ($76.92 to $108.02)
              </div>
            </div>
            <div>
              <div className="font-display text-[28px] sm:text-[32px] font-extrabold text-[#C8DACB] tabular-nums">
                +9 pts
              </div>
              <div className="mt-1 text-[13.5px] text-[#C5CEE0]">
                GOP margin improvement
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More Results */}
      <section className="bg-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-[28px] sm:text-[32px] font-extrabold tracking-[-0.02em] text-[#141C30]">
            More results
          </h2>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-dashed border-[#C7CFD9] bg-[#FAFBFD] p-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5B657A]">
                Hotel · Publishing after Year 1 audit
              </div>
              <h3 className="mt-2 font-display text-[19px] font-bold text-[#141C30]">
                Next full-year hotel turnaround
              </h3>
              <p className="mt-2 text-[14.5px] text-[#4E5970] leading-relaxed">
                Before and after occupancy, RevPAR and GOP published once the
                first full year is complete and verified against prior-year
                statements.
              </p>
            </div>

            <div className="rounded-xl border border-dashed border-[#C7CFD9] bg-[#FAFBFD] p-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5B657A]">
                Renovation · Publishing upon completion
              </div>
              <h3 className="mt-2 font-display text-[19px] font-bold text-[#141C30]">
                PIP &amp; repositioning case study
              </h3>
              <p className="mt-2 text-[14.5px] text-[#4E5970] leading-relaxed">
                Full scope, budget versus actual cost variance, phasing strategy
                and time to completion.
              </p>
            </div>
          </div>
        </div>
      </section>

      <LightConsultationCta
        title="See what Popli could do for your hotel."
        description="Start with a complimentary risk and benefits assessment with benchmarking. No cost and no obligation."
      />
    </div>
  );
}
