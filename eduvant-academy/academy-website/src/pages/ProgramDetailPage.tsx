import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Check, ChevronDown, Clock, Users } from 'lucide-react';
import { usePageMeta } from '@/src/hooks/usePageMeta';
import { PROGRAMS } from '@/src/data/programs';
import { FACULTY } from '@/src/data/faculty';
import { MonogramPlate } from '@/src/components/EditorialPlate';
import { FaqAccordion } from '@/src/components/FaqAccordion';
import { EnquiryForm } from '@/src/components/EnquiryForm';
import { useCounselling } from '@/src/components/Layout';

export function ProgramDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openCounselling } = useCounselling();
  const program = PROGRAMS.find((p) => p.slug === slug);
  const [openModuleIdx, setOpenModuleIdx] = useState<number>(0);

  usePageMeta({
    title: program
      ? `${program.shortTitle} – Eduvant Academy`
      : 'Program Not Found – Eduvant Academy',
    description: program
      ? program.shortDescription
      : 'Explore competitive exam and study-abroad programs at Eduvant Academy.',
  });

  if (!program) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <p className="text-xs font-semibold tracking-widest text-[#9A742B] uppercase">
          Program Directory
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[#0F2342]">
          Program Not Found
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          The requested program track could not be located. Browse our full academic catalog below.
        </p>
        <Link
          to="/programs"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#0F2342] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#18335E]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to All Programs</span>
        </Link>
      </section>
    );
  }

  const leadFaculty = FACULTY.find((f) => f.id === program.leadFacultyId);

  return (
    <div>
      {/* Program Banner */}
      <section className="border-b border-[#E4E0D8] bg-[#0F2342] py-14 text-[#FAF9F6] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/programs"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E6CFA0] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Programs</span>
          </Link>

          <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#E6CFA0]">
                <span>{program.category}</span>
                <span aria-hidden="true">·</span>
                <span>{program.subCategory}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{program.plateCode}</span>
              </div>
              <h1 className="mt-3 font-display text-3xl font-semibold [text-wrap:balance] sm:text-4xl lg:text-5xl">
                {program.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                {program.tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <button
                type="button"
                onClick={() => openCounselling(program.shortTitle)}
                className="rounded-md bg-[#C59B43] px-5 py-3 text-sm font-semibold text-[#09162B] hover:bg-[#D5AE5A] whitespace-nowrap"
              >
                Book Counselling for This Track
              </button>
            </div>
          </div>

          {/* Sample Duration & Format Bar */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#24416E] pt-6 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B43]" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-400">Course Duration (Sample)</p>
                <p className="text-sm font-medium text-white">{program.durationSample}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B43]" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-400">Cohort Cap (Demo)</p>
                <p className="text-sm font-medium text-white">{program.cohortSizeSample}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B43]" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-400">Weekly Rhythm (Sample)</p>
                <p className="text-sm font-medium text-white">{program.scheduleSample}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry Sidebar */}
      <section className="bg-[#FAF9F6] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left 7 Columns */}
            <div className="space-y-12 lg:col-span-7">
              {/* Program Overview */}
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#0F2342]">
                  Program Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-700">
                  {program.overview}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {program.keyBenefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="flex items-start gap-2.5 rounded-md border border-[#E4E0D8] bg-white p-4 text-sm text-slate-700"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9A742B]" aria-hidden="true" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Who Should Enrol */}
              <div className="border-t border-[#E4E0D8] pt-10">
                <h2 className="font-display text-2xl font-semibold text-[#0F2342]">
                  Who Should Enrol
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
                  {program.whoShouldEnrol.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F2342]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Course Curriculum */}
              <div className="border-t border-[#E4E0D8] pt-10">
                <h2 className="font-display text-2xl font-semibold text-[#0F2342]">
                  Course Curriculum (Illustrative Syllabus)
                </h2>
                <div className="mt-5 divide-y divide-[#E4E0D8] rounded-lg border border-[#E4E0D8] bg-white">
                  {program.curriculum.map((mod, idx) => {
                    const isOpen = openModuleIdx === idx;
                    return (
                      <div key={mod.code}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenModuleIdx(isOpen ? -1 : idx)}
                          className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left hover:bg-[#FAF9F6]"
                        >
                          <div>
                            <span className="font-mono text-xs text-[#9A742B]">
                              {mod.code} · {mod.durationWeeks} Weeks (Sample)
                            </span>
                            <h3 className="mt-0.5 font-display text-lg font-semibold text-[#0F2342]">
                              {mod.title}
                            </h3>
                          </div>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#0F2342] transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-5">
                            <ul className="space-y-1.5 text-sm text-slate-600">
                              {mod.topics.map((topic) => (
                                <li key={topic} className="flex items-start gap-2">
                                  <span
                                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#B68D40]"
                                    aria-hidden="true"
                                  />
                                  <span>{topic}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Learning Approach */}
              <div className="border-t border-[#E4E0D8] pt-10">
                <h2 className="font-display text-2xl font-semibold text-[#0F2342]">
                  Learning Approach
                </h2>
                <div className="mt-4 space-y-3">
                  {program.learningApproach.map((point, idx) => (
                    <div
                      key={point}
                      className="flex items-start gap-4 rounded-md border border-[#E4E0D8] bg-white p-4"
                    >
                      <span className="font-mono text-xs font-semibold text-[#9A742B]">
                        0{idx + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-slate-700">{point}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lead Faculty Details */}
              {leadFaculty && (
                <div className="border-t border-[#E4E0D8] pt-10">
                  <h2 className="font-display text-2xl font-semibold text-[#0F2342]">
                    Lead Faculty Mentor
                  </h2>
                  <div className="mt-5 grid grid-cols-1 gap-6 rounded-lg border border-[#E4E0D8] bg-white p-6 sm:grid-cols-12">
                    <div className="sm:col-span-4">
                      <MonogramPlate
                        initials={leadFaculty.initials}
                        subtitle={`${leadFaculty.experienceYears} Yrs Exp`}
                        accent="navy"
                      />
                    </div>
                    <div className="sm:col-span-8">
                      <h3 className="font-display text-xl font-semibold text-[#0F2342]">
                        {leadFaculty.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#9A742B]">
                        {leadFaculty.role}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {leadFaculty.credentials}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {leadFaculty.biography}
                      </p>
                      <Link
                        to="/faculty"
                        className="mt-4 inline-block text-xs font-semibold text-[#0F2342] underline decoration-[#B68D40] underline-offset-4"
                      >
                        View Full Faculty Directory
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {/* Program FAQs */}
              <div className="border-t border-[#E4E0D8] pt-10">
                <h2 className="mb-5 font-display text-2xl font-semibold text-[#0F2342]">
                  Frequently Asked Questions
                </h2>
                <FaqAccordion items={program.faqs} />
              </div>
            </div>

            {/* Right 5 Columns: Pre-filled Enquiry Form */}
            <aside className="lg:col-span-5">
              <div className="sticky top-24 rounded-lg border border-[#E4E0D8] bg-white p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-widest text-[#9A742B] uppercase">
                  Program Enquiry
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#0F2342]">
                  Enquire About {program.shortTitle}
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Request upcoming sample batch schedules, syllabus details, or a diagnostic counselling call.
                </p>
                <div className="mt-6">
                  <EnquiryForm
                    mode="admission"
                    defaultProgram={program.shortTitle}
                    compact
                  />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
