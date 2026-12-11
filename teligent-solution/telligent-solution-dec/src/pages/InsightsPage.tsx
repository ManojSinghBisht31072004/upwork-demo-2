import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Search, X } from 'lucide-react';
import type { InsightCategory } from '@/src/types';
import { INSIGHTS_ARTICLES } from '@/src/data/insights';
import { useDocumentTitle } from '@/src/utils/seo';
import ImageWithFallback from '@/src/components/ImageWithFallback';

const CATEGORIES: InsightCategory[] = [
  'All',
  'People',
  'Process',
  'Technology',
  'Case Studies',
];

export default function InsightsPage() {
  useDocumentTitle(
    'Insights, Guides & Sample Case Studies',
    'Practical articles, workplace guides and sample case studies across People, Process and Workforce Technology from Telligent Solutions.'
  );

  const [selectedCategory, setSelectedCategory] = useState<InsightCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INSIGHTS_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#092B50] text-white py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-300 mb-6">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-white font-medium">Insights</span>
          </nav>

          <div className="max-w-3xl">
            <div className="text-sm font-semibold text-[#F4729B] mb-2">
              Articles, Guides &amp; Sample Case Studies
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
              Insights
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              Practical perspectives on leadership capability, operational excellence, workforce
              compliance and digital learning for Irish organisations.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="bg-[#F4F6F9] border-b border-slate-200 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter insights by category">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#092B50] text-white'
                      : 'bg-white text-[#092B50] border border-slate-200 hover:border-[#A30D45]/50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles and topics..."
              aria-label="Search insights"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-slate-300 rounded-full text-[#092B50] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#A30D45] focus:border-transparent"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#092B50]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredArticles.length === 0 ? (
            <div className="rounded-xl bg-[#F4F6F9] border border-slate-200 p-10 text-center">
              <h2 className="text-lg font-bold text-[#092B50] mb-2">No matching insights found</h2>
              <p className="text-sm text-slate-600 mb-5">
                Try clearing your search filter or switching to another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-2 bg-[#A30D45] hover:bg-[#870A38] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="group bg-white rounded-xl overflow-hidden border border-slate-200 hover:border-[#A30D45]/50 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <Link to={`/insights/${article.slug}`} className="block aspect-[16/10] overflow-hidden bg-slate-100">
                      <ImageWithFallback
                        src={article.image}
                        alt={article.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </Link>

                    <div className="p-6">
                      <div className="text-xs text-slate-500 mb-2">
                        <span className="font-semibold text-[#A30D45]">{article.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{article.dateLabel}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{article.readTime}</span>
                      </div>

                      <h2 className="text-lg font-bold text-[#092B50] group-hover:text-[#A30D45] transition-colors leading-snug mb-3">
                        <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                      </h2>

                      <p className="text-sm text-slate-600 leading-relaxed">{article.excerpt}</p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500 truncate pr-2">
                      {article.author.name}
                    </span>
                    <Link
                      to={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A30D45] hover:text-[#870A38] whitespace-nowrap shrink-0"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
