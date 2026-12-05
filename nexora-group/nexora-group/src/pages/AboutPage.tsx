import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Download, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '@/config';
import {
  COMPANY_VALUES,
  SAMPLE_COMPANY_METRICS,
  SAMPLE_LEADERSHIP_TEAM,
} from '@/data/company';
import { SERVICES_DATA } from '@/data/services';
import { useSEO } from '@/hooks/useSEO';
import { downloadCorporateDocument } from '@/utils/documentExport';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SectionHeading } from '@/components/SectionHeading';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { SampleNotice } from '@/components/SampleNotice';
import { CTABanner } from '@/components/CTABanner';

export function AboutPage() {
  useSEO({
    title: 'About Us',
    description:
      'Learn about NEXORA GROUP, our mission, core values, leadership structure, project delivery capabilities, and commitment to quality and safety.',
    path: '/about',
  });

  return (
    <div className="pt-16 lg:pt-20">
      {/* Page Hero */}
      <section className="bg-navy-950 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} variant="light" />
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-steel-300 mb-3">About NEXORA GROUP</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              Engineering Excellence. Building a Better Tomorrow.
            </h1>
            <p className="mt-5 text-lg text-slate-300 leading-relaxed">
              NEXORA GROUP is a professional services and commercial project delivery partner built
              around clear governance, practical technical depth, and long-term client trust.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
              <SectionHeading
                eyebrow="Company Overview"
                title="A Structured Partner for High-Consequence Commercial Projects"
              />
              <p className="text-base text-slate-600 leading-relaxed">
                Commercial and institutional projects demand more than technical capability—they
                require dependable planning, proactive risk management, and transparent
                communication across every stakeholder group.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                NEXORA GROUP aligns project management, technical advisory, consulting, and turnkey
                execution under one disciplined operating model. This structure enables clients and
                procurement managers to work with a single accountable organization from early
                scoping through operational handover.
              </p>

              <div className="pt-2 grid grid-cols-3 gap-6 border-t border-slate-200">
                {SAMPLE_COMPANY_METRICS.map((metric) => (
                  <div key={metric.label} className="pt-4">
                    <p className="font-display text-3xl font-bold text-navy-900 tabular-nums">
                      {metric.value}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-slate-800 mt-1">
                      {metric.label}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{metric.sampleNote}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 min-h-[340px]">
              <ResponsiveImage
                src={SITE_CONFIG.images.about}
                alt="Project directors reviewing technical drawings on a modern construction site"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Core Values */}
      <section className="py-20 bg-surface-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Mission & Values"
                title="Our Mission Is Built on Measurable Delivery"
                description="To help commercial and public-sector clients plan, manage, and deliver critical projects safely, transparently, and to enduring standards of quality."
              />
              <div className="mt-8 p-6 rounded-2xl bg-navy-900 text-white">
                <p className="text-xs font-semibold text-steel-300">Corporate Commitment</p>
                <p className="mt-2 font-display text-xl font-bold leading-snug">
                  “{SITE_CONFIG.tagline}”
                </p>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  Every milestone schedule, safety inspection, and commercial report is managed with
                  the rigor required to earn repeat commercial trust.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {COMPANY_VALUES.map((value, idx) => (
                <div
                  key={value.title}
                  className="bg-white rounded-2xl border border-slate-200 p-6"
                >
                  <p className="text-xs font-semibold text-steel-600 tabular-nums mb-2">
                    0{idx + 1}. Core Value
                  </p>
                  <h3 className="font-display text-lg font-bold text-navy-900">{value.title}</h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Capabilities + Quality & Safety */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 p-8 rounded-2xl border border-slate-200 bg-white">
              <SectionHeading
                eyebrow="Experience & Capabilities"
                title="Integrated Capabilities Across the Project Lifecycle"
              />
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                Our teams combine commercial governance with field-tested technical capability.
                Whether engaged for a standalone advisory review or turnkey delivery, we scale our
                methodology to match project risk and procurement obligations.
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SERVICES_DATA.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="p-4 rounded-xl bg-surface-50 border border-slate-200 hover:border-navy-700/40 transition-colors"
                  >
                    <p className="font-display text-sm font-bold text-navy-900">
                      {service.index}. {service.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {service.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 p-8 rounded-2xl bg-surface-50 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-navy-900 text-white flex items-center justify-center mb-5">
                  <ShieldCheck className="w-5 h-5 text-steel-300" aria-hidden="true" />
                </div>
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Quality &amp; Safety Commitment
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  We treat quality assurance and workplace safety as operational prerequisites—not
                  end-of-project paperwork. Every assignment incorporates documented hold points,
                  hazard reviews, and verifiable closeout packs.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  {[
                    'Documented Project Quality Plans and inspection checklists',
                    'Pre-mobilization risk assessments and active site HSE reviews',
                    'Traceable submittals, testing records, and handover documentation',
                    'Editable accreditation framework ready for verified credentials',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-steel-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200">
                <Link
                  to="/tender-procurement"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-steel-600 transition-colors"
                >
                  <span>Explore Tender &amp; Procurement Standards</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team (Editable Sample Profiles) */}
      <section className="py-20 bg-surface-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Leadership Team"
            title="Experienced Commercial and Technical Leadership"
            description="Sample executive leadership profiles structured for easy customization with your company's actual directors and key personnel."
          />

          <SampleNotice
            className="mt-6 mb-10"
            text="All team names, roles, and biographies below are editable sample profiles. Replace them in src/data/company.ts with verified leadership profiles."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SAMPLE_LEADERSHIP_TEAM.map((leader) => (
              <article
                key={leader.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-xl bg-navy-900 text-white font-display text-lg font-bold flex items-center justify-center mb-5">
                    {leader.initials}
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy-900">{leader.name}</h3>
                  <p className="text-xs font-semibold text-steel-600 mt-1">{leader.role}</p>
                  <p className="text-xs text-slate-500 mt-1">{leader.specialty}</p>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">{leader.bio}</p>
                </div>
                <p className="mt-5 pt-4 border-t border-slate-100 text-xs font-medium text-slate-500">
                  {leader.experienceNote}
                </p>
              </article>
            ))}
          </div>

          {/* Company Profile Download Bar */}
          <div className="mt-14 p-8 rounded-2xl bg-white border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-steel-600">Corporate Documentation</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-navy-900">
                Download the NEXORA GROUP Sample Company Profile
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Download an editable company overview summary outlining core service lines,
                governance commitments, and procurement contact details.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => downloadCorporateDocument('profile')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>Download Company Profile</span>
              </button>
              <Link
                to="/contact?type=project"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-300 text-navy-900 text-sm font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <span>Speak with Leadership</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
