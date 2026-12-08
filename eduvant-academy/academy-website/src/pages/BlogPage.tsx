import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { usePageMeta } from '@/src/hooks/usePageMeta';
import { BLOG_ARTICLES } from '@/src/data/blog';
import { BlogCategory } from '@/src/types';

const BLOG_CATEGORIES: ('All' | BlogCategory)[] = [
  'All',
  'Exam Preparation',
  'Study Abroad',
  'IELTS & English',
  'Admissions Strategy',
];

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<'All' | BlogCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  usePageMeta({
    title: 'Resources & Educational Blog – Eduvant Academy',
    description:
      'Read faculty-written exam preparation guides, IELTS writing advice, CUET balancing strategies, and international admissions essays.',
  });

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchCat =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.author.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E4E0D8] bg-[#0F2342] py-14 text-[#FAF9F6] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-[#E6CFA0] uppercase">
            Resources &amp; Insights
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold [text-wrap:balance] sm:text-5xl">
            Educational Guides &amp; Preparation Strategy
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Structured articles from Eduvant subject chairs covering JEE/NEET mock analysis, Digital SAT pacing, IELTS writing clarity, and study-abroad planning.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="border-b border-[#E4E0D8] bg-white py-6">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div
            role="tablist"
            aria-label="Filter articles by topic"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F3F1EC] p-1"
          >
            {BLOG_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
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

          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, topics, authors..."
              aria-label="Search blog articles"
              className="w-full rounded-md border border-[#D4CFC4] bg-[#FAF9F6] py-2 pr-3 pl-9 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#0F2342] focus:bg-white focus:outline-none sm:w-72"
            />
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="bg-[#FAF9F6] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group flex flex-col justify-between rounded-lg border border-[#E4E0D8] bg-white p-6 transition-colors hover:border-[#B68D40]"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#9A742B]">
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h2 className="mt-3 font-display text-2xl font-semibold leading-snug text-[#0F2342]">
                      <Link
                        to={`/blog/${article.slug}`}
                        className="hover:underline hover:decoration-[#B68D40] underline-offset-4"
                      >
                        {article.title}
                      </Link>
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#F0EDE6] pt-4 text-xs text-slate-500">
                    <span>
                      {article.author} · {article.authorRole}
                    </span>
                    <Link
                      to={`/blog/${article.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#0F2342] group-hover:text-[#9A742B] whitespace-nowrap shrink-0"
                    >
                      <span>Read</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-[#E4E0D8] bg-white p-12 text-center">
              <p className="font-display text-2xl font-semibold text-[#0F2342]">
                No matching articles found
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Try another keyword or clear your category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-5 rounded-md bg-[#0F2342] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#18335E]"
              >
                Show All Articles
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
