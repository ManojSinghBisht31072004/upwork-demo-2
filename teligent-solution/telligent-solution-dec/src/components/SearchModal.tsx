import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { SERVICES, PILLAR_OVERVIEWS } from '@/src/data/services';
import { INSIGHTS_ARTICLES } from '@/src/data/insights';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchEntry {
  title: string;
  subtitle: string;
  category: string;
  path: string;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const entries: SearchEntry[] = useMemo(() => {
    const overviews = Object.values(PILLAR_OVERVIEWS).map((p) => ({
      title: `${p.label} Overview`,
      subtitle: p.headline,
      category: 'Practice Pillar',
      path: p.path,
    }));

    const services = SERVICES.map((s) => ({
      title: s.title,
      subtitle: s.heroSummary,
      category: `${s.pillarLabel} Service`,
      path: s.path,
    }));

    const articles = INSIGHTS_ARTICLES.map((a) => ({
      title: a.title,
      subtitle: a.excerpt,
      category: `Insights · ${a.category}`,
      path: `/insights/${a.slug}`,
    }));

    const companyPages: SearchEntry[] = [
      {
        title: 'About Telligent Solutions',
        subtitle: 'Leadership profiles, specialist partners (MELA Safety, HiBob) and working approach.',
        category: 'Company',
        path: '/about',
      },
      {
        title: 'Contact & Enquire',
        subtitle: 'Start a conversation with Telligent Solutions in Ireland.',
        category: 'Company',
        path: '/contact',
      },
    ];

    return [...overviews, ...services, ...articles, ...companyPages];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 6);
    return entries.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [entries, query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#092B50]/60 backdrop-blur-xs pt-20 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search Telligent Solutions"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
          <Search className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, MELA Safety, TalentLMS, HiBob, or insights..."
            className="w-full text-sm text-[#092B50] placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-2 rounded-lg text-slate-500 hover:text-[#092B50] hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100">
          {results.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-slate-500">
              No matching services or articles found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-[#F4F6F9] transition-colors group"
              >
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[#A30D45] mb-0.5">{item.category}</div>
                  <div className="text-sm font-semibold text-[#092B50] truncate group-hover:text-[#A30D45] transition-colors">
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-600 truncate mt-0.5">{item.subtitle}</div>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-slate-400 group-hover:text-[#A30D45] shrink-0 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
