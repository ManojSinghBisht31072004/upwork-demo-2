import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/src/config';
import { usePageMeta } from '@/src/hooks/usePageMeta';
import { ImageFrame } from '@/src/components/EditorialPlate';
import { SectionHeading } from '@/src/components/SectionHeading';
import { TRUST_INDICATORS } from '@/src/data/results';
import { useCounselling } from '@/src/components/Layout';

export function AboutPage() {
  const { openCounselling } = useCounselling();

  usePageMeta({
    title: 'About Eduvant Academy – Academic Philosophy & Teaching Methodology',
    description:
      'Learn about Eduvant Academy’s mission, small-cohort teaching philosophy, faculty leadership, and modern academic environment.',
  });

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E4E0D8] bg-[#0F2342] py-14 text-[#FAF9F6] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-[#E6CFA0] uppercase">
            About The Institution
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold [text-wrap:balance] sm:text-5xl">
            Academic Rigour, Ethical Mentorship, Global Perspective
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Eduvant Academy was conceptualised to bridge the gap between India’s demanding competitive entrance exams and transparent international university advising.
          </p>
        </div>
      </section>

      {/* Institute Introduction + Campus Photography */}
      <section className="bg-[#FAF9F6] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <p className="text-xs font-semibold tracking-widest text-[#9A742B] uppercase">
                Our Story &amp; Ethos
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#0F2342]">
                Built Like a University Seminar, Never a Factory Classroom
              </h2>
              <p className="text-base leading-relaxed text-slate-700">
                Students preparing for JEE, NEET, CUET, SAT, or IELTS often face an unfortunate choice: oversized lecture halls with little personal attention, or fragmented test-prep tutors disconnected from college counselling.
              </p>
              <p className="text-base leading-relaxed text-slate-700">
                At Eduvant Academy, subject chairs and international admissions advisors work under one roof. Every learner follows a calm, measurable weekly cadence combining concept seminars, timed CBT/OMR simulations, and 1:1 mentor clinics.
              </p>
            </div>
            <div className="lg:col-span-6">
              <ImageFrame
                src={SITE_CONFIG.images.heroLibrary}
                alt="Collaborative library learning space at Eduvant Academy"
                caption="Collaborative mentoring table inside Eduvant Academy’s modern learning library."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-[#E4E0D8] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] p-8">
              <p className="text-xs font-semibold tracking-widest text-[#9A742B] uppercase">
                Institutional Mission
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#0F2342]">
                Clarity Over Cramming
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                To equip ambitious students with durable conceptual reasoning, disciplined exam temperament, and honest academic guidance so they earn admission to institutions aligned with their intellectual goals.
              </p>
            </div>

            <div className="rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] p-8">
              <p className="text-xs font-semibold tracking-widest text-[#9A742B] uppercase">
                Institutional Vision
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#0F2342]">
                One Benchmark for National &amp; Global Readiness
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                To set the standard for modern academic coaching in India—integrating rigorous STEM &amp; humanities entrances with transparent study-abroad readiness across the USA, UK, Canada, and Australia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Philosophy & Classroom Environment */}
      <section className="bg-[#FAF9F6] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ImageFrame
                src={SITE_CONFIG.images.indianClassroom}
                alt="Focused Indian entrance classroom session at Eduvant Academy"
                caption="Structured problem-solving session for national competitive examination cohorts."
              />
            </div>

            <div className="space-y-6 lg:col-span-6">
              <SectionHeading
                kicker="Teaching Methodology"
                title="Three Pillars of Our Academic Philosophy"
              />
              <div className="space-y-4">
                {[
                  {
                    num: '01',
                    title: 'Diagnostic Precision Before Volume',
                    body: 'We identify exact concept and pacing bottlenecks before assigning practice sets, preventing burnout and wasted study hours.',
                  },
                  {
                    num: '02',
                    title: 'Faculty Continuity',
                    body: 'Students work with the same senior subject mentor throughout the academic cycle, ensuring accountability and trust.',
                  },
                  {
                    num: '03',
                    title: 'Transparent Communication with Parents',
                    body: 'Monthly progress briefings track attendance, mock score trajectories, and application deadlines clearly.',
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="rounded-md border border-[#E4E0D8] bg-white p-5"
                  >
                    <span className="font-mono text-xs font-semibold text-[#9A742B]">
                      {item.num}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[#0F2342]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Achievements (Demo) */}
      <section className="border-t border-[#E4E0D8] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Illustrative Milestones (Demo)"
            title="Institutional Benchmarks"
            subtitle="Representative prototype figures illustrating cohort scale, mentor strength, and academic progression."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_INDICATORS.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] p-6"
              >
                <p className="font-display text-3xl font-semibold text-[#0F2342] tabular-nums">
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#9A742B]">{item.label}</p>
                <p className="mt-1.5 text-xs text-slate-600">{item.context}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/faculty"
              className="inline-flex items-center gap-2 rounded-md bg-[#0F2342] px-5 py-3 text-sm font-semibold text-white hover:bg-[#18335E]"
            >
              <span>Meet Our Faculty</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => openCounselling()}
              className="rounded-md border border-[#0F2342] bg-white px-5 py-3 text-sm font-semibold text-[#0F2342] hover:bg-[#FAF9F6]"
            >
              Book Campus Visit &amp; Counselling
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
