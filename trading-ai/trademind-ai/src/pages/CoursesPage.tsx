import {Search} from 'lucide-react';
import {useMemo, useState} from 'react';
import CourseCard from '@/components/CourseCard';
import {useAppState} from '@/context/AppContext';
import {COURSES} from '@/data/coursesData';
import type {CourseLevel} from '@/types';

export default function CoursesPage() {
  const {savedCourseIds, enrolledCourseIds} = useAppState();
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState<'All' | CourseLevel>('All');
  const [viewFilter, setViewFilter] = useState<'all' | 'enrolled' | 'saved'>('all');

  const filteredCourses = useMemo(() => {
    return COURSES.filter((course) => {
      if (levelFilter !== 'All' && course.level !== levelFilter) return false;
      if (viewFilter === 'enrolled' && !enrolledCourseIds.includes(course.id)) return false;
      if (viewFilter === 'saved' && !savedCourseIds.includes(course.id)) return false;

      if (search.trim()) {
        const q = search.toLowerCase();
        const matches =
          course.title.toLowerCase().includes(q) ||
          course.category.toLowerCase().includes(q) ||
          course.shortDescription.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [search, levelFilter, viewFilter, enrolledCourseIds, savedCourseIds]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#39F05A]">Course Catalogue</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            Structured Trading Curriculum
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Browse beginner through advanced modules covering equities mechanics, price
            action, risk management, and quantitative strategy evaluation.
          </p>
        </div>
        <div className="text-xs text-slate-400 tabular-nums">
          Showing {filteredCourses.length} of {COURSES.length} courses
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-8 flex flex-col gap-4 rounded-xl border border-white/10 bg-[#0D1722] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <label htmlFor="course-search" className="sr-only">
            Search courses
          </label>
          <input
            id="course-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses by title, skill, or topic..."
            className="w-full rounded-lg border border-white/10 bg-[#070D14] py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-[#39F05A] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Difficulty Tabs */}
          <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#070D14] p-1">
            {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  levelFilter === lvl
                    ? 'bg-[#39F05A] text-[#041008] font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          {/* Collection Filter */}
          <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#070D14] p-1">
            {(
              [
                {key: 'all', label: 'All'},
                {key: 'enrolled', label: 'Enrolled'},
                {key: 'saved', label: 'Saved'},
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setViewFilter(tab.key)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  viewFilter === tab.key
                    ? 'bg-[#16C8F5] text-[#041008] font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Course Grid or Empty State */}
      {filteredCourses.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-white/10 bg-[#0D1722] p-12 text-center">
          <h2 className="font-display text-xl font-semibold text-white">
            No matching courses found
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Try clearing your search term or switching back to All difficulty levels.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setLevelFilter('All');
              setViewFilter('all');
            }}
            className="mt-5 rounded-lg bg-[#39F05A] px-5 py-2 text-sm font-semibold text-[#041008] hover:bg-[#2CD84C]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} showProgress />
          ))}
        </div>
      )}
    </div>
  );
}
