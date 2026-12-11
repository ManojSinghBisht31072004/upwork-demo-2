import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, ShieldCheck } from 'lucide-react';
import type { PillarOverviewData } from '@/src/types';
import { getServicesByPillar } from '@/src/data/services';
import { useDocumentTitle } from '@/src/utils/seo';
import ImageWithFallback from './ImageWithFallback';

interface PillarOverviewTemplateProps {
  pillar: PillarOverviewData;
}

export default function PillarOverviewTemplate({ pillar }: PillarOverviewTemplateProps) {
  useDocumentTitle(pillar.seoTitle, pillar.seoDescription);

  const services = getServicesByPillar(pillar.key);
  const contactHref = `/contact?service=${encodeURIComponent(`${pillar.label} Overview`)}`;

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-[#092B50] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-300 mb-6">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-white font-medium">{pillar.label}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="text-sm font-semibold text-[#F4729B] mb-3">
                Telligent {pillar.label} Practice
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] text-white mb-5">
                {pillar.headline}
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mb-8">
                {pillar.intro}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to={contactHref}
                  state={{ selectedService: `${pillar.label} Overview` }}
                  className="inline-flex items-center gap-2 bg-[#A30D45] hover:bg-[#870A38] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors whitespace-nowrap"
                >
                  <span>Discuss {pillar.label} Priorities</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href="#pillar-services"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white border border-white/25 hover:border-white/50 px-5 py-3 rounded-full transition-colors whitespace-nowrap"
                >
                  <span>View Three Core Services</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[260px] lg:min-h-[340px] rounded-xl overflow-hidden border border-white/10 shadow-xl">
                <ImageWithFallback
                  src={pillar.heroImage}
                  alt={pillar.heroImageAlt}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practical Workplace Challenges */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#092B50] tracking-tight">
              {pillar.challengesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillar.challenges.map((challenge) => (
              <div
                key={challenge.title}
                className="p-6 rounded-xl bg-[#F4F6F9] border border-slate-200/80"
              >
                <h3 className="text-lg font-bold text-[#092B50] mb-2">{challenge.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{challenge.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Individual Services */}
      <section id="pillar-services" className="py-14 lg:py-20 bg-[#F4F6F9] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#092B50] tracking-tight mb-2">
              {pillar.label} services
            </h2>
            <p className="text-base text-slate-600">
              Explore our three specialist service areas within the {pillar.label} pillar.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="bg-white rounded-xl overflow-hidden border border-slate-200 hover:border-[#A30D45]/50 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                    <ImageWithFallback
                      src={service.heroImage}
                      alt={service.heroImageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-xs font-bold text-[#A30D45] tabular-nums mb-2">
                      0{index + 1}. {pillar.label} Service
                    </div>
                    <h3 className="text-xl font-bold text-[#092B50] mb-3 leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {service.heroSummary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-slate-100">
                  <Link
                    to={service.path}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A30D45] hover:text-[#870A38]"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Steps */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#092B50] tracking-tight mb-10">
            {pillar.approachTitle}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillar.approachSteps.map((step) => (
              <div key={step.step} className="p-6 rounded-xl border border-slate-200 bg-white">
                <div className="w-9 h-9 rounded-full bg-[#A30D45] text-white text-sm font-bold flex items-center justify-center tabular-nums mb-4">
                  {step.step}
                </div>
                <h3 className="text-base font-bold text-[#092B50] mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>

          {pillar.partnerCallout && (
            <div className="mt-10 rounded-xl bg-[#F4F6F9] border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#A30D45] mb-1.5">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Partner Ecosystem</span>
                </div>
                <h3 className="text-lg font-bold text-[#092B50] mb-1.5">
                  {pillar.partnerCallout.title}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {pillar.partnerCallout.description}
                </p>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#092B50] hover:text-[#A30D45] whitespace-nowrap shrink-0"
              >
                <span>See Partners on About</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Bottom Enquiry CTA */}
      <section className="bg-[#092B50] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Need practical support across {pillar.label}?
            </h2>
            <p className="text-base text-slate-200">
              Speak directly with our advisory team to scope an initial readiness review or targeted workplace intervention.
            </p>
          </div>
          <Link
            to={contactHref}
            state={{ selectedService: `${pillar.label} Overview` }}
            className="inline-flex items-center justify-center gap-2 bg-white text-[#092B50] hover:bg-slate-100 text-sm font-bold px-6 py-3.5 rounded-full transition-colors whitespace-nowrap shrink-0"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4 text-[#A30D45]" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
