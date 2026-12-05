import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Settings,
  Users,
} from 'lucide-react';
import { SERVICES_DATA } from '@/data/services';
import { DELIVERY_PROCESS } from '@/data/company';
import { useSEO } from '@/hooks/useSEO';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SectionHeading } from '@/components/SectionHeading';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { CTABanner } from '@/components/CTABanner';

const SERVICE_ICONS = {
  Building2,
  Settings,
  Users,
  ClipboardCheck,
};

export function ServicesPage() {
  useSEO({
    title: 'Services',
    description:
      'Explore NEXORA GROUP commercial services: Project Management, Technical Services, Consulting Services, and end-to-end Project Delivery.',
    path: '/services',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: 'Commercial Project Delivery and Professional Services',
      provider: {
        '@type': 'Organization',
        name: 'NEXORA GROUP',
      },
    },
  });

  return (
    <div className="pt-16 lg:pt-20">
      {/* Header */}
      <section className="bg-navy-950 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} variant="light" />
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-steel-300 mb-3">Our Services</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              Comprehensive Solutions for Commercial Project Success
            </h1>
            <p className="mt-5 text-lg text-slate-300 leading-relaxed">
              Four structured service disciplines designed to give commercial clients schedule
              certainty, technical accuracy, and single-point delivery accountability.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Service Blocks */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {SERVICES_DATA.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconName];
            const isEven = idx % 2 === 1;

            return (
              <article
                key={service.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pb-16 border-b border-slate-200 last:pb-0 last:border-b-0"
              >
                <div
                  className={`lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200 min-h-[280px] ${
                    isEven ? 'lg:order-2' : ''
                  }`}
                >
                  <ResponsiveImage
                    src={service.heroImage}
                    alt={service.heroAlt}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div
                  className={`lg:col-span-7 flex flex-col justify-center ${
                    isEven ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-surface-100 text-navy-900 flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-semibold text-steel-600 tabular-nums">
                      {service.index}. Core Service Line
                    </span>
                  </div>

                  <h2 className="font-display text-3xl font-bold text-navy-900">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base text-slate-600 leading-relaxed">
                    {service.overview}
                  </p>

                  <div className="mt-6">
                    <h3 className="text-sm font-semibold text-navy-900 mb-3">
                      Key Deliverables
                    </h3>
                    <ul className="space-y-2.5 text-sm text-slate-700">
                      {service.deliverables.slice(0, 4).map((item) => (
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

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors whitespace-nowrap"
                    >
                      <span>Explore {service.shortTitle}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to={`/contact?type=quote&service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-steel-600 transition-colors whitespace-nowrap"
                    >
                      <span>Request a Proposal</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Delivery Approach Band */}
      <section className="py-20 bg-surface-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How We Deliver"
            title="Consistent Execution Across Every Service Line"
            description="Every engagement follows our documented four-stage governance cycle to maintain schedule discipline, quality verification, and commercial clarity."
          />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {DELIVERY_PROCESS.map((stage) => (
              <div key={stage.step} className="bg-white p-6 rounded-2xl border border-slate-200">
                <p className="font-display text-2xl font-bold text-steel-600 tabular-nums">
                  {stage.step}
                </p>
                <h3 className="mt-3 font-display text-lg font-bold text-navy-900">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Need a Tailored Commercial Service Package?"
        description="Tell us about your scope or tender requirements and our commercial desk will prepare a structured response."
        primaryLabel="Request a Quote"
        primaryTo="/contact?type=quote"
        secondaryLabel="Tender & Procurement"
        secondaryTo="/tender-procurement"
      />
    </div>
  );
}
