import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { JOURNAL_ARTICLES } from '../data/journal';
import { FAQS } from '../data/faqs';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        products: PRODUCTS.slice(0, 4),
        articles: JOURNAL_ARTICLES,
        faqs: [],
      };
    }
    return {
      products: PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      ),
      articles: JOURNAL_ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      ),
      faqs: FAQS.filter(
        (f) =>
          f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
      ).slice(0, 3),
    };
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#101B17]/95 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Search Sayan Chaga"
    >
      <div className="max-w-4xl mx-auto px-6 py-10 sm:py-16">
        <div className="flex items-center justify-between border-b border-[#A58B5E]/30 pb-4 mb-10">
          <div className="flex items-center gap-3 flex-1">
            <Search className="w-5 h-5 text-[#A58B5E] shrink-0" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search extracts, wild chaga tea, harvesting, preparation..."
              className="w-full bg-transparent text-[#F3EFE5] placeholder-[#D8CBB6]/45 text-lg sm:text-2xl font-serif focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-2 text-[#D8CBB6] hover:text-[#F3EFE5] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A58B5E]"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <p className="text-xs tracking-[0.16em] uppercase text-[#A58B5E] mb-4">
              {query ? 'Matching Products' : 'Featured Formulations'}
            </p>
            {results.products.length === 0 ? (
              <p className="text-sm text-[#D8CBB6]/65">No matching formulations found.</p>
            ) : (
              <div className="divide-y divide-[#F3EFE5]/10">
                {results.products.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    onClick={onClose}
                    className="py-3.5 flex items-center justify-between gap-4 group"
                  >
                    <div>
                      <p className="font-serif text-lg text-[#F3EFE5] group-hover:text-[#A58B5E] transition-colors">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#D8CBB6]/70">
                        {product.category} · ${product.pricePlaceholder.toFixed(2)}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#A58B5E] opacity-70 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="text-xs tracking-[0.16em] uppercase text-[#A58B5E] mb-4">
              Journal &amp; Botanical Guides
            </p>
            {results.articles.length === 0 && results.faqs.length === 0 ? (
              <p className="text-sm text-[#D8CBB6]/65">No matching editorial guides found.</p>
            ) : (
              <div className="divide-y divide-[#F3EFE5]/10">
                {results.articles.map((article) => (
                  <Link
                    key={article.slug}
                    to={`/journal/${article.slug}`}
                    onClick={onClose}
                    className="py-3.5 flex items-center justify-between gap-4 group"
                  >
                    <div>
                      <p className="font-serif text-lg text-[#F3EFE5] group-hover:text-[#A58B5E] transition-colors">
                        {article.title}
                      </p>
                      <p className="text-xs text-[#D8CBB6]/70">
                        {article.category} · {article.readingTime}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#A58B5E] opacity-70 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
                {results.faqs.map((faq) => (
                  <Link
                    key={faq.id}
                    to="/faq"
                    onClick={onClose}
                    className="py-3.5 block group"
                  >
                    <p className="text-sm text-[#F3EFE5] group-hover:text-[#A58B5E] transition-colors">
                      {faq.question}
                    </p>
                    <p className="text-xs text-[#D8CBB6]/65 mt-1">FAQ · {faq.category}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
