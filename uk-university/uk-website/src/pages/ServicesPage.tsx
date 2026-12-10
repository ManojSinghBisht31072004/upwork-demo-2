import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EnquiryBanner } from '@/components/EnquiryBanner';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { SectionHeader } from '@/components/SectionHeader';
import { ServiceStepCard } from '@/components/ServiceStepCard';
import { ADVISORY_SERVICES, STUDENT_JOURNEY } from '@/data/services';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function ServicesPage() {
  useDocumentTitle(
    'Our Services | Meridian Education',
    'University shortlisting, application and essay guidance, interview and offer support, student visa preparation, and pre-departure assistance.',
  );

  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-teal-700">
              Our Services
            </p>
            <h1 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Comprehensive advisory from first shortlist to campus arrival
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              Every student receives a structured plan covering academic shortlisting, authentic
              application review, offer comparison, student visa checklists, and pre-departure
              readiness.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-navy-800"
              >
                <span>Request Advisory Consultation</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <ResponsiveImage
                src="/images/advisory-session.jpg"
                alt="Education advisor reviewing application documents with an international student"
                aspectClassName="aspect-[4/3]"
                fallbackLabel="Admissions & Visa Advisory"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Five Core Stages"
            title="What our advisory covers"
            description="Select complete end-to-end support or focus on the specific stage where you need structured guidance."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {ADVISORY_SERVICES.map((service) => (
              <div key={service.id} className="flex flex-col">
                <ServiceStepCard service={service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Recommended Timeline"
            title="How each stage fits into your application year"
            description="Starting early ensures time for multiple essay drafts, academic references, and financial documentation."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STUDENT_JOURNEY.map((stage) => (
              <div
                key={stage.step}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <p className="text-xs font-semibold text-teal-700">
                  Stage {stage.step} · {stage.phase}
                </p>
                <h3 className="mt-2 font-display text-base font-bold text-navy-900">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquiryBanner
        title="Ready to map out your application checklist?"
        description="Book an initial consultation to review your target universities, intake timeline, and required documents."
      />
    </>
  );
}
