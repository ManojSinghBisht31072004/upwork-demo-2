import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { SITE_CONFIG } from '../utils/config';

export function PrivacyPage() {
  useDocumentTitle('Privacy Policy');

  return (
    <div>
      <section className="bg-[#1D2742] text-white">
        <div className="max-w-[860px] mx-auto px-5 sm:px-8 py-16">
          <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
            Privacy
          </div>
          <h1 className="mt-3 font-display text-[36px] sm:text-[42px] font-extrabold tracking-[-0.025em] leading-tight text-white">
            Privacy Policy
          </h1>
          <p className="mt-4 text-[15.5px] text-[#C5CEE0]">
            Effective January 2026 · {SITE_CONFIG.appName}, {SITE_CONFIG.region}
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-[860px] mx-auto px-5 sm:px-8 space-y-8 text-[15.5px] leading-[1.7] text-[#3B465E]">
          <div>
            <h2 className="font-display text-[21px] font-bold text-[#141C30]">
              1. Information we collect
            </h2>
            <p className="mt-2">
              When you request a complimentary risk and benefits assessment,
              subscribe to owner updates, or apply for a career role, we collect
              only the contact details and property or application information
              you choose to submit.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[21px] font-bold text-[#141C30]">
              2. How we use your information
            </h2>
            <p className="mt-2">
              We use submitted information strictly to respond to owner
              inquiries, prepare requested assessments or management proposals,
              evaluate career applications, and deliver opted-in monthly owner
              updates. We never sell or rent your information to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[21px] font-bold text-[#141C30]">
              3. Confidentiality of property records
            </h2>
            <p className="mt-2">
              Financial statements, insurance summaries, WCB experience records,
              and operating metrics shared during assessments or due diligence
              are treated as strictly confidential and restricted to Popli
              leadership and authorized advisors.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[21px] font-bold text-[#141C30]">
              4. Contact our privacy officer
            </h2>
            <p className="mt-2">
              For questions, access requests, or data removal inquiries under
              Alberta PIPA and Canadian PIPEDA, contact{' '}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-semibold text-[#4C6753] underline underline-offset-4"
              >
                {SITE_CONFIG.contactEmail}
              </a>{' '}
              or call{' '}
              <a
                href={`tel:${SITE_CONFIG.contactPhone.replace(/[^0-9]/g, '')}`}
                className="font-semibold text-[#4C6753] underline underline-offset-4 tabular-nums"
              >
                {SITE_CONFIG.contactPhone}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
