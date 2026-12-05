import {
  CheckCircle2,
  Download,
  FileText,
  Mail,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '@/config';
import {
  COMPLIANCE_DOCUMENTATION_CHECKLIST,
  EDITABLE_CERTIFICATION_SLOTS,
  HSE_APPROACH_ITEMS,
  PROCUREMENT_CAPABILITIES,
  QUALITY_ASSURANCE_PILLARS,
} from '@/data/procurement';
import { DELIVERY_PROCESS } from '@/data/company';
import { useSEO } from '@/hooks/useSEO';
import { downloadCorporateDocument } from '@/utils/documentExport';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SectionHeading } from '@/components/SectionHeading';
import { SampleNotice } from '@/components/SampleNotice';
import { InquiryForm } from '@/components/InquiryForm';

export function ProcurementPage() {
  useSEO({
    title: 'Tender & Procurement',
    description:
      'Procurement readiness, delivery governance, quality assurance, health and safety approach, compliance documentation, and tender inquiries for NEXORA GROUP.',
    path: '/tender-procurement',
  });

  return (
    <div className="pt-16 lg:pt-20">
      {/* Header */}
      <section className="bg-navy-950 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'Tender & Procurement' }]}
            variant="light"
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="text-sm font-semibold text-steel-300 mb-3">
                Tender &amp; Procurement Readiness
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
                Structured for Commercial Contracts, RFPs, and Institutional Tenders
              </h1>
              <p className="mt-5 text-lg text-slate-300 leading-relaxed max-w-2xl">
                Designed to give procurement managers, bid committees, and project directors clear
                visibility into our capabilities, delivery governance, quality controls, and
                compliance readiness.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                type="button"
                onClick={() => downloadCorporateDocument('capability')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-navy-900 text-sm font-semibold hover:bg-slate-100 transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>Download Capability Statement</span>
              </button>
              <button
                type="button"
                onClick={() => downloadCorporateDocument('profile')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/30 text-white text-sm font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <FileText className="w-4 h-4" />
                <span>Download Company Profile</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Company Capabilities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Commercial Capabilities"
            title="Operational Capacity Built for Reliable Contract Execution"
            description="Clear accountability, commercial transparency, and scalable technical delivery tailored to competitive tender environments."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROCUREMENT_CAPABILITIES.map((cap, idx) => (
              <div key={cap.title} className="p-7 rounded-2xl border border-slate-200 bg-white">
                <p className="text-xs font-semibold text-steel-600 tabular-nums mb-2">
                  0{idx + 1}. Capability
                </p>
                <h2 className="font-display text-xl font-bold text-navy-900">{cap.title}</h2>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Delivery Approach + Quality Assurance */}
      <section className="py-20 bg-surface-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <SectionHeading
              eyebrow="Service Delivery Approach"
              title="Stage-Gate Contract Governance"
              description="Every commercial contract is managed through four measurable control phases so procurement teams have verifiable milestone evidence."
            />
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {DELIVERY_PROCESS.map((stage) => (
                <div
                  key={stage.step}
                  className="bg-white rounded-2xl border border-slate-200 p-6"
                >
                  <p className="font-display text-2xl font-bold text-steel-600 tabular-nums">
                    {stage.step}
                  </p>
                  <h3 className="mt-3 font-display text-base font-bold text-navy-900">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{stage.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-slate-200">
            {/* Quality Assurance */}
            <div className="lg:col-span-7 space-y-6">
              <SectionHeading
                eyebrow="Quality Assurance"
                title="Documented Verification at Every Project Gate"
              />
              <div className="space-y-4">
                {QUALITY_ASSURANCE_PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="bg-white rounded-xl border border-slate-200 p-6"
                  >
                    <h3 className="font-display text-lg font-bold text-navy-900">
                      {pillar.index}. {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Health & Safety Approach */}
            <div className="lg:col-span-5 bg-navy-900 text-white rounded-2xl p-8 flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center mb-5">
                  <ShieldCheck className="w-5 h-5 text-steel-300" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold text-steel-300">
                  Health, Safety &amp; Environment (HSE)
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white">
                  Proactive Safety Management on Every Site
                </h2>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  Protecting personnel, client staff, and the public is embedded into our project
                  planning and daily site leadership.
                </p>

                <ul className="mt-6 space-y-3.5 text-sm text-slate-200">
                  {HSE_APPROACH_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-steel-300 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-8 pt-5 border-t border-white/15 text-xs text-slate-400">
                Site-specific HSE plans are aligned with client facility rules prior to project
                mobilization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Documentation Matrix */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Compliance & Documentation"
            title="Vendor Onboarding & Pre-Qualification Pack"
            description="Standard documentation categories prepared to accelerate commercial supplier registration and tender compliance checks."
          />

          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-4 px-6">Documentation Category</th>
                    <th className="py-4 px-6">Procurement Availability (Editable)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {COMPLIANCE_DOCUMENTATION_CHECKLIST.map((row) => (
                    <tr key={row.document} className="bg-white">
                      <td className="py-4 px-6 font-semibold text-navy-900">{row.document}</td>
                      <td className="py-4 px-6 text-slate-600">{row.availability}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Editable Certifications Section (Strictly No Fabricated Claims) */}
      <section className="py-20 bg-surface-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Certifications & Accreditations"
            title="Editable Credential & Licensing Framework"
            description="No unverified certifications are claimed on this demonstration website. Use these structured slots to publish verified certificate numbers, issuing bodies, and expiry dates."
          />

          <SampleNotice
            className="mt-6 mb-10"
            text="Important Integrity Notice: Replace these editable placeholder entries in src/data/procurement.ts strictly with certifications, licenses, and registrations officially held by your legal entity."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDITABLE_CERTIFICATION_SLOTS.map((slot) => (
              <div key={slot.id} className="bg-white rounded-2xl border border-slate-200 p-6">
                <p className="text-xs font-semibold text-steel-600">{slot.standardCode}</p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-navy-900">
                  {slot.title}
                </h3>
                <p className="mt-2 text-xs font-medium text-slate-500">{slot.statusNote}</p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{slot.description}</p>
              </div>
            ))}
          </div>

          {/* Document Download Area */}
          <div className="mt-12 p-8 rounded-2xl bg-white border border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-steel-600">Procurement Resource Center</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-navy-900">
                Download Editable Corporate &amp; Capability Packs
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Download structured sample corporate summaries immediately. For production
                deployment, replace these exports with your signed PDF brochures inside{' '}
                <code className="font-mono text-slate-800">/public/docs/</code>.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <button
                type="button"
                onClick={() => downloadCorporateDocument('capability')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>Capability Statement</span>
              </button>
              <button
                type="button"
                onClick={() => downloadCorporateDocument('profile')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-300 text-navy-900 text-sm font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <FileText className="w-4 h-4" />
                <span>Company Profile</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Tender & Partnership Inquiry Form */}
      <section id="tender-inquiry" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <SectionHeading
                eyebrow="Tender & Partnership Desk"
                title="Invite NEXORA GROUP to Bid or Pre-Qualify"
                description="Send RFP invitations, vendor portal links, or strategic subcontracting inquiries directly to our commercial bidding desk."
              />

              <div className="p-6 rounded-2xl bg-surface-50 border border-slate-200 space-y-4">
                <div>
                  <p className="text-xs font-semibold text-slate-500">Dedicated Tender Email</p>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.tenderEmail}`}
                    className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-steel-600 transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-steel-600 shrink-0" />
                    <span>{SITE_CONFIG.contact.tenderEmail}</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <p className="text-xs font-semibold text-slate-500">Direct Commercial Line</p>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="mt-1 block text-sm font-semibold text-navy-900 hover:text-steel-600 tabular-nums"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <a
                    href={getWhatsAppUrl(
                      'Hello NEXORA GROUP Tender Desk, I would like to discuss a tender or vendor pre-qualification opportunity.',
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-steel-300" />
                    <span>Message Tender Desk on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <InquiryForm
                defaultType="tender"
                defaultService="Tender / RFP Pre-Qualification"
                hideTypeSelector
                heading="Tender & Partnership Inquiry Form"
                subheading="Include your RFP reference, submission deadline, and scope overview so our bid desk can respond promptly."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
