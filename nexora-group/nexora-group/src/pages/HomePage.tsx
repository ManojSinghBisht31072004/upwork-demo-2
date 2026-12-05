import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  ClipboardCheck,
  Factory,
  Handshake,
  HeartPulse,
  Landmark,
  Settings,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SITE_CONFIG } from '@/config';
import {
  DELIVERY_PROCESS,
  HERO_TRUST_PILLARS,
  SAMPLE_COMPANY_METRICS,
  SAMPLE_TESTIMONIALS,
  WHY_CHOOSE_US,
} from '@/data/company';
import { SERVICES_DATA } from '@/data/services';
import { PROJECTS_DATA } from '@/data/projects';
import { INDUSTRIES_DATA } from '@/data/industries';
import { useSEO } from '@/hooks/useSEO';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { SectionHeading } from '@/components/SectionHeading';
import { SampleNotice } from '@/components/SampleNotice';
import { CTABanner } from '@/components/CTABanner';

const HERO_ICONS = {
  ShieldCheck,
  Handshake,
  Settings,
  TrendingUp,
};

const SERVICE_ICONS = {
  Building2,
  Settings,
  Users,
  ClipboardCheck,
};

const INDUSTRY_ICONS = {
  Building2,
  Factory,
  HeartPulse,
  Landmark,
};

const METRIC_ICONS = [Award, Briefcase, Users];

export function HomePage() {
  useSEO({
    title: 'NEXORA GROUP — Building Trust. Delivering Results.',
    description:
      'Your trusted B2B partner for project management, technical services, consulting, and turnkey project delivery. Built for commercial reliability and tender readiness.',
    path: '/',
  });

  const featuredProjects = PROJECTS_DATA.slice(0, 3);
  const featuredIndustries = INDUSTRIES_DATA.slice(0, 4);

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION — Full-viewport architectural statement */}
      <section className="relative min-h-[min(100svh,880px)] flex flex-col justify-between bg-navy-950 text-white overflow-hidden">
        {/* Background twilight architecture with luminous directional scrim */}
        <div className="absolute inset-0">
          <ResponsiveImage
            src={SITE_CONFIG.images.ctaSkyline}
            alt="Twilight metropolitan business skyline framed by a sweeping illuminated steel and glass architectural canopy"
            priority
            className="w-full h-full object-cover object-center scale-[1.01]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-navy-950/92 via-navy-950/68 via-48% to-navy-950/15"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent via-35% to-navy-950/45"
          />
        </div>

        {/* Hero Main Content */}
        <div className="relative flex-1 flex items-center pt-28 pb-14 lg:pt-32 lg:pb-16">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[40rem]"
            >
              <div className="flex items-center gap-3.5 mb-6">
                <span className="w-9 h-px bg-steel-300/90" aria-hidden="true" />
                <p className="text-xs sm:text-sm font-medium tracking-[0.18em] text-slate-200">
                  {SITE_CONFIG.tagline}
                </p>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-bold tracking-[-0.025em] leading-[1.06] text-white">
                <span className="text-steel-300">Your</span> Trusted Partner for{' '}
                <span className="text-steel-300">Projects That Matter.</span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-200/95 leading-[1.65] max-w-xl font-normal">
                We deliver disciplined project management, technical expertise, and accountable
                commercial execution—helping organizations complete critical projects on schedule
                and with lasting value.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact?type=project"
                  className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-navy-950 text-sm sm:text-[15px] font-semibold shadow-[0_14px_34px_rgba(0,0,0,0.28)] hover:bg-slate-100 transition-all duration-200 whitespace-nowrap"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>

                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/40 bg-navy-950/35 hover:bg-white/12 text-white text-sm sm:text-[15px] font-semibold transition-all duration-200 whitespace-nowrap"
                >
                  <span>Explore Our Services</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Glass Trust Pillar Bar anchored cleanly above the fold */}
        <div className="relative border-t border-white/15 bg-navy-950/75 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/12">
              {HERO_TRUST_PILLARS.map((pillar) => {
                const Icon = HERO_ICONS[pillar.icon];
                return (
                  <div
                    key={pillar.title}
                    className="py-5 lg:py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex items-center gap-4"
                  >
                    <div className="w-10 h-10 rounded-lg bg-white/8 border border-white/15 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-steel-300" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-white tracking-tight">
                        {pillar.title}
                      </p>
                      <p className="text-xs text-slate-300/90 mt-0.5 leading-snug">
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT NEXORA GROUP — Editorial split with architectural floating metrics panel */}
      <section className="py-24 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="About NEXORA GROUP"
                title="Engineering Excellence. Building a Better Tomorrow."
                description="We partner with commercial asset owners, developers, and institutional procurement teams to deliver complex projects with clear governance, dependable technical quality, and transparent reporting."
              />
              <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                From early feasibility and tender structuring through on-site execution and final
                commissioning, our leadership ensures every milestone is backed by documented
                standards and single-point accountability.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors whitespace-nowrap"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/tender-procurement"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-steel-600 transition-colors whitespace-nowrap"
                >
                  <span>Tender &amp; Procurement Readiness</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 relative">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 shadow-[0_24px_60px_-20px_rgba(11,27,48,0.18)] aspect-[16/11] sm:aspect-[16/10]">
                <ResponsiveImage
                  src={SITE_CONFIG.images.about}
                  alt="Senior project engineers and site directors reviewing structural drawings on a commercial build site"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-navy-950/35 to-transparent"
                />

                {/* Desktop Frosted Glass Benchmark Card docked cleanly on the right */}
                <div className="hidden sm:flex flex-col justify-between absolute top-5 right-5 bottom-5 w-60 rounded-xl bg-white/94 backdrop-blur-md border border-white/80 shadow-[0_18px_45px_rgba(11,27,48,0.16)] p-6">
                  <div className="space-y-5">
                    {SAMPLE_COMPANY_METRICS.map((metric, idx) => {
                      const Icon = METRIC_ICONS[idx % METRIC_ICONS.length];
                      return (
                        <div
                          key={metric.label}
                          className="flex items-start gap-3.5 pb-4 border-b border-slate-200/80 last:pb-0 last:border-b-0"
                        >
                          <div className="w-9 h-9 rounded-lg bg-surface-100 text-steel-600 flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="font-display text-2xl font-bold text-navy-900 leading-none tabular-nums">
                              {metric.value}
                            </p>
                            <p className="text-xs font-semibold text-slate-800 mt-1.5">
                              {metric.label}
                            </p>
                            <p className="text-[11px] text-slate-500 mt-0.5">{metric.sampleNote}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <p className="text-[10px] text-slate-500 pt-2">
                    Editable sample figures · src/data/company.ts
                  </p>
                </div>
              </div>

              {/* Mobile Metrics Grid below photo */}
              <div className="sm:hidden mt-4 grid grid-cols-3 gap-3">
                {SAMPLE_COMPANY_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl bg-surface-50 border border-slate-200 p-4"
                  >
                    <p className="font-display text-2xl font-bold text-navy-900 tabular-nums">
                      {metric.value}
                    </p>
                    <p className="text-xs font-semibold text-slate-800 mt-1">{metric.label}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{metric.sampleNote}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES — Clean asymmetric split + elevated four-pillar card grid */}
      <section className="py-24 lg:py-28 bg-surface-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch mb-14">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <SectionHeading
                eyebrow="Our Services"
                title="Comprehensive Solutions for Your Success"
                description="From concept and procurement strategy through disciplined site delivery, our four core service lines provide end-to-end commercial certainty."
              />
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors whitespace-nowrap"
                >
                  <span>Explore All Services</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/contact?type=quote"
                  className="text-sm font-semibold text-navy-900 hover:text-steel-600 transition-colors whitespace-nowrap"
                >
                  Request a Custom Scope
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-slate-200 shadow-[0_20px_50px_-24px_rgba(11,27,48,0.22)] min-h-[270px]">
              <ResponsiveImage
                src={SITE_CONFIG.images.services}
                alt="Sculptural concrete and steel highway viaduct infrastructure under clear daylight"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 text-white">
                <div>
                  <p className="text-xs font-medium text-steel-300">
                    Integrated Delivery Disciplines
                  </p>
                  <p className="font-display text-base font-semibold mt-0.5">
                    Structured governance from feasibility through handover
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES_DATA.map((service) => {
              const Icon = SERVICE_ICONS[service.iconName];
              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="group bg-white rounded-2xl border border-slate-200/90 p-7 flex flex-col justify-between shadow-[0_2px_6px_rgba(11,27,48,0.03),0_14px_34px_-18px_rgba(11,27,48,0.1)] hover:-translate-y-1 hover:border-navy-900/25 hover:shadow-[0_20px_42px_-18px_rgba(11,27,48,0.18)] transition-all duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-surface-100 text-navy-900 flex items-center justify-center group-hover:bg-navy-900 group-hover:text-white transition-colors duration-200">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-display text-xs font-semibold text-slate-400 tabular-nums">
                        {service.index}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-navy-900 group-hover:text-steel-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-navy-900 group-hover:text-steel-600 transition-colors">
                    <span>Explore Service</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US — High-contrast Deep Navy Executive Band */}
      <section className="py-24 lg:py-28 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Why Commercial Clients Choose Us"
                title="Built for Reliability, Governance, and Accountable Delivery"
                description="Procurement officers and project sponsors partner with NEXORA GROUP for disciplined execution and transparent reporting at every stage gate."
                theme="dark"
              />
              <div className="mt-8 pt-8 border-t border-white/12">
                <p className="text-sm text-slate-300 leading-relaxed">
                  Evaluating contractors for an upcoming commercial tender or multi-phase capital
                  program? Review our QA, HSE, and compliance documentation pack.
                </p>
                <div className="mt-6">
                  <Link
                    to="/tender-procurement"
                    className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-navy-950 text-sm font-semibold hover:bg-slate-100 transition-colors whitespace-nowrap"
                  >
                    <span>Review Tender &amp; QA Standards</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/12 rounded-2xl overflow-hidden border border-white/12">
              {WHY_CHOOSE_US.map((item) => (
                <div key={item.index} className="bg-navy-950 p-8 sm:p-9">
                  <p className="font-display text-sm font-semibold text-steel-300 tabular-nums mb-4">
                    {item.index}.
                  </p>
                  <h3 className="font-display text-xl font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3.5 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED PROJECTS — Editorial Asymmetric Showcase */}
      <section className="py-24 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Our Projects"
              title="Turning Ideas Into Landmark Projects"
              description="Selected sample case studies demonstrating commercial scope control, technical precision, and clean operational handover."
            />
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <SampleNotice
            className="mb-10"
            text="Demonstration Portfolio: Projects shown below are editable sample case studies ready to be replaced with your verified project portfolio in src/data/projects.ts."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Lead 7-Column Architectural Showcase Card */}
            {featuredProjects[0] && (
              <Link
                to={`/projects?project=${featuredProjects[0].id}`}
                className="group lg:col-span-7 relative rounded-2xl overflow-hidden border border-slate-200 min-h-[420px] lg:min-h-[500px] flex flex-col justify-end bg-navy-900 shadow-[0_20px_50px_-24px_rgba(11,27,48,0.28)]"
              >
                <div className="absolute inset-0">
                  <ResponsiveImage
                    src={featuredProjects[0].image}
                    alt={featuredProjects[0].imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/45 to-navy-950/10"
                  />
                </div>

                <div className="relative p-7 sm:p-9 text-white">
                  <p className="text-xs font-medium text-steel-300">
                    Sample Case Study · {featuredProjects[0].category} · {featuredProjects[0].sector}
                  </p>
                  <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold leading-tight text-white">
                    {featuredProjects[0].title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
                    {featuredProjects[0].overview}
                  </p>
                  <div className="mt-6 pt-5 border-t border-white/15 flex items-center justify-between gap-4">
                    <span className="text-xs text-slate-300">
                      {featuredProjects[0].outcomes[0]}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white whitespace-nowrap shrink-0">
                      <span>Read Case Study</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            )}

            {/* Right 5-Column Stacked Case Studies */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {featuredProjects.slice(1, 3).map((project) => (
                <Link
                  key={project.id}
                  to={`/projects?project=${project.id}`}
                  className="group flex-1 rounded-2xl overflow-hidden bg-surface-50 border border-slate-200 hover:border-navy-900/25 hover:shadow-[0_18px_40px_-20px_rgba(11,27,48,0.16)] transition-all duration-200 grid grid-cols-1 sm:grid-cols-12"
                >
                  <div className="sm:col-span-5 h-48 sm:h-full overflow-hidden bg-slate-200">
                    <ResponsiveImage
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Sample · {project.category}
                      </p>
                      <h3 className="mt-2 font-display text-lg font-bold text-navy-900 group-hover:text-steel-600 transition-colors leading-snug">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {project.overview}
                      </p>
                    </div>
                    <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 group-hover:text-steel-600">
                      <span>Inspect Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. INDUSTRIES WE SERVE — Architectural Vertical Monoliths */}
      <section className="py-24 lg:py-28 bg-surface-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Industries We Serve"
              title="Solutions Across Key Industries"
              description="Sector-aware delivery tailored to commercial real estate, industrial operations, healthcare environments, and civil infrastructure."
            />
            <Link
              to="/industries"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore All Industries</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredIndustries.map((industry) => {
              const Icon =
                INDUSTRY_ICONS[industry.iconName as keyof typeof INDUSTRY_ICONS] || Building2;
              return (
                <Link
                  key={industry.id}
                  to={`/industries#${industry.id}`}
                  className="group relative rounded-2xl overflow-hidden h-[340px] border border-slate-200 bg-navy-950 flex flex-col justify-between p-6 shadow-[0_16px_40px_-20px_rgba(11,27,48,0.3)]"
                >
                  <div className="absolute inset-0">
                    <ResponsiveImage
                      src={industry.image}
                      alt={industry.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/40 to-navy-950/20"
                    />
                  </div>

                  <div className="relative flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-white/14 backdrop-blur-md border border-white/25 flex items-center justify-center text-white">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-white/75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </div>

                  <div className="relative">
                    <h3 className="font-display text-xl font-bold text-white">
                      {industry.shortName}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-200/95 leading-relaxed line-clamp-2">
                      {industry.summary}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. OUR PROCESS — Precision Horizontal Stage-Gate Timeline */}
      <section className="py-24 lg:py-28 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Process"
            title="A Disciplined Four-Stage Delivery Framework"
            description="Every commercial contract follows structured stage gates so scope, risk, quality, and budget remain transparent from mobilization to closeout."
          />

          <div className="relative mt-14">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-6 right-6 h-px bg-slate-200"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {DELIVERY_PROCESS.map((stage) => (
                <div key={stage.step} className="relative">
                  <div className="w-12 h-12 rounded-full bg-navy-900 text-white font-display text-sm font-bold flex items-center justify-center tabular-nums ring-8 ring-white">
                    {stage.step}
                  </div>
                  <h3 className="mt-6 font-display text-lg font-bold text-navy-900">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. CLIENT TESTIMONIALS — Editorial Sample Proof */}
      <section className="py-24 lg:py-28 bg-surface-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Client Perspectives"
            title="Trusted by Project Sponsors and Procurement Teams"
            description="Structured client endorsement cards demonstrating how verifiable outcomes reinforce commercial credibility."
          />

          <SampleNotice
            className="mt-6 mb-10"
            text="The client quotes below are clearly labeled sample demonstration testimonials. Replace them with verified, client-approved references in src/data/company.ts."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between p-8 rounded-2xl bg-white border border-slate-200/90 shadow-[0_2px_8px_rgba(11,27,48,0.03),0_14px_34px_-20px_rgba(11,27,48,0.1)]"
              >
                <div>
                  <p className="text-xs font-semibold text-steel-600 mb-4">
                    {item.projectContext}
                  </p>
                  <p className="text-sm sm:text-[15px] text-slate-700 leading-[1.7]">
                    “{item.quote}”
                  </p>
                </div>

                <footer className="mt-7 pt-5 border-t border-slate-100">
                  <p className="text-xs font-medium text-slate-500 mb-3">
                    Outcome: <span className="text-navy-900 font-semibold">{item.outcomeHighlight}</span>
                  </p>
                  <p className="font-display text-sm font-bold text-navy-900">{item.author}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{item.role}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{item.organization}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL INQUIRY CTA */}
      <CTABanner
        title="Ready to Start Your Next Project?"
        description="Let's discuss your requirements, commercial scope, and delivery schedule with our project team."
        primaryLabel="Discuss Your Project"
        primaryTo="/contact?type=project"
        secondaryLabel="Request a Quote"
        secondaryTo="/contact?type=quote"
      />
    </div>
  );
}
