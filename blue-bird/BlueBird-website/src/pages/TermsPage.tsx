import { SITE_CONFIG } from '../config';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function TermsPage() {
  useDocumentTitle(
    'Terms & Conditions | Bluebird Windows & Maintenance Perth',
    'Service terms and booking confirmation policy for Bluebird Windows & Maintenance in Perth, Western Australia.',
  );

  return (
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="rounded-xl border border-[#C5D8DF]/80 bg-white p-6 sm:p-10 space-y-6">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#6F9FB5]">Legal Information</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#142B3B]">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-xs text-[#64717A]">
            {SITE_CONFIG.businessName} · {SITE_CONFIG.location}
          </p>
        </div>

        <div className="space-y-5 text-sm leading-relaxed text-[#64717A]">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#142B3B]">
              1. Quotations &amp; Scope
            </h2>
            <p className="mt-2">
              All quotations are prepared after reviewing your submitted property details and
              photos. Any significant differences discovered on arrival (such as additional storeys,
              restricted access, or severe bore-water etching) will be discussed with you before
              additional work proceeds.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-[#142B3B]">
              2. Owner-Approved Booking Policy
            </h2>
            <p className="mt-2">
              Submitting a quote request or selecting preferred dates does not automatically confirm
              an appointment. Bookings are confirmed only after you accept our quotation and the
              business owner approves and confirms your final appointment date and arrival window
              based on Perth suburb route scheduling.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-[#142B3B]">
              3. Site Access &amp; Safety
            </h2>
            <p className="mt-2">
              Clients are asked to ensure clear gate access, mains outdoor tap availability where
              pressure or pure-water cleaning is requested, and pets safely secured prior to
              arrival. Work may be paused or rescheduled if severe wind or storm conditions create
              an unsafe working environment.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-[#142B3B]">
              4. Rescheduling &amp; Cancellations
            </h2>
            <p className="mt-2">
              Please notify us as early as possible by calling {SITE_CONFIG.phoneDisplay} or emailing{' '}
              {SITE_CONFIG.email} if you need to reschedule or cancel a confirmed appointment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
