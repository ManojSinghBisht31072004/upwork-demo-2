import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DestinationCard } from '@/components/DestinationCard';
import { EnquiryBanner } from '@/components/EnquiryBanner';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { SectionHeader } from '@/components/SectionHeader';
import { ServiceStepCard } from '@/components/ServiceStepCard';
import { STUDY_DESTINATIONS } from '@/data/destinations';
import { ADVISORY_SERVICES, STUDENT_JOURNEY, WHY_CHOOSE_US } from '@/data/services';
import { STUDENT_PERSPECTIVES } from '@/data/testimonials';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function HomePage() {
  useDocumentTitle(
    'Meridian Education | UK, USA & Canada Admissions Advisory',
    'International education consultancy guiding students from India and China toward university admissions in the UK, USA, and Canada.',
  );

  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-teal-700">
              UK · USA · Canada Admissions Advisory
            </p>
            <h1 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              Clear university guidance for students from India and China
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Meridian Education helps undergraduate and postgraduate applicants shortlist the
              right degrees, prepare authentic applications, and navigate student visas with
              confidence.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                <span>Book Consultation</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                to="/destinations"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 whitespace-nowrap transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50"
              >
                <span>Explore Destinations</span>
              </Link>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-5 text-xs text-slate-500">
              <span>Undergraduate &amp; Postgraduate Pathways</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>Admissions, Visa &amp; Pre-Departure Support</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <ResponsiveImage
                src="/images/hero-campus.jpg"
                alt="International university students walking across a sunlit stone and glass campus courtyard"
                aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto"
                className="h-full w-full object-cover"
                fallbackLabel="International Campus Pathways"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Study Destinations"
              title="Three established higher-education systems"
              description="Compare degree lengths, intake schedules, and post-study options across the United Kingdom, United States, and Canada."
            />
            <Link
              to="/destinations"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 whitespace-nowrap shrink-0 hover:text-teal-800"
            >
              <span>Compare all destinations</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {STUDY_DESTINATIONS.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Why Choose Us"
                title="Practical advice grounded in regional context"
                description="We work closely with students and families across India and China so academic shortlists, timelines, and financial documentation stay aligned."
              />
              <div className="mt-8 overflow-hidden rounded-xl border border-slate-200">
                <ResponsiveImage
                  src="/images/advisory-session.jpg"
                  alt="Academic advisor and student reviewing university admission guides together"
                  aspectClassName="aspect-[4/3]"
                  fallbackLabel="One-to-One Admissions Advisory"
                />
              </div>
            </div>

            <div className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-7">
              {WHY_CHOOSE_US.map((item) => (
                <div key={item.number} className="py-6 first:pt-4 last:pb-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-sm font-semibold tabular-nums text-teal-700">
                      {item.number}.
                    </span>
                    <h3 className="font-display text-lg font-bold text-navy-900">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Our Services"
              title="End-to-end admissions and departure support"
              description="Structured guidance across five distinct stages—from shortlisting universities to preparing for arrival on campus."
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 whitespace-nowrap shrink-0 hover:text-teal-800"
            >
              <span>View full service details</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ADVISORY_SERVICES.map((service) => (
              <ServiceStepCard key={service.id} service={service} compact />
            ))}
            <div className="flex flex-col justify-between rounded-xl border border-navy-900 bg-navy-900 p-6 text-white">
              <div>
                <p className="text-xs font-semibold text-teal-100">Next Step</p>
                <h3 className="mt-2 font-display text-lg font-bold text-white">
                  Not sure which intake or country fits best?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Start with a 30-minute profile discussion to evaluate target courses, entry
                  criteria, and timelines.
                </p>
              </div>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-teal-100"
              >
                <span>Schedule a consultation</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Student Journey"
            title="A steady four-stage admissions timeline"
            description="Starting 9 to 12 months before your target intake keeps university research, essay writing, and visa paperwork calm and unhurried."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STUDENT_JOURNEY.map((item) => (
              <div
                key={item.step}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-display font-bold tabular-nums text-teal-700">
                    Stage {item.step}
                  </span>
                  <span>{item.phase}</span>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Student & Parent Perspectives"
            title="How families experience structured advisory"
            description="Illustrative sample perspectives demonstrating the type of guidance students and parents receive during the application cycle."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {STUDENT_PERSPECTIVES.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <p className="text-sm leading-relaxed text-slate-700">
                  “{item.quote}”
                </p>
                <footer className="mt-6 border-t border-slate-100 pt-4">
                  <p className="font-display text-sm font-bold text-navy-900">
                    {item.studentName}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {item.originCity} · {item.targetProgram} · {item.destination}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <EnquiryBanner />
    </>
  );
}
