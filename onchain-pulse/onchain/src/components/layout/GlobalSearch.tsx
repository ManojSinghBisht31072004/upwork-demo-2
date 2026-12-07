import { Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PriceChange } from '@/components/common/PriceChange';
import { NetworkGlyph, TokenIcon } from '@/components/common/TokenIcon';
import { useMarket } from '@/context/MarketContext';
import { tokenService } from '@/services/tokenService';
import type { Token } from '@/types/market';
import { formatPrice, truncateAddress } from '@/utils/formatters';

export function GlobalSearch() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { settings } = useMarket();

  const results: Token[] = query.trim() ? tokenService.searchTokens(query).data : [];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (token: Token) => {
    setOpen(false);
    setQuery('');
    navigate(`/token/${token.id}`);
  };

  return (
    <div ref={containerRef} className="relative flex-1 max-w-md min-w-[180px]">
      <div className="relative flex items-center">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActiveIndex(0);
          }}
          onFocus={() => {
            if (query.trim()) setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setOpen(false);
              inputRef.current?.blur();
            } else if (e.key === 'ArrowDown' && results.length > 0) {
              e.preventDefault();
              setActiveIndex((prev) => (prev + 1) % results.length);
            } else if (e.key === 'ArrowUp' && results.length > 0) {
              e.preventDefault();
              setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
            } else if (e.key === 'Enter' && results[activeIndex]) {
              e.preventDefault();
              handleSelect(results[activeIndex]);
            }
          }}
          placeholder="Search tokens, symbols or contract address..."
          aria-label="Search tokens, symbols or contract address"
          className="w-full h-9 pl-9 pr-12 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] focus:border-blue-500 focus:outline-none text-xs sm:text-[13px] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-colors"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setOpen(false);
            }}
            aria-label="Clear search"
            className="absolute right-2.5 p-0.5 text-slate-400 hover:text-slate-900 dark:hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        ) : (
          <kbd className="hidden sm:inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-mono text-slate-500 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded absolute right-2.5 pointer-events-none">
            /
          </kbd>
        )}
      </div>

      {open && query.trim().length > 0 && (
        <div className="absolute left-0 right-0 mt-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden z-50">
          {results.length === 0 ? (
            <div className="px-4 py-5 text-center text-xs text-slate-500 dark:text-slate-400">
              No tokens matched "{query}". Try a name, symbol, or contract prefix.
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-hairline)] max-h-80 overflow-y-auto">
              {results.map((token, idx) => (
                <button
                  key={token.id}
                  type="button"
                  onClick={() => handleSelect(token)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left transition-colors ${
                    idx === activeIndex ? 'bg-[var(--bg-hover)]' : 'hover:bg-[var(--bg-hover)]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <TokenIcon symbol={token.symbol} accentColor={token.accentColor} size="sm" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                          {token.name}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                          {token.symbol}
                        </span>
                        <NetworkGlyph network={token.network} className="w-3 h-3 shrink-0" />
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 truncate">
                        {truncateAddress(token.contractAddress, 8, 6)}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs font-mono tabular-nums text-slate-900 dark:text-slate-100">
                      {formatPrice(token.price, settings.currency)}
                    </div>
                    <PriceChange value={token.change24h} className="text-[11px]" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
