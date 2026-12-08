import { useState } from 'react';
import { Check, Globe } from 'lucide-react';
import { SITE_CONFIG } from '@/src/config';
import { usePageMeta } from '@/src/hooks/usePageMeta';
import {
  APPLICATION_PROCESS_STEPS,
  COUNTRY_GUIDES,
  STUDY_ABROAD_FAQS,
} from '@/src/data/studyAbroad';
import { CountryGuide } from '@/src/types';
import { ImageFrame } from '@/src/components/EditorialPlate';
import { SectionHeading } from '@/src/components/SectionHeading';
import { FaqAccordion } from '@/src/components/FaqAccordion';
import { useCounselling } from '@/src/components/Layout';

export function StudyAbroadPage() {
  const [activeCountryId, setActiveCountryId] =
    useState<CountryGuide['id']>('usa');
  const { openCounselling } = useCounselling();

  usePageMeta({
    title: 'Study Abroad Guidance – USA, UK, Canada & Australia | Eduvant Academy',
    description:
      'International university admission preparation, essay mentorship, and country-focused guidance for the USA, UK, Canada, and Australia.',
  });

  const activeCountry =
    COUNTRY_GUIDES.find((c) => c.id === activeCountryId) || COUNTRY_GUIDES[0];

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[#E4E0D8] bg-[#0F2342] py-14 text-[#FAF9F6] lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-widest text-[#E6CFA0] uppercase">
                Global University Admissions
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold [text-wrap:balance] sm:text-5xl">
                International Education &amp; Admissions Mentorship
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Coordinating Digital SAT, IELTS, university shortlisting, authentic essay storytelling, and visa readiness for undergraduate and postgraduate applicants across four flagship study destinations.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openCounselling('Study Abroad Admissions')}
                  className="rounded-md bg-[#C59B43] px-5 py-3 text-sm font-semibold text-[#09162B] hover:bg-[#D5AE5A]"
                >
                  Book Study Abroad Counselling
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImageFrame
                src={SITE_CONFIG.images.studyAbroadCampus}
                alt="International students walking across a university quadrangle"
                aspectClass="aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Country-Focused Guidance Tabs (USA, UK, Canada, Australia) */}
      <section className="bg-[#FAF9F6] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Destination Guides"
            title="Country-Focused Admissions Advisory"
            subtitle="Select a destination below to inspect required tests, application windows, and representative university pathways."
          />

          <div
            role="tablist"
            aria-label="Study destination countries"
            className="mt-8 inline-flex flex-wrap items-center gap-1.5 rounded-lg bg-[#EAE6DD] p-1"
          >
            {COUNTRY_GUIDES.map((country) => {
              const active = country.id === activeCountryId;
              return (
                <button
                  key={country.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCountryId(country.id)}
                  className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0F2342] text-white'
                      : 'text-slate-700 hover:bg-white hover:text-[#0F2342]'
                  }`}
                >
                  <Globe className="h-4 w-4 text-[#C59B43]" aria-hidden="true" />
                  <span>{country.name}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 rounded-lg border border-[#E4E0D8] bg-white p-6 sm:p-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div>
                <p className="font-mono text-xs font-semibold text-[#9A742B]">
                  DESTINATION HUB · {activeCountry.code}
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold text-[#0F2342]">
                  Studying in {activeCountry.name}
                </h2>
                <p className="mt-2 text-base font-medium text-slate-800">
                  {activeCountry.headline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {activeCountry.overview}
                </p>
              </div>

              <div className="border-t border-[#E4E0D8] pt-5">
                <h3 className="text-xs font-semibold tracking-wider text-[#0F2342] uppercase">
                  Eduvant Preparation Focus
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {activeCountry.keyFocusAreas.map((focus) => (
                    <li key={focus} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#9A742B]"
                        aria-hidden="true"
                      />
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#E4E0D8] pt-5">
                <h3 className="text-xs font-semibold tracking-wider text-[#0F2342] uppercase">
                  Representative Target Universities (Illustrative)
                </h3>
                <p className="mt-2 text-sm text-slate-700">
                  {activeCountry.representativeUniversities.join(' · ')}
                </p>
              </div>
            </div>

            <div className="space-y-4 rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] p-6 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Major Intakes
                </p>
                <p className="mt-1 text-sm font-medium text-[#0F2342]">
                  {activeCountry.intakes}
                </p>
              </div>
              <div className="border-t border-[#E4E0D8] pt-4">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Standardised &amp; English Tests
                </p>
                <ul className="mt-1.5 space-y-1 text-sm text-slate-700">
                  {activeCountry.requiredExams.map((exam) => (
                    <li key={exam}>{exam}</li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-[#E4E0D8] pt-4">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Timeline Guidance
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  {activeCountry.applicationTimeline}
                </p>
              </div>
              <div className="border-t border-[#E4E0D8] pt-4">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Post-Study Framework Note
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {activeCountry.postStudyNote}
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openCounselling(`Study Abroad — ${activeCountry.name}`)}
                  className="w-full rounded-md bg-[#0F2342] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#18335E]"
                >
                  Discuss {activeCountry.name} Admissions
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Application Process */}
      <section className="border-y border-[#E4E0D8] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Application Architecture"
            title="Our Five-Stage Admissions Process"
            subtitle="Structured milestone planning from initial academic audit through offer acceptance and visa orientation."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {APPLICATION_PROCESS_STEPS.map((stage) => (
              <div
                key={stage.step}
                className="rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] p-5"
              >
                <span className="font-mono text-xs font-semibold text-[#9A742B]">
                  Step {stage.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#0F2342]">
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

      {/* FAQs & Counselling CTA */}
      <section className="bg-[#FAF9F6] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 font-display text-3xl font-semibold text-[#0F2342]">
            Study Abroad Questions
          </h2>
          <FaqAccordion items={STUDY_ABROAD_FAQS} />

          <div className="mt-12 rounded-lg border border-[#E4E0D8] bg-[#0F2342] p-8 text-center text-white">
            <h3 className="font-display text-2xl font-semibold">
              Build Your University Shortlist With a Senior Advisor
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
              Schedule a 1:1 consultation to evaluate test readiness, target country fit, and scholarship timelines.
            </p>
            <button
              type="button"
              onClick={() => openCounselling('Academic Counselling')}
              className="mt-6 rounded-md bg-[#C59B43] px-6 py-3 text-sm font-semibold text-[#09162B] hover:bg-[#D5AE5A]"
            >
              Book Counselling Session
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
