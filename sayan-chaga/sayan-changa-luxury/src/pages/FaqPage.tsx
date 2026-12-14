import React, { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQS, FAQItem } from '../data/faqs';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

const CATEGORIES: Array<'All' | FAQItem['category']> = [
  'All',
  'About Chaga',
  'Sourcing & Harvest',
  'Products & Usage',
  'Shipping & Orders',
];

export const FaqPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FAQItem['category']>('All');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, query]);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <main className="bg-[#101B17] text-[#F3EFE5] min-h-screen py-12 sm:py-16">
      <SeoHead
        title="Frequently Asked Questions | Sayan Chaga"
        description="Answers on wild Siberian chaga sourcing, birch harvesting, extract preparation, shipping, and returns."
        canonicalPath="/faq"
        schemas={[faqSchema]}
      />

      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]} />

        <p className="text-xs tracking-[0.2em] uppercase text-[#A58B5E] mb-3">
          Knowledge &amp; Support
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl mb-4">Frequently Asked Questions</h1>
        <p className="text-sm sm:text-base text-[#D8CBB6]/80 mb-10 max-w-2xl">
          Clear answers covering Siberian origin, wild birch harvesting, preparation methods, and prototype storefront details.
        </p>

        {/* Search & Categories */}
        <div className="space-y-5 pb-8 border-b border-[#A58B5E]/20 mb-8">
          <div className="relative">
            <Search className="w-4 h-4 text-[#A58B5E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions (e.g., caffeine, freeze-dried, chunks, shipping)..."
              aria-label="Search FAQ"
              className="w-full bg-[#172820] border border-[#A58B5E]/30 pl-11 pr-4 py-3 text-sm text-[#F3EFE5] placeholder-[#D8CBB6]/45 focus:outline-none focus:border-[#A58B5E]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs tracking-[0.12em] uppercase border transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === category
                    ? 'bg-[#A58B5E] text-[#101B17] border-[#A58B5E] font-semibold'
                    : 'border-[#A58B5E]/30 text-[#D8CBB6] hover:border-[#A58B5E]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Accordions */}
        {filtered.length === 0 ? (
          <div className="border border-[#A58B5E]/20 bg-[#172820]/50 p-10 text-center">
            <p className="font-serif text-2xl mb-2">No questions matched your search</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
              }}
              className="mt-3 px-5 py-2.5 bg-[#A58B5E] text-[#101B17] text-xs font-semibold tracking-[0.14em] uppercase"
            >
              Reset FAQ Filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#F3EFE5]/10 border-y border-[#F3EFE5]/10">
            {filtered.map((item) => {
              const open = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : item.id)}
                    aria-expanded={open}
                    className="w-full py-5 flex items-start justify-between gap-6 text-left group"
                  >
                    <div>
                      <span className="text-[11px] tracking-[0.14em] uppercase text-[#A58B5E] block mb-1">
                        {item.category}
                      </span>
                      <span className="font-serif text-xl sm:text-2xl text-[#F3EFE5] group-hover:text-[#A58B5E] transition-colors">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#A58B5E] shrink-0 mt-2 transition-transform ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="pb-6 text-sm sm:text-base text-[#D8CBB6]/85 leading-relaxed max-w-3xl">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};
