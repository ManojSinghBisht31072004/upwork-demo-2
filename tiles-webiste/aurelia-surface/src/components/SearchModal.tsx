import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';
import { PRODUCTS } from '@/data/products';
import { COLLECTIONS } from '@/data/collections';
import { ARTICLES } from '@/data/articles';
import { PROJECTS } from '@/data/projects';

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useLocale();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) closeSearch();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        products: PRODUCTS.slice(0, 4),
        collections: COLLECTIONS.slice(0, 3),
        articles: ARTICLES.slice(0, 3),
        projects: PROJECTS.slice(0, 2),
      };
    }
    return {
      products: PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.collectionName.toLowerCase().includes(q) ||
          p.color.toLowerCase().includes(q)
      ).slice(0, 6),
      collections: COLLECTIONS.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.materialCategory.toLowerCase().includes(q)
      ).slice(0, 4),
      articles: ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      ).slice(0, 4),
      projects: PROJECTS.filter(
        (pr) =>
          pr.title.toLowerCase().includes(q) ||
          pr.location.toLowerCase().includes(q) ||
          pr.category.toLowerCase().includes(q)
      ).slice(0, 4),
    };
  }, [query]);

  if (!isSearchOpen) return null;

  const hasAny =
    results.products.length +
      results.collections.length +
      results.articles.length +
      results.projects.length >
    0;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#242421]/70 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Site search"
      onClick={closeSearch}
    >
      <div
        className="bg-[#F6F4EF] border border-[#E7E0D5] w-full max-w-3xl p-6 sm:p-8 shadow-2xl mb-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#242421]/20 pb-3 mb-6">
          <Search className="w-5 h-5 text-[#A58B68] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search surfaces, collections, dimensions, guides, or projects..."
            className="w-full bg-transparent text-base sm:text-lg text-[#242421] placeholder:text-[#AAA69E] focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="p-1.5 text-[#242421]/70 hover:text-[#242421] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!hasAny ? (
          <p className="text-sm text-[#242421]/70 py-8 text-center">
            No matching surfaces or architectural guides found for “{query}”.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {results.products.length > 0 && (
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#A58B68] mb-3">
                    {query ? 'Matching Surfaces' : 'Featured Surfaces'}
                  </p>
                  <ul className="divide-y divide-[#E7E0D5]">
                    {results.products.map((p) => (
                      <li key={p.id}>
                        <Link
                          to={`/products/${p.slug}`}
                          onClick={closeSearch}
                          className="py-2.5 flex items-center justify-between group"
                        >
                          <div>
                            <p className="text-sm font-medium text-[#242421] group-hover:text-[#A58B68] transition-colors">
                              {p.name}
                            </p>
                            <p className="text-xs text-[#242421]/60">
                              {p.collectionName} · {p.defaultSize}
                            </p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#AAA69E] group-hover:text-[#A58B68] transition-colors" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {results.collections.length > 0 && (
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#A58B68] mb-3">
                    Collections
                  </p>
                  <ul className="divide-y divide-[#E7E0D5]">
                    {results.collections.map((c) => (
                      <li key={c.id}>
                        <Link
                          to={`/collections/${c.slug}`}
                          onClick={closeSearch}
                          className="py-2.5 flex items-center justify-between group"
                        >
                          <span className="text-sm font-medium text-[#242421] group-hover:text-[#A58B68] transition-colors">
                            {c.name}
                          </span>
                          <span className="text-xs text-[#242421]/55">
                            {c.materialCategory}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="space-y-6">
              {results.articles.length > 0 && (
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#A58B68] mb-3">
                    Knowledge Centre
                  </p>
                  <ul className="divide-y divide-[#E7E0D5]">
                    {results.articles.map((a) => (
                      <li key={a.id}>
                        <Link
                          to={`/knowledge-centre/${a.slug}`}
                          onClick={closeSearch}
                          className="py-2.5 block group"
                        >
                          <p className="text-sm font-medium text-[#242421] group-hover:text-[#A58B68] transition-colors">
                            {a.title}
                          </p>
                          <p className="text-xs text-[#242421]/60">
                            {a.category} · {a.readTime}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {results.projects.length > 0 && (
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#A58B68] mb-3">
                    Architectural Projects
                  </p>
                  <ul className="divide-y divide-[#E7E0D5]">
                    {results.projects.map((pr) => (
                      <li key={pr.id}>
                        <Link
                          to={`/projects/${pr.slug}`}
                          onClick={closeSearch}
                          className="py-2.5 block group"
                        >
                          <p className="text-sm font-medium text-[#242421] group-hover:text-[#A58B68] transition-colors">
                            {pr.title}
                          </p>
                          <p className="text-xs text-[#242421]/60">
                            {pr.category} · {pr.areaSqm}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
