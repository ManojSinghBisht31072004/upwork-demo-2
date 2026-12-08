import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { usePageMeta } from '@/src/hooks/usePageMeta';
import { PROGRAMS } from '@/src/data/programs';
import { LearningMode, ProgramCategory } from '@/src/types';
import { ProgramCard } from '@/src/components/ProgramCard';
import { useCounselling } from '@/src/components/Layout';

const CATEGORIES: ('All' | ProgramCategory)[] = [
  'All',
  'Indian Competitive',
  'International Entrance',
  'English Proficiency',
  'Study Abroad',
];

const MODES: ('All' | LearningMode)[] = ['All', 'Classroom', 'Live Online', 'Hybrid'];

export function ProgramsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProgramCategory>('All');
  const [selectedMode, setSelectedMode] = useState<'All' | LearningMode>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { openCounselling } = useCounselling();

  usePageMeta({
    title: 'Academic Programs – Eduvant Academy | JEE, NEET, CUET, SAT, IELTS',
    description:
      'Explore structured coaching tracks for Indian competitive exams, SAT, IELTS, and global university admissions at Eduvant Academy.',
  });

  const filteredPrograms = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROGRAMS.filter((prog) => {
      const matchesCategory =
        selectedCategory === 'All' || prog.category === selectedCategory;
      const matchesMode =
        selectedMode === 'All' || prog.modes.includes(selectedMode);
      const matchesQuery =
        !query ||
        prog.title.toLowerCase().includes(query) ||
        prog.shortDescription.toLowerCase().includes(query) ||
        prog.subCategory.toLowerCase().includes(query) ||
        prog.category.toLowerCase().includes(query);

      return matchesCategory && matchesMode && matchesQuery;
    });
  }, [selectedCategory, selectedMode, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedMode('All');
    setSearchQuery('');
  };

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-[#E4E0D8] bg-[#0F2342] py-14 text-[#FAF9F6] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-[#E6CFA0] uppercase">
            Academic Catalog
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold [text-wrap:balance] sm:text-5xl">
            Competitive Exam &amp; Global Readiness Programs
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Filter by examination category or delivery mode to review curriculum modules, batch structure, and sample timelines.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-[#E4E0D8] bg-white py-6">
        <div className="mx-auto max-w-7xl space-y-4 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            {/* Category Segmented Tabs */}
            <div
              role="tablist"
              aria-label="Filter programs by category"
              className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F3F1EC] p-1"
            >
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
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

            {/* Search + Mode Filter */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search JEE, IELTS, SAT..."
                  aria-label="Search programs"
                  className="w-full rounded-md border border-[#D4CFC4] bg-[#FAF9F6] py-2 pr-3 pl-9 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#0F2342] focus:bg-white focus:outline-none sm:w-56"
                />
              </div>

              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <select
                  aria-label="Filter by learning mode"
                  value={selectedMode}
                  onChange={(e) => setSelectedMode(e.target.value as 'All' | LearningMode)}
                  className="rounded-md border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm text-[#111827] focus:border-[#0F2342] focus:outline-none"
                >
                  {MODES.map((m) => (
                    <option key={m} value={m}>
                      {m === 'All' ? 'All Modes' : m}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500">
            <p className="tabular-nums">
              Showing {filteredPrograms.length} of {PROGRAMS.length} academic programs
            </p>
            {(selectedCategory !== 'All' || selectedMode !== 'All' || searchQuery) && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-semibold text-[#0F2342] hover:text-[#9A742B]"
              >
                Reset all filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="bg-[#FAF9F6] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredPrograms.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPrograms.map((program) => (
                <ProgramCard key={program.slug} program={program} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-[#E4E0D8] bg-white p-12 text-center">
              <p className="font-display text-2xl font-semibold text-[#0F2342]">
                No programs match your current filters
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Try clearing your search term or switching back to all examination tracks.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-md bg-[#0F2342] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#18335E]"
              >
                Show All Programs
              </button>
            </div>
          )}

          {/* Bottom Counselling Prompt */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-lg border border-[#E4E0D8] bg-white p-8 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#9A742B] uppercase">
                Unsure Which Track Fits Best?
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#0F2342]">
                Speak with an Academic Counsellor
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Receive an objective recommendation comparing Indian competitive exams and study-abroad timelines.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openCounselling()}
              className="rounded-md bg-[#0F2342] px-5 py-3 text-sm font-semibold text-white hover:bg-[#18335E] whitespace-nowrap shrink-0"
            >
              Book Counselling Session
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
