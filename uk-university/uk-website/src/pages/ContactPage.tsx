import { Mail, Phone, Clock } from 'lucide-react';
import { EnquiryForm } from '@/components/EnquiryForm';
import { SITE_CONFIG } from '@/config';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function ContactPage() {
  useDocumentTitle(
    'Contact & Book Consultation | Meridian Education',
    'Submit an enquiry or book a consultation with our India or China admissions desks for studying in the UK, USA, or Canada.',
  );

  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wide text-teal-700">
            Contact &amp; Consultation
          </p>
          <h1 className="mt-2 max-w-3xl text-balance font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Start a conversation with our admissions team
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Share your academic background and target intake below. Both students and parents are
            welcome to join the initial consultation call.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-display text-xl font-bold text-navy-900">
              Student Enquiry Form
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Complete the required fields below to schedule your 30-minute consultation.
            </p>
            <div className="mt-6">
              <EnquiryForm />
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="font-display text-lg font-bold text-navy-900">
                Direct Contact Details
              </h2>
              <div className="mt-5 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-navy-900">Admissions Email</p>
                    <a
                      href={`mailto:${SITE_CONFIG.contactEmail}`}
                      className="mt-0.5 block text-slate-700 hover:text-teal-700 break-all"
                    >
                      {SITE_CONFIG.contactEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-navy-900">India Counseling Desk</p>
                    <p className="mt-0.5 text-slate-700">{SITE_CONFIG.contactPhoneIndia}</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{SITE_CONFIG.officeHoursIndia}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-navy-900">China Counseling Desk</p>
                    <p className="mt-0.5 text-slate-700">{SITE_CONFIG.contactPhoneChina}</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{SITE_CONFIG.officeHoursChina}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-base font-bold text-navy-900">
                What to expect after you enquire
              </h3>
              <ol className="mt-4 space-y-3 text-sm text-slate-600">
                <li className="flex items-baseline gap-2.5">
                  <span className="font-display font-semibold tabular-nums text-teal-700">
                    01.
                  </span>
                  <span>
                    An advisor assigned to your country desk reviews your academic profile and
                    target destination.
                  </span>
                </li>
                <li className="flex items-baseline gap-2.5">
                  <span className="font-display font-semibold tabular-nums text-teal-700">
                    02.
                  </span>
                  <span>
                    You receive a proposed 30-minute video or phone consultation slot within one
                    business day.
                  </span>
                </li>
                <li className="flex items-baseline gap-2.5">
                  <span className="font-display font-semibold tabular-nums text-teal-700">
                    03.
                  </span>
                  <span>
                    After the call, we share a clear summary of suggested courses, prerequisites,
                    and upcoming intake dates.
                  </span>
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
