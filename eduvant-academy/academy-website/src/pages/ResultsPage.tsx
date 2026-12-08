import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { usePageMeta } from '@/src/hooks/usePageMeta';
import { RESULTS_SUMMARY_METRICS, SAMPLE_EXAM_OUTCOMES } from '@/src/data/results';
import { SUCCESS_STORIES } from '@/src/data/stories';
import { ExamOutcomeRow } from '@/src/types';
import { SectionHeading } from '@/src/components/SectionHeading';

const EXAM_FILTERS: ('All' | ExamOutcomeRow['category'])[] = [
  'All',
  'JEE / NEET',
  'CUET',
  'SAT',
  'IELTS',
  'Global Admits',
];

export function ResultsPage() {
  const [selectedExam, setSelectedExam] =
    useState<'All' | ExamOutcomeRow['category']>('All');

  usePageMeta({
    title: 'Results & Achievements (Illustrative Demo) – Eduvant Academy',
    description:
      'Review illustrative sample outcomes, examination benchmarks, and student journeys across JEE, NEET, CUET, Digital SAT, and IELTS.',
  });

  const filteredRows =
    selectedExam === 'All'
      ? SAMPLE_EXAM_OUTCOMES
      : SAMPLE_EXAM_OUTCOMES.filter((row) => row.category === selectedExam);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E4E0D8] bg-[#0F2342] py-14 text-[#FAF9F6] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-[#E6CFA0] uppercase">
            Illustrative Showcase
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold [text-wrap:balance] sm:text-5xl">
            Results &amp; Academic Achievements
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Representative sample outcomes demonstrating the structure of our academic reporting across national competitive exams and international admissions.
          </p>
        </div>
      </section>

      {/* Transparent Demo Disclaimer */}
      <section className="border-b border-[#E4E0D8] bg-[#F4ECD8] py-4">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 text-sm text-[#0F2342] sm:px-6 lg:px-8">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9A742B]" aria-hidden="true" />
          <p>
            <strong>Illustrative Demo Notice:</strong> All student names, scores, ranks, and cohort averages on this page are fictional sample data designed for prototype demonstration and do not represent verified historical admissions results.
          </p>
        </div>
      </section>

      {/* Summary Metrics */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {RESULTS_SUMMARY_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] p-6"
              >
                <p className="font-display text-3xl font-semibold text-[#0F2342] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#9A742B]">{metric.label}</p>
                <p className="mt-1 text-xs text-slate-600">{metric.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable Outcome Table */}
      <section className="border-t border-[#E4E0D8] bg-[#FAF9F6] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Sample Cohort Ledger"
            title="Examination Outcomes by Track (Demo Data)"
            subtitle="Filter by examination category to inspect sample rank, score, and university progression rows."
          />

          <div
            role="tablist"
            aria-label="Filter results by exam"
            className="mt-8 inline-flex flex-wrap items-center gap-1.5 rounded-lg bg-[#EAE6DD] p-1"
          >
            {EXAM_FILTERS.map((cat) => {
              const active = selectedExam === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedExam(cat)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0F2342] text-white'
                      : 'text-slate-700 hover:bg-white hover:text-[#0F2342]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="mt-6 overflow-x-auto rounded-lg border border-[#E4E0D8] bg-white">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-[#E4E0D8] bg-[#F3F1EC] text-xs font-semibold tracking-wider text-[#0F2342] uppercase">
                <tr>
                  <th className="px-6 py-3.5">Student (Sample)</th>
                  <th className="px-6 py-3.5">Examination</th>
                  <th className="px-6 py-3.5">Sample Score / Rank</th>
                  <th className="px-6 py-3.5">Target Progression</th>
                  <th className="px-6 py-3.5">Cycle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EDE6]">
                {filteredRows.map((row) => (
                  <tr key={row.id} className="hover:bg-[#FAF9F6]">
                    <td className="px-6 py-4 font-medium text-[#0F2342]">
                      {row.studentName}
                    </td>
                    <td className="px-6 py-4 text-slate-700">{row.exam}</td>
                    <td className="px-6 py-4 font-mono font-medium text-[#9A742B] tabular-nums">
                      {row.sampleScoreOrRank}
                    </td>
                    <td className="px-6 py-4 text-slate-700">{row.progression}</td>
                    <td className="px-6 py-4 font-mono text-xs text-slate-500 tabular-nums">
                      {row.batchYear}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Featured Student Journeys */}
      <section className="border-t border-[#E4E0D8] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Illustrative Student Reflections"
            title="Preparation Journeys Behind the Numbers"
            action={
              <Link
                to="/success-stories"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2342] hover:text-[#9A742B]"
              >
                <span>Explore All Success Stories</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SUCCESS_STORIES.slice(0, 3).map((story) => (
              <article
                key={story.id}
                className="rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] p-6"
              >
                <p className="text-xs font-semibold text-[#9A742B]">
                  {story.outcomeHeadline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  “{story.quote}”
                </p>
                <div className="mt-5 border-t border-[#E4E0D8] pt-4">
                  <p className="font-display text-base font-semibold text-[#0F2342]">
                    {story.studentName}
                  </p>
                  <p className="text-xs text-slate-500">{story.journeySummary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
