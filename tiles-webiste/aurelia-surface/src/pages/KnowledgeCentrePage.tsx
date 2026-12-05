import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ArchitecturalImage } from '@/components/ArchitecturalImage';
import { ARTICLES } from '@/data/articles';
import { ArticleCategory } from '@/types';

const ARTICLE_CATEGORIES: ('All' | ArticleCategory)[] = [
  'All',
  'Tile Education',
  'Material Guides',
  'Installation Guides',
  'Buying Guides',
  'Design Inspiration',
  'Technical Knowledge',
  'Industry Insights',
];

export function KnowledgeCentrePage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ArticleCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      if (selectedCategory !== 'All' && a.category !== selectedCategory) return false;
      if (
        q &&
        !(
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
        )
      ) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, query]);

  const leadArticle = filtered[0];
  const remainingArticles = filtered.slice(1);

  return (
    <>
      <SeoHead
        title="Knowledge Centre — Technical Tile Guides, Material Education & Specifications"
        description="Explore factual architectural guides on porcelain vs. ceramic tiles, vitrified surfaces, slip ratings, large-format slabs, bathroom waterproofing, and surface maintenance."
      />

      <div className="pt-32 pb-20 lg:pb-28 bg-[#F6F4EF] min-h-screen">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: 'Knowledge Centre' }]} />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs uppercase tracking-[0.18em] text-[#A58B68]">
                Architectural Material Library & Technical Insights
              </p>
              <h1 className="font-serif text-4xl sm:text-6xl text-[#242421]">
                Knowledge Centre
              </h1>
              <p className="text-base sm:text-lg text-[#242421]/75 leading-relaxed">
                Structured technical education, installation benchmarks, and buying guidance for architects, interior designers, contractors, and discerning homeowners.
              </p>
            </div>

            <div className="relative min-w-[260px]">
              <Search className="w-4 h-4 text-[#AAA69E] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides & technical topics..."
                aria-label="Search Knowledge Centre"
                className="w-full bg-white border border-[#E7E0D5] pl-10 pr-4 py-2.5 text-sm text-[#242421] placeholder:text-[#AAA69E] focus:outline-none focus:border-[#A58B68]"
              />
            </div>
          </div>

          {/* 7 Category Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 border-b border-[#E7E0D5]">
            {ARTICLE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs uppercase tracking-[0.12em] border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#242421] text-[#F6F4EF] border-[#242421]'
                    : 'bg-white text-[#242421]/80 border-[#E7E0D5] hover:border-[#A58B68]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white border border-[#E7E0D5] p-12 text-center">
              <p className="font-serif text-2xl text-[#242421] mb-2">
                No technical guides matched your filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setQuery('');
                }}
                className="text-xs uppercase tracking-widest text-[#A58B68] underline underline-offset-4 cursor-pointer"
              >
                Reset Knowledge Centre filters
              </button>
            </div>
          ) : (
            <div className="space-y-16">
              {/* Lead Editorial Feature */}
              {leadArticle && (
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white border border-[#E7E0D5] p-6 sm:p-10">
                  <div className="lg:col-span-7">
                    <Link
                      to={`/knowledge-centre/${leadArticle.slug}`}
                      className="block aspect-[16/10] overflow-hidden bg-[#E7E0D5]"
                    >
                      <ArchitecturalImage
                        src={leadArticle.featuredImage}
                        alt={leadArticle.title}
                        priority
                        className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                      />
                    </Link>
                  </div>
                  <div className="lg:col-span-5 space-y-4">
                    <p className="text-xs uppercase tracking-[0.15em] text-[#A58B68]">
                      Featured Guide · {leadArticle.category}
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-[#242421] leading-tight">
                      <Link
                        to={`/knowledge-centre/${leadArticle.slug}`}
                        className="hover:text-[#A58B68] transition-colors"
                      >
                        {leadArticle.title}
                      </Link>
                    </h2>
                    <p className="text-sm sm:text-base text-[#242421]/75 leading-relaxed">
                      {leadArticle.excerpt}
                    </p>
                    <p className="text-xs text-[#AAA69E] font-mono tabular-nums">
                      {leadArticle.publishedAt} · {leadArticle.readTime}
                    </p>
                    <div className="pt-2">
                      <Link
                        to={`/knowledge-centre/${leadArticle.slug}`}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#242421] text-[#F6F4EF] text-xs uppercase tracking-[0.14em] hover:bg-[#A58B68] transition-colors"
                      >
                        <span>Read Technical Guide</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* Article Grid */}
              {remainingArticles.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {remainingArticles.map((art) => (
                    <article
                      key={art.id}
                      className="bg-white border border-[#E7E0D5] flex flex-col justify-between group"
                    >
                      <div>
                        <Link
                          to={`/knowledge-centre/${art.slug}`}
                          className="block aspect-[4/3] overflow-hidden bg-[#E7E0D5]"
                        >
                          <ArchitecturalImage
                            src={art.featuredImage}
                            alt={art.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        </Link>
                        <div className="p-6 space-y-3">
                          <p className="text-[11px] uppercase tracking-[0.14em] text-[#A58B68]">
                            {art.category} · {art.readTime}
                          </p>
                          <h3 className="font-serif text-2xl text-[#242421] leading-snug group-hover:text-[#A58B68] transition-colors">
                            <Link to={`/knowledge-centre/${art.slug}`}>{art.title}</Link>
                          </h3>
                          <p className="text-sm text-[#242421]/75 leading-relaxed line-clamp-3">
                            {art.excerpt}
                          </p>
                        </div>
                      </div>
                      <div className="px-6 pb-6 pt-3 border-t border-[#E7E0D5] flex items-center justify-between text-xs text-[#242421]/65">
                        <span className="font-mono tabular-nums">{art.publishedAt}</span>
                        <Link
                          to={`/knowledge-centre/${art.slug}`}
                          className="inline-flex items-center gap-1.5 uppercase tracking-[0.13em] font-medium text-[#242421] hover:text-[#A58B68]"
                        >
                          <span>Read Article</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
