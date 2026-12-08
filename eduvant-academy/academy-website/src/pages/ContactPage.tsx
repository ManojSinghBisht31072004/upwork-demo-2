import { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { getWhatsAppUrl, SITE_CONFIG } from '@/src/config';
import { usePageMeta } from '@/src/hooks/usePageMeta';
import { EnquiryForm } from '@/src/components/EnquiryForm';
import { CampusMapSchematic } from '@/src/components/EditorialPlate';

export function ContactPage() {
  const [formTab, setFormTab] = useState<'admission' | 'counselling'>('admission');

  usePageMeta({
    title: 'Contact & Book Counselling – Eduvant Academy',
    description:
      'Visit Eduvant Academy, submit an admission enquiry, request a 1:1 counselling appointment, or message our admissions desk on WhatsApp.',
  });

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E4E0D8] bg-[#0F2342] py-14 text-[#FAF9F6] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-[#E6CFA0] uppercase">
            Admissions &amp; Campus Desk
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold [text-wrap:balance] sm:text-5xl">
            Contact Eduvant Academy
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Reach out for upcoming batch enquiries, diagnostic counselling appointments, or international university admission consultations.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#FAF9F6] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Contact Info + Map Placeholder */}
            <div className="space-y-8 lg:col-span-5">
              <div className="space-y-5 rounded-lg border border-[#E4E0D8] bg-white p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[#0F2342]">
                  Campus &amp; Contact Information
                </h2>

                <div className="space-y-4 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#9A742B]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#0F2342]">Campus Address (Sample)</p>
                      <p>{SITE_CONFIG.contact.addressLine1}</p>
                      <p className="text-slate-600">{SITE_CONFIG.contact.addressLine2}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#9A742B]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#0F2342]">Admissions Telephone</p>
                      <a href={SITE_CONFIG.contact.phoneHref} className="hover:underline">
                        {SITE_CONFIG.contact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#9A742B]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#0F2342]">Admissions Email</p>
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="break-all hover:underline"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#9A742B]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#0F2342]">Counselling Hours</p>
                      <p>{SITE_CONFIG.contact.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#E4E0D8] pt-5">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0F2342] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#18335E]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C59B43]" aria-hidden="true" />
                    <span>Message Admissions on WhatsApp</span>
                  </a>
                </div>
              </div>

              <CampusMapSchematic />
            </div>

            {/* Right Column: Switchable Enquiry / Counselling Forms */}
            <div className="lg:col-span-7">
              <div className="rounded-lg border border-[#E4E0D8] bg-white p-6 sm:p-8">
                <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#E4E0D8] pb-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-semibold tracking-widest text-[#9A742B] uppercase">
                      Online Request Desk
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-semibold text-[#0F2342]">
                      {formTab === 'admission'
                        ? 'Admission Enquiry Form'
                        : 'Counselling Appointment Request'}
                    </h2>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Choose form type"
                    className="inline-flex rounded-lg bg-[#F3F1EC] p-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={formTab === 'admission'}
                      onClick={() => setFormTab('admission')}
                      className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                        formTab === 'admission'
                          ? 'bg-[#0F2342] text-white'
                          : 'text-slate-700 hover:bg-white'
                      }`}
                    >
                      Admission Enquiry
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={formTab === 'counselling'}
                      onClick={() => setFormTab('counselling')}
                      className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                        formTab === 'counselling'
                          ? 'bg-[#0F2342] text-white'
                          : 'text-slate-700 hover:bg-white'
                      }`}
                    >
                      Book Counselling
                    </button>
                  </div>
                </div>

                <EnquiryForm key={formTab} mode={formTab} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
