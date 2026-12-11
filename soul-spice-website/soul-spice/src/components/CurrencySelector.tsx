import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CURRENCIES, CURRENCY_LIST, SAMPLE_RATES_NOTICE } from '@/data/currencies';
import { useStore } from '@/context/StoreContext';
import type { CurrencyCode } from '@/types';

interface CurrencySelectorProps {
  compact?: boolean;
}

export function CurrencySelector({ compact = false }: CurrencySelectorProps) {
  const { currency, setCurrency, suggestedCurrency } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const active = CURRENCIES[currency];

  const handleSelect = (code: CurrencyCode) => {
    setCurrency(code);
    setIsOpen(false);
  };

  return (
    <div ref={wrapperRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`Select currency, current currency ${active.code}`}
        className={`inline-flex items-center gap-2 rounded-full border border-[#FFF2D8]/25 bg-[#042419]/80 text-sm font-medium text-[#FFF2D8] transition-colors hover:border-[#FFC928]/70 hover:text-[#FFC928] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC928] whitespace-nowrap shrink-0 ${
          compact ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2'
        }`}
      >
        <span aria-hidden="true">{active.flag}</span>
        <span className="tabular-nums">{active.code}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-150 ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label="Currency options"
          className="absolute right-0 mt-2 w-64 rounded-2xl border border-[#FFF2D8]/15 bg-[#052E20] p-2 shadow-2xl z-50"
        >
          <div className="px-2.5 py-1.5 text-[11px] font-medium text-[#FFF2D8]/70 border-b border-[#FFF2D8]/10 mb-1">
            Display Currency (Sample Rates)
          </div>
          {CURRENCY_LIST.map((option) => {
            const isSelected = option.code === currency;
            const isSuggested = option.code === suggestedCurrency;
            return (
              <button
                key={option.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(option.code)}
                className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                  isSelected
                    ? 'bg-[#FFC928] text-[#073B2A] font-semibold'
                    : 'text-[#FFF2D8] hover:bg-[#FFF2D8]/10'
                }`}
              >
                <span className="flex items-center gap-2 whitespace-nowrap">
                  <span aria-hidden="true">{option.flag}</span>
                  <span>{option.code}</span>
                  <span
                    className={`text-xs ${
                      isSelected ? 'text-[#073B2A]/80' : 'text-[#FFF2D8]/60'
                    }`}
                  >
                    {option.symbol}
                  </span>
                </span>
                {isSuggested && (
                  <span
                    className={`text-[11px] ${
                      isSelected ? 'text-[#073B2A]/80' : 'text-[#FFC928]'
                    }`}
                  >
                    Suggested
                  </span>
                )}
              </button>
            );
          })}
          <p className="mt-1.5 px-2.5 py-1.5 text-[11px] leading-relaxed text-[#FFF2D8]/65 border-t border-[#FFF2D8]/10">
            {SAMPLE_RATES_NOTICE}
          </p>
        </div>
      )}
    </div>
  );
}
