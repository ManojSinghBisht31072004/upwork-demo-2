import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronRight, ShieldCheck } from 'lucide-react';
import { useDocumentTitle } from '@/src/utils/seo';
import {
  LEADERSHIP_PROFILES,
  SPECIALIST_PARTNERS,
  WORKING_APPROACH_STEPS,
} from '@/src/data/company';
import ImageWithFallback from '@/src/components/ImageWithFallback';

export default function AboutPage() {
  useDocumentTitle(
    'About Telligent Solutions | Workforce Transformation Consultancy Ireland',
    'Learn about Telligent Solutions, our leadership profiles, specialist partners MELA Safety and HiBob, and our practical consulting approach in Ireland.'
  );

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#092B50] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-300 mb-6">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-white font-medium">About</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="text-sm font-semibold text-[#F4729B] mb-3">
                About Telligent Solutions
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] text-white mb-5">
                Practical workforce transformation for Irish industry and growing businesses.
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                Telligent Solutions is an Ireland-based consultancy helping organisations develop
                their people, streamline operational processes and implement the right digital and
                workforce technology — without unnecessary jargon or complexity.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[260px] lg:min-h-[320px] rounded-xl overflow-hidden border border-white/10 shadow-xl">
                <ImageWithFallback
                  src="/images/irish-infrastructure.jpg"
                  alt="Modern commercial infrastructure and engineering site in Dublin, Ireland"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#092B50] tracking-tight mb-4">
              Why organisations work with Telligent
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Many businesses engage separate consultants for leadership, operations and software —
              and are left trying to stitch the advice together themselves. We join up all three.
            </p>
          </div>
          <div className="lg:col-span-7 space-y-4 text-base text-slate-700 leading-relaxed">
            <p>
              We work closely with Managing Directors, Operations Leaders, HR Teams, Learning Teams
              and Health &amp; Safety Managers across construction, engineering, manufacturing and
              multi-site commercial services.
            </p>
            <p>
              Whether you are preparing supervisors for growth, replacing informal tribal knowledge
              with clear SOPs and training matrices, or launching a learning platform such as
              TalentLMS or managed Moodle/IOMAD, our focus stays grounded in measurable workplace
              usefulness.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {[
                { title: 'People', desc: 'Leadership, alignment & strategic HR', path: '/people' },
                { title: 'Process', desc: 'SOPs, compliance & operational flow', path: '/process' },
                { title: 'Technology', desc: 'Advisory, LMS & system integration', path: '/technology' },
              ].map((pillar) => (
                <Link
                  key={pillar.title}
                  to={pillar.path}
                  className="p-4 rounded-xl bg-[#F4F6F9] border border-slate-200 hover:border-[#A30D45]/50 transition-colors"
                >
                  <div className="text-base font-bold text-[#092B50] mb-1">{pillar.title}</div>
                  <div className="text-xs text-slate-600">{pillar.desc}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Working Approach */}
      <section className="py-14 lg:py-20 bg-[#F4F6F9] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#092B50] tracking-tight mb-3">
              Our working approach
            </h2>
            <p className="text-base text-slate-600">
              Clear communication, realistic timelines and hands-on partnership from initial review
              through to day-to-day adoption.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKING_APPROACH_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-white rounded-xl p-6 border border-slate-200/90"
              >
                <div className="w-9 h-9 rounded-full bg-[#A30D45] text-white text-sm font-bold flex items-center justify-center tabular-nums mb-4">
                  {step.number}
                </div>
                <h3 className="text-base font-bold text-[#092B50] mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Profiles */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#092B50] tracking-tight mb-2">
              Leadership team
            </h2>
            <p className="text-sm text-slate-600">
              Sample leadership profiles are shown below as structured placeholders ready for final
              Telligent Solutions biographies and portraits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LEADERSHIP_PROFILES.map((leader) => (
              <article
                key={leader.id}
                className="rounded-xl border border-slate-200 overflow-hidden bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                    <ImageWithFallback
                      src={leader.image}
                      alt={leader.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-[#092B50]">{leader.name}</h3>
                    <p className="text-xs font-semibold text-[#A30D45] mt-1 mb-3">{leader.role}</p>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">{leader.bio}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-slate-100">
                  <div className="text-xs text-slate-500">
                    {leader.focusAreas.join(' · ')}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Specialist Partners */}
      <section className="py-14 lg:py-20 bg-[#F4F6F9] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#A30D45] mb-2">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Independent Specialist Partners</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#092B50] tracking-tight mb-3">
              Specialist partners we work alongside
            </h2>
            <p className="text-base text-slate-600">
              Where a programme requires statutory health and safety expertise or a modern core HRIS
              platform, we collaborate with independent partners while keeping roles transparent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SPECIALIST_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-semibold text-[#A30D45] mb-1">
                    {partner.category}
                  </div>
                  <h3 className="text-2xl font-bold text-[#092B50] mb-3">{partner.name}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-5">
                    {partner.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed">
                  <CheckCircle2
                    className="w-4 h-4 text-[#092B50] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{partner.boundaryNote}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#092B50] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Discuss how Telligent Solutions can support your team
            </h2>
            <p className="text-base text-slate-200">
              Get in touch for a straightforward conversation about your people, processes or
              workforce technology plans.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-white text-[#092B50] hover:bg-slate-100 text-sm font-bold px-6 py-3.5 rounded-full transition-colors whitespace-nowrap shrink-0"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-4 h-4 text-[#A30D45]" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
