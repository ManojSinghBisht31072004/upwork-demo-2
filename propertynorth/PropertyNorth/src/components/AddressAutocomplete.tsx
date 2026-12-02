import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Clock, MapPin, Search, X } from 'lucide-react';
import { PropertyStatusBadge } from '@/components/PropertyStatusBadge';
import { usePropertyState } from '@/context/PropertyContext';
import { getAddressSuggestions } from '@/services/propertyService';
import type { AddressSuggestion, PortalId } from '@/types/property';

interface AddressAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  onSelectProperty: (propertyId: string, label: string) => void;
  onSelectLocation?: (query: string) => void;
  onSubmitQuery?: (query: string) => void;
  portalScope?: PortalId | 'all';
  placeholder?: string;
  inputClassName?: string;
  ariaLabel?: string;
}

export function AddressAutocomplete({
  value,
  onChange,
  onSelectProperty,
  onSelectLocation,
  onSubmitQuery,
  portalScope = 'all',
  placeholder = 'Search address, city, neighbourhood, or postal code (e.g. 142 Rosedale Valley Rd)',
  inputClassName = '',
  ariaLabel = 'Search Canadian address, city, neighbourhood, or postal code',
}: AddressAutocompleteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();
  const { recentSearches, clearRecentSearches } = usePropertyState();

  const suggestions = useMemo(
    () => getAddressSuggestions(value, portalScope),
    [value, portalScope]
  );

  const relevantRecents = useMemo(() => {
    if (value.trim().length > 0) return [];
    return recentSearches.slice(0, 3);
  }, [recentSearches, value]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    setActiveIndex(-1);
  }, [value, isOpen]);

  function handleSelect(item: AddressSuggestion) {
    setIsOpen(false);
    if (item.type === 'property' && item.propertyId) {
      onChange(item.primaryText);
      onSelectProperty(item.propertyId, item.primaryText);
      return;
    }

    const locationText = item.neighbourhood || item.city || item.primaryText;
    onChange(locationText);
    if (onSelectLocation) {
      onSelectLocation(locationText);
    } else if (onSubmitQuery) {
      onSubmitQuery(locationText);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!isOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setIsOpen(true);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    } else if (e.key === 'Enter') {
      if (isOpen && activeIndex >= 0 && suggestions[activeIndex]) {
        e.preventDefault();
        handleSelect(suggestions[activeIndex]);
      } else if (onSubmitQuery) {
        e.preventDefault();
        setIsOpen(false);
        onSubmitQuery(value);
      }
    }
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-label={ariaLabel}
          value={value}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`h-11 w-full rounded-lg border border-slate-200 bg-white pr-9 pl-10 text-sm text-[#0F1F38] placeholder:text-slate-400 focus:border-[#2B5B84] focus:outline-none focus:ring-2 focus:ring-[#2B5B84]/15 ${inputClassName}`}
        />
        {value.length > 0 && (
          <button
            type="button"
            onClick={() => {
              onChange('');
              inputRef.current?.focus();
            }}
            aria-label="Clear search query"
            className="absolute right-2.5 inline-flex h-6 w-6 items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {isOpen && (
        <div
          id={listboxId}
          role="listbox"
          className="absolute top-full right-0 left-0 z-50 mt-1.5 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg"
        >
          {relevantRecents.length > 0 && (
            <div className="border-b border-slate-100 px-3 py-2">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">Recent searches</span>
                <button
                  type="button"
                  onClick={clearRecentSearches}
                  className="text-xs font-medium text-[#2B5B84] hover:underline"
                >
                  Clear
                </button>
              </div>
              <div className="flex flex-col gap-0.5">
                {relevantRecents.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onChange(item.query);
                      if (item.propertyId) {
                        onSelectProperty(item.propertyId, item.query);
                      } else if (onSubmitQuery) {
                        onSubmitQuery(item.query);
                      }
                    }}
                    className="flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                    <span className="truncate">{item.query}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {suggestions.length > 0 ? (
            <div className="max-h-80 overflow-y-auto py-1.5">
              <div className="px-3 py-1 text-xs font-medium text-slate-400">
                {value.trim() ? 'Matching Canadian addresses & locations' : 'Sample Canadian addresses'}
              </div>
              {suggestions.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => handleSelect(item)}
                    className={`flex w-full items-start justify-between gap-3 px-3 py-2.5 text-left transition-colors ${
                      isActive ? 'bg-[#EEF4F9]' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex min-w-0 items-start gap-2.5">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2B5B84]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-[#0F1F38]">
                          {item.primaryText}
                        </div>
                        <div className="truncate text-xs text-slate-500">
                          {item.secondaryText}
                        </div>
                      </div>
                    </div>
                    {item.status && (
                      <div className="pt-0.5 shrink-0">
                        <PropertyStatusBadge status={item.status} />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="px-4 py-6 text-center">
              <p className="text-sm font-medium text-[#0F1F38]">
                No sample addresses match “{value}”
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Try Toronto, Vancouver, Calgary, Ottawa, Montreal, a postal code like M4W 1P8, or a street name such as Rosedale or Bay Street.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
