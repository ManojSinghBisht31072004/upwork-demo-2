import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  HeartPulse,
  Landmark,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { INDUSTRIES_DATA } from '@/data/industries';
import { useSEO } from '@/hooks/useSEO';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { SampleNotice } from '@/components/SampleNotice';
import { CTABanner } from '@/components/CTABanner';

const INDUSTRY_ICONS = {
  Building2,
  Factory,
  HeartPulse,
  Landmark,
  Truck,
  ShieldCheck,
};

export function IndustriesPage() {
  useSEO({
    title: 'Industries We Serve',
    description:
      'Discover how NEXORA GROUP supports commercial construction, industrial operations, healthcare facilities, civil infrastructure, logistics, and public sector organizations.',
    path: '/industries',
  });

  return (
    <div className="pt-16 lg:pt-20">
      {/* Header */}
      <section className="bg-navy-950 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'Industries' }]}
            variant="light"
          />
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-steel-300 mb-3">Industries We Serve</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              Sector-Aware Delivery Across Commercial &amp; Public Environments
            </h1>
            <p className="mt-5 text-lg text-slate-300 leading-relaxed">
              Our governance, quality assurance, and delivery models adapt cleanly to the safety,
              compliance, and operational realities of each client sector.
            </p>
          </div>
        </div>
      </section>

      {/* Sector Profiles */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SampleNotice
            className="mb-12"
            text="Editable Industry Sectors: Customize or narrow these six sample industry categories in src/data/industries.ts to match your organization's target commercial markets."
          />

          <div className="space-y-14">
            {INDUSTRIES_DATA.map((industry, idx) => {
              const Icon = INDUSTRY_ICONS[industry.iconName];
              const reverse = idx % 2 === 1;

              return (
                <article
                  key={industry.id}
                  id={industry.id}
                  className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pb-14 border-b border-slate-200 last:pb-0 last:border-b-0"
                >
                  <div
                    className={`lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200 min-h-[260px] ${
                      reverse ? 'lg:order-2' : ''
                    }`}
                  >
                    <ResponsiveImage
                      src={industry.image}
                      alt={industry.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div
                    className={`lg:col-span-7 flex flex-col justify-center ${
                      reverse ? 'lg:order-1' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-surface-100 text-navy-900 flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <p className="text-xs font-semibold text-steel-600">
                        0{idx + 1}. Target Sector
                      </p>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
                      {industry.name}
                    </h2>
                    <p className="mt-3 text-base text-slate-600 leading-relaxed">
                      {industry.description}
                    </p>

                    <div className="mt-6">
                      <h3 className="text-sm font-semibold text-navy-900 mb-3">
                        Typical Engagements
                      </h3>
                      <ul className="space-y-2 text-sm text-slate-700">
                        {industry.typicalEngagements.map((item) => (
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

                    <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                      <p className="text-xs font-medium text-slate-500">
                        <span className="font-semibold text-navy-900">Sector Priorities:</span>{' '}
                        {industry.keyPriorities.join(' · ')}
                      </p>
                      <Link
                        to="/contact?type=project"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-steel-600 transition-colors whitespace-nowrap"
                      >
                        <span>Discuss Sector Requirements</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CTABanner
        title="Operating in a Specialized or Regulated Sector?"
        description="Our commercial and technical leads tailor delivery plans to match your operational and compliance standards."
        primaryLabel="Discuss Your Project"
        primaryTo="/contact?type=project"
        secondaryLabel="Tender & Procurement Desk"
        secondaryTo="/tender-procurement"
      />
    </div>
  );
}
