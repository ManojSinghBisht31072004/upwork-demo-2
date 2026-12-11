import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import type { ServiceDetail } from '@/src/types';
import { SERVICES } from '@/src/data/services';
import { useDocumentTitle } from '@/src/utils/seo';
import ImageWithFallback from './ImageWithFallback';

interface ServicePageTemplateProps {
  service: ServiceDetail;
}

export default function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  useDocumentTitle(service.seoTitle, service.seoDescription);

  const relatedServices = SERVICES.filter((item) => service.relatedSlugs.includes(item.slug));

  const contactHref = `/contact?service=${encodeURIComponent(service.title)}`;

  return (
    <div className="bg-white">
      {/* Hero Introduction */}
      <section className="bg-[#092B50] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-300 mb-6">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <Link to={`/${service.pillar}`} className="hover:text-white transition-colors">
              {service.pillarLabel}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-white font-medium truncate">{service.shortTitle}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="text-sm font-semibold text-[#F4729B] mb-3">
                {service.pillarLabel} Advisory Service
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] text-white mb-5">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mb-8">
                {service.heroSummary}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to={contactHref}
                  state={{ selectedService: service.title }}
                  className="inline-flex items-center gap-2 bg-[#A30D45] hover:bg-[#870A38] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors whitespace-nowrap"
                >
                  <span>Enquire About This Service</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`/${service.pillar}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-slate-200 border border-white/25 hover:border-white/50 px-5 py-3 rounded-full transition-colors whitespace-nowrap"
                >
                  <span>Explore All {service.pillarLabel} Services</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[260px] lg:min-h-[340px] rounded-xl overflow-hidden border border-white/10 shadow-xl">
                <ImageWithFallback
                  src={service.heroImage}
                  alt={service.heroImageAlt}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Challenges */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#092B50] tracking-tight mb-4">
                Business challenges we help resolve
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {service.challengesIntro}
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {service.challenges.map((challenge, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-[#F4F6F9] border border-slate-200/80"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="w-5 h-5 text-[#A30D45] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-sm text-[#092B50] leading-relaxed font-medium">
                      {challenge}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Up to Six Service Offerings */}
      <section className="py-14 lg:py-20 bg-[#F4F6F9] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#092B50] tracking-tight mb-3">
              How we support your organisation
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Practical, structured support tailored to your operational environment, leadership team and sector requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.offerings.slice(0, 6).map((offering, index) => (
              <div
                key={offering.title}
                className="bg-white rounded-xl p-6 border border-slate-200/90 flex flex-col justify-between hover:border-[#A30D45]/40 transition-colors"
              >
                <div>
                  <div className="text-xs font-bold text-[#A30D45] tabular-nums mb-2">
                    0{index + 1}.
                  </div>
                  <h3 className="text-lg font-bold text-[#092B50] mb-2.5 leading-snug">
                    {offering.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {offering.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialist Partner Distinction (MELA Safety / HiBob where applicable) */}
      {service.partnerDistinction && (
        <section className="py-14 lg:py-18 bg-white border-b border-slate-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-[#F4F6F9] border border-slate-200 p-6 sm:p-8 lg:p-10">
              <div className="max-w-3xl mb-8">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#A30D45] mb-2">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Clear Partner Role &amp; Governance</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#092B50] mb-3">
                  Working alongside {service.partnerDistinction.partnerName}
                </h2>
                <p className="text-base text-slate-700 leading-relaxed">
                  {service.partnerDistinction.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 border border-slate-200">
                  <h3 className="text-base font-bold text-[#092B50] pb-3 mb-4 border-b border-slate-200">
                    {service.partnerDistinction.telligentRoleTitle}
                  </h3>
                  <ul className="space-y-2.5">
                    {service.partnerDistinction.telligentRolePoints.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2
                          className="w-4 h-4 text-[#092B50] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 border border-slate-200">
                  <h3 className="text-base font-bold text-[#A30D45] pb-3 mb-4 border-b border-slate-200">
                    {service.partnerDistinction.partnerRoleTitle}
                  </h3>
                  <ul className="space-y-2.5">
                    {service.partnerDistinction.partnerRolePoints.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2
                          className="w-4 h-4 text-[#A30D45] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {service.partnerDistinction.partnerWebsiteNote && (
                <p className="text-xs text-slate-600 mt-5">
                  {service.partnerDistinction.partnerWebsiteNote}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* What the Client Receives + Sample Case Study */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Deliverables */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#092B50] tracking-tight mb-3">
                What you receive
              </h2>
              <p className="text-base text-slate-600 leading-relaxed mb-6">
                Every engagement leaves your team with clear, practical assets and internal ownership rather than dependency on external consultants.
              </p>
              <Link
                to={contactHref}
                state={{ selectedService: service.title }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#A30D45] hover:text-[#870A38]"
              >
                <span>Discuss scope and deliverables</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.deliverables.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-white"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#A30D45] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold text-[#092B50] leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Sample Case Study */}
          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-[#F4F6F9]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 min-h-[260px]">
                <ImageWithFallback
                  src={service.caseStudy.image}
                  alt={service.caseStudy.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                <div className="text-xs font-semibold text-[#A30D45] mb-2">
                  {service.caseStudy.label} · {service.caseStudy.sector}
                </div>
                <h2 className="text-2xl font-bold text-[#092B50] mb-5">
                  {service.caseStudy.title}
                </h2>

                <div className="space-y-3 text-sm text-slate-700 leading-relaxed mb-6">
                  <p>
                    <strong className="text-[#092B50]">Challenge:</strong>{' '}
                    {service.caseStudy.challenge}
                  </p>
                  <p>
                    <strong className="text-[#092B50]">Approach:</strong>{' '}
                    {service.caseStudy.approach}
                  </p>
                  <p>
                    <strong className="text-[#092B50]">Outcome:</strong>{' '}
                    {service.caseStudy.outcome}
                  </p>
                </div>

                {service.caseStudy.insightSlug && (
                  <div>
                    <Link
                      to={`/insights/${service.caseStudy.insightSlug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A30D45] hover:text-[#870A38]"
                    >
                      <span>Read related Insights article</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-14 lg:py-18 bg-[#F4F6F9] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#092B50]">Related services</h2>
              <p className="text-sm text-slate-600 mt-1">
                Clients frequently combine this work with adjacent People, Process or Technology support.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <Link
                key={rel.id}
                to={rel.path}
                className="group bg-white rounded-xl p-6 border border-slate-200 hover:border-[#A30D45]/50 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-semibold text-[#A30D45] mb-2">
                    {rel.pillarLabel}
                  </div>
                  <h3 className="text-lg font-bold text-[#092B50] group-hover:text-[#A30D45] transition-colors mb-2">
                    {rel.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {rel.heroSummary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A30D45]">
                  <span>View Service</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Strong Enquiry CTA */}
      <section className="bg-[#092B50] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Ready to discuss {service.shortTitle}?
            </h2>
            <p className="text-base text-slate-200">
              Tell us about your team, site or operational priorities and we will come back with a practical next step.
            </p>
          </div>
          <Link
            to={contactHref}
            state={{ selectedService: service.title }}
            className="inline-flex items-center justify-center gap-2 bg-white text-[#092B50] hover:bg-slate-100 text-sm font-bold px-6 py-3.5 rounded-full transition-colors whitespace-nowrap shrink-0"
          >
            <span>Enquire About {service.shortTitle}</span>
            <ArrowRight className="w-4 h-4 text-[#A30D45]" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
