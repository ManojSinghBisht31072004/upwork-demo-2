import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { JOURNAL_ARTICLES, JournalArticle } from '../data/journal';
import { SafeEditorialImage } from '../components/ProductVesselVisual';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

const CATEGORIES: Array<'All' | JournalArticle['category']> = [
  'All',
  'Botany',
  'Origin & Harvest',
  'Preparation',
];

export const JournalPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | JournalArticle['category']>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOURNAL_ARTICLES.filter((a) => {
      const catOk = selectedCategory === 'All' || a.category === selectedCategory;
      const qOk =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [selectedCategory, query]);

  const lead = filtered[0];
  const rest = filtered.slice(1);

  return (
    <main className="bg-[#F3EFE5] text-[#292722] min-h-screen py-12 sm:py-16">
      <SeoHead
        title="The Sayan Journal — Siberian Botany, Harvesting & Preparation | Sayan Chaga"
        description="Editorial essays on wild Siberian chaga biology, winter forest harvesting in the Sayan region, and traditional preparation rituals."
        canonicalPath="/journal"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Journal' }]} tone="light" />

        <div className="max-w-3xl mb-10">
          <p className="text-xs tracking-[0.2em] uppercase text-[#7B8063] mb-3">
            The Sayan Journal
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#172820]">
            Field Notes &amp; Botanical Essays
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#292722]/80 leading-relaxed">
            Proposed editorial guides exploring Siberian birch ecology, selective winter gathering, and traditional preparation without clinical exaggeration.
          </p>
        </div>

        {/* Category Navigation + Search */}
        <div className="border-y border-[#292722]/15 py-4 mb-12 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs tracking-[0.12em] uppercase transition-colors border whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#172820] text-[#F3EFE5] border-[#172820]'
                    : 'border-[#292722]/20 text-[#292722]/75 hover:border-[#172820]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#7B8063] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search essays..."
              aria-label="Search journal essays"
              className="bg-white/70 border border-[#292722]/20 pl-9 pr-4 py-2 text-xs text-[#292722] placeholder-[#292722]/45 focus:outline-none focus:border-[#172820] w-full md:w-64"
            />
          </div>
        </div>

        {!lead ? (
          <div className="border border-[#292722]/15 bg-white/60 p-12 text-center">
            <p className="font-serif text-3xl text-[#172820] mb-2">No matching essays</p>
            <p className="text-sm text-[#292722]/70 mb-5">Try another keyword or clear the filter.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
              }}
              className="px-5 py-2.5 bg-[#172820] text-[#F3EFE5] text-xs tracking-[0.14em] uppercase"
            >
              Show All Essays
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Featured Lead Article */}
            <article className="grid lg:grid-cols-12 border border-[#292722]/15 bg-white/65 overflow-hidden group">
              <Link to={`/journal/${lead.slug}`} className="lg:col-span-7 aspect-[16/10] overflow-hidden block">
                <SafeEditorialImage
                  src={lead.heroImage}
                  alt={lead.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs tracking-[0.14em] uppercase text-[#7B8063]">
                    Featured · {lead.category} · {lead.readingTime}
                  </p>
                  <Link to={`/journal/${lead.slug}`}>
                    <h2 className="font-serif text-3xl sm:text-4xl text-[#172820] mt-3 group-hover:text-[#A58B5E] transition-colors">
                      {lead.title}
                    </h2>
                  </Link>
                  <p className="mt-4 text-sm sm:text-base text-[#292722]/80 leading-relaxed">
                    {lead.excerpt}
                  </p>
                </div>
                <div className="mt-8 pt-5 border-t border-[#292722]/10 flex items-center justify-between">
                  <span className="text-xs text-[#292722]/60">{lead.publishedPlaceholder}</span>
                  <Link
                    to={`/journal/${lead.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-[#172820] font-semibold hover:text-[#A58B5E]"
                  >
                    Read Essay <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Remaining Articles */}
            {rest.length > 0 && (
              <div className="grid md:grid-cols-2 gap-8">
                {rest.map((article) => (
                  <article
                    key={article.slug}
                    className="border border-[#292722]/15 bg-white/65 overflow-hidden flex flex-col group"
                  >
                    <Link to={`/journal/${article.slug}`} className="aspect-[16/10] overflow-hidden block">
                      <SafeEditorialImage
                        src={article.heroImage}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>
                    <div className="p-7 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs tracking-[0.14em] uppercase text-[#7B8063]">
                          {article.category} · {article.readingTime}
                        </p>
                        <Link to={`/journal/${article.slug}`}>
                          <h3 className="font-serif text-3xl text-[#172820] mt-2 group-hover:text-[#A58B5E] transition-colors">
                            {article.title}
                          </h3>
                        </Link>
                        <p className="mt-3 text-sm text-[#292722]/80 leading-relaxed">
                          {article.excerpt}
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-[#292722]/10 flex items-center justify-between">
                        <span className="text-xs text-[#292722]/60">{article.publishedPlaceholder}</span>
                        <Link
                          to={`/journal/${article.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-[#172820] font-semibold hover:text-[#A58B5E]"
                        >
                          Read Essay <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
};
