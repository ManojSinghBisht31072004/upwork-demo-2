import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, Search } from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { INSTRUMENT_CATEGORIES } from '@/src/data/mockData';
import type { DifficultyLevel, InstrumentCategory } from '@/src/types';
import { Navbar } from '@/src/components/Navbar';
import { Footer } from '@/src/components/Footer';
import { CourseCard } from '@/src/components/CourseCard';

export function CoursesPage() {
  const { courses } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState<InstrumentCategory | 'All'>(
    (searchParams.get('category') as InstrumentCategory) || 'All'
  );
  const [level, setLevel] = useState<DifficultyLevel | 'All'>('All');
  const [maxPrice, setMaxPrice] = useState<string>('all');
  const [minRating, setMinRating] = useState<number>(0);
  const [durationFilter, setDurationFilter] = useState<string>('all');

  useEffect(() => {
    const paramCat = searchParams.get('category') as InstrumentCategory | null;
    if (paramCat && INSTRUMENT_CATEGORIES.includes(paramCat)) {
      setCategory(paramCat);
    }
  }, [searchParams]);

  const publishedCourses = useMemo(
    () => courses.filter((c) => c.status === 'published'),
    [courses]
  );

  const filteredCourses = useMemo(() => {
    return publishedCourses.filter((c) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.instructorName.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q);
      const matchesCategory = category === 'All' || c.category === category;
      const matchesLevel = level === 'All' || c.level === level;
      const matchesPrice =
        maxPrice === 'all' ||
        (maxPrice === 'under85' && c.price < 85) ||
        (maxPrice === '85to105' && c.price >= 85 && c.price <= 105) ||
        (maxPrice === 'over105' && c.price > 105);
      const matchesRating = c.rating >= minRating;
      const matchesDuration =
        durationFilter === 'all' ||
        (durationFilter === 'short' && c.durationHours <= 8.5) ||
        (durationFilter === 'medium' && c.durationHours > 8.5 && c.durationHours <= 11.5) ||
        (durationFilter === 'long' && c.durationHours > 11.5);

      return (
        matchesQuery &&
        matchesCategory &&
        matchesLevel &&
        matchesPrice &&
        matchesRating &&
        matchesDuration
      );
    });
  }, [publishedCourses, query, category, level, maxPrice, minRating, durationFilter]);

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setLevel('All');
    setMaxPrice('all');
    setMinRating(0);
    setDurationFilter('all');
    setSearchParams({});
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#202722]">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#C47B50]">Course Catalogue</p>
          <h1 className="mt-1.5 font-serif text-3xl font-medium text-[#102D26] sm:text-4xl">
            Structured Music Courses
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#555E58]">
            Filter by instrument, skill level, duration, rating, and tuition to find your ideal musical mentor.
          </p>
        </div>

        {/* Category Segmented Filter Buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCategory('All')}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              category === 'All'
                ? 'bg-[#102D26] text-[#F8F5EF]'
                : 'border border-[#E5E0D6] bg-white text-[#202722] hover:border-[#102D26]'
            }`}
          >
            All Instruments
          </button>
          {INSTRUMENT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                category === cat
                  ? 'bg-[#102D26] text-[#F8F5EF]'
                  : 'border border-[#E5E0D6] bg-white text-[#202722] hover:border-[#102D26]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search & Secondary Filters Bar */}
        <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-[#E5E0D6] bg-white p-4 sm:grid-cols-2 lg:grid-cols-12">
          <div className="relative sm:col-span-2 lg:col-span-4">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#555E58]" />
            <label htmlFor="course-search" className="sr-only">
              Search courses or instructors
            </label>
            <input
              id="course-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses, repertoire, or instructors..."
              className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] py-2 pl-9 pr-3 text-sm text-[#202722] placeholder:text-[#555E58]/70 focus:border-[#102D26] focus:outline-none"
            />
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="level-filter" className="sr-only">Difficulty level</label>
            <select
              id="level-filter"
              value={level}
              onChange={(e) => setLevel(e.target.value as DifficultyLevel | 'All')}
              className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3 py-2 text-sm text-[#202722] focus:border-[#102D26] focus:outline-none"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="price-filter" className="sr-only">Price range</label>
            <select
              id="price-filter"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3 py-2 text-sm text-[#202722] focus:border-[#102D26] focus:outline-none"
            >
              <option value="all">Any Price</option>
              <option value="under85">Under $85</option>
              <option value="85to105">$85 – $105</option>
              <option value="over105">Over $105</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="rating-filter" className="sr-only">Minimum rating</label>
            <select
              id="rating-filter"
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3 py-2 text-sm text-[#202722] focus:border-[#102D26] focus:outline-none"
            >
              <option value={0}>Any Rating</option>
              <option value={4.9}>4.9 & above</option>
              <option value={4.8}>4.8 & above</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="duration-filter" className="sr-only">Course duration</label>
            <select
              id="duration-filter"
              value={durationFilter}
              onChange={(e) => setDurationFilter(e.target.value)}
              className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3 py-2 text-sm text-[#202722] focus:border-[#102D26] focus:outline-none"
            >
              <option value="all">Any Duration</option>
              <option value="short">Up to 8.5 hrs</option>
              <option value="medium">8.5 – 11.5 hrs</option>
              <option value="long">11.5+ hrs</option>
            </select>
          </div>
        </div>

        {/* Results Meta */}
        <div className="mt-6 flex items-center justify-between text-xs text-[#555E58]">
          <p className="tabular-nums">
            Showing <span className="font-semibold text-[#202722]">{filteredCourses.length}</span> of{' '}
            {publishedCourses.length} courses
          </p>
          {(query || category !== 'All' || level !== 'All' || maxPrice !== 'all' || minRating > 0 || durationFilter !== 'all') && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 font-medium text-[#C47B50] hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset filters
            </button>
          )}
        </div>

        {/* Course Grid or Empty State */}
        {filteredCourses.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#E5E0D6] bg-white p-12 text-center">
            <h2 className="font-serif text-xl font-medium text-[#102D26]">
              No courses match your current filters
            </h2>
            <p className="mt-2 text-sm text-[#555E58]">
              Try clearing one of the filters or exploring another instrument studio.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 rounded-lg bg-[#102D26] px-5 py-2.5 text-sm font-medium text-[#F8F5EF] hover:bg-[#1A4238]"
            >
              Show All Courses
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
