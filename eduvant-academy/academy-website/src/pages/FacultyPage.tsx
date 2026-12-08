import { useState } from 'react';
import { SITE_CONFIG } from '@/src/config';
import { usePageMeta } from '@/src/hooks/usePageMeta';
import { FACULTY } from '@/src/data/faculty';
import { FacultyMember } from '@/src/types';
import { ImageFrame, MonogramPlate } from '@/src/components/EditorialPlate';
import { useCounselling } from '@/src/components/Layout';

const DEPARTMENTS: ('All' | FacultyMember['department'])[] = [
  'All',
  'STEM & Indian Exams',
  'International & Verbal',
  'Admissions Counselling',
];

export function FacultyPage() {
  const [selectedDept, setSelectedDept] =
    useState<'All' | FacultyMember['department']>('All');
  const { openCounselling } = useCounselling();

  usePageMeta({
    title: 'Faculty & Academic Mentors – Eduvant Academy',
    description:
      'Meet Eduvant Academy’s senior subject chairs and admissions counsellors across JEE, NEET, CUET, Digital SAT, IELTS, and Study Abroad.',
  });

  const visibleFaculty =
    selectedDept === 'All'
      ? FACULTY
      : FACULTY.filter((f) => f.department === selectedDept);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E4E0D8] bg-[#0F2342] py-14 text-[#FAF9F6] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-[#E6CFA0] uppercase">
            Faculty Directory
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold [text-wrap:balance] sm:text-5xl">
            Experienced Subject Chairs &amp; Global Advisors
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Our mentors bring deep academic credentials across Indian institutes of national importance and leading international universities.
          </p>
        </div>
      </section>

      {/* Classroom Banner Split */}
      <section className="border-b border-[#E4E0D8] bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ImageFrame
                src={SITE_CONFIG.images.facultySeminar}
                alt="Senior faculty member leading an interactive seminar class"
              />
            </div>
            <div className="space-y-4 lg:col-span-6">
              <p className="text-xs font-semibold tracking-widest text-[#9A742B] uppercase">
                Mentorship Model
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#0F2342]">
                Direct Access to Senior Faculty Every Week
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Unlike institutions where junior assistants handle doubt resolution, Eduvant’s subject leads personally conduct seminar classes, evaluate mock test error logs, and host weekly office hours.
              </p>
              <button
                type="button"
                onClick={() => openCounselling()}
                className="rounded-md bg-[#0F2342] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#18335E]"
              >
                Request Faculty Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Department Filter + Profiles Grid */}
      <section className="bg-[#FAF9F6] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter faculty by department"
            className="mb-10 inline-flex flex-wrap items-center gap-1.5 rounded-lg bg-[#EAE6DD] p-1"
          >
            {DEPARTMENTS.map((dept) => {
              const active = selectedDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDept(dept)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0F2342] text-white'
                      : 'text-slate-700 hover:bg-white hover:text-[#0F2342]'
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleFaculty.map((member) => (
              <article
                key={member.id}
                className="flex flex-col justify-between rounded-lg border border-[#E4E0D8] bg-white p-6"
              >
                <div>
                  <MonogramPlate
                    initials={member.initials}
                    subtitle={member.department}
                    accent="navy"
                  />
                  <div className="mt-5 flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#9A742B]">{member.role}</span>
                    <span className="font-mono tabular-nums shrink-0">
                      {member.experienceYears} Yrs Exp
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#0F2342]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">{member.credentials}</p>
                  <p className="mt-3 text-sm font-medium text-slate-800">
                    {member.specialisation}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {member.biography}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
