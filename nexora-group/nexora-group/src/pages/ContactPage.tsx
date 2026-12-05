import { useSearchParams } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '@/config';
import type { InquiryType } from '@/types';
import { useSEO } from '@/hooks/useSEO';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { InquiryForm } from '@/components/InquiryForm';
import { SampleNotice } from '@/components/SampleNotice';

function parseInquiryType(raw: string | null): InquiryType {
  if (raw === 'project' || raw === 'tender' || raw === 'quote') {
    return raw;
  }
  return 'quote';
}

export function ContactPage() {
  useSEO({
    title: 'Contact & Request a Quote',
    description:
      'Contact NEXORA GROUP to request a commercial quote, discuss a new project, or submit a tender inquiry. Direct phone, email, and WhatsApp channels available.',
    path: '/contact',
  });

  const [searchParams] = useSearchParams();
  const initialType = parseInquiryType(searchParams.get('type'));
  const initialService = searchParams.get('service') || '';

  return (
    <div className="pt-16 lg:pt-20">
      {/* Header */}
      <section className="bg-navy-950 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'Contact & Request a Quote' }]}
            variant="light"
          />
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-steel-300 mb-3">Contact NEXORA GROUP</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              Start a Commercial Conversation With Our Delivery Team
            </h1>
            <p className="mt-5 text-lg text-slate-300 leading-relaxed">
              Request a formal quote, schedule an initial project scoping call, or route an RFP
              invitation directly to our commercial desk.
            </p>
          </div>
        </div>
      </section>

      {/* Main Two-Column Contact & Lead Generation Section */}
      <section className="py-16 sm:py-20 bg-surface-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Form Column */}
            <div className="lg:col-span-7">
              <InquiryForm
                key={`${initialType}-${initialService}`}
                defaultType={initialType}
                defaultService={initialService}
                heading="Project & Proposal Inquiry"
                subheading="Select the inquiry path that matches your needs and share key scope details below."
              />
            </div>

            {/* Direct Contact Details Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold text-steel-600">Direct Commercial Channels</p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-navy-900">
                    Speak Directly With Our Office
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Prefer a direct conversation before submitting formal documentation? Reach our
                    commercial or tender desk using the sample channels below.
                  </p>
                </div>

                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-surface-100 text-navy-900 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Telephone</p>
                      <a
                        href={SITE_CONFIG.contact.phoneHref}
                        className="font-semibold text-navy-900 hover:text-steel-600 transition-colors tabular-nums"
                      >
                        {SITE_CONFIG.contact.phoneDisplay}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-surface-100 text-navy-900 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">General Inquiries</p>
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="font-semibold text-navy-900 hover:text-steel-600 transition-colors break-all"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                      <p className="text-xs text-slate-500 mt-1">
                        Tender Desk:{' '}
                        <a
                          href={`mailto:${SITE_CONFIG.contact.tenderEmail}`}
                          className="text-navy-900 hover:text-steel-600 font-medium break-all"
                        >
                          {SITE_CONFIG.contact.tenderEmail}
                        </a>
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-surface-100 text-navy-900 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Headquarters</p>
                      <p className="text-slate-700 leading-relaxed">
                        {SITE_CONFIG.contact.headquarters}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-surface-100 text-navy-900 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Business Hours</p>
                      <p className="text-slate-700">{SITE_CONFIG.contact.officeHours}</p>
                    </div>
                  </li>
                </ul>

                <div className="pt-4 border-t border-slate-200">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 w-full px-5 py-3 rounded-full bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-steel-300" />
                    <span>Message Us on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-7">
                <h3 className="font-display text-lg font-bold text-navy-900 mb-4">
                  What Happens Next
                </h3>
                <ol className="space-y-4 text-sm text-slate-600">
                  <li className="flex items-start gap-3">
                    <span className="font-display text-sm font-bold text-steel-600 tabular-nums">
                      01.
                    </span>
                    <span>
                      <strong className="text-navy-900">Scope Review:</strong> A commercial lead
                      reviews your project requirements, timeline, and service discipline.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-display text-sm font-bold text-steel-600 tabular-nums">
                      02.
                    </span>
                    <span>
                      <strong className="text-navy-900">Alignment Call:</strong> We schedule a
                      focused 20-minute scoping conversation or site review as required.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-display text-sm font-bold text-steel-600 tabular-nums">
                      03.
                    </span>
                    <span>
                      <strong className="text-navy-900">Structured Proposal:</strong> You receive a
                      clear execution outline, commercial structure, and milestone schedule.
                    </span>
                  </li>
                </ol>
              </div>

              <SampleNotice text="All contact details on this page are editable sample placeholders stored in src/config.ts. Update phone, email, WhatsApp, and office address before going live." />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
