import { ArrowUpDown } from 'lucide-react';
import { SortOption } from '../types/travel';

interface SortDropdownProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'recommended', label: 'Rekommenderat' },
  { value: 'price-asc', label: 'Lägsta pris' },
  { value: 'rating-desc', label: 'Högsta betyg' },
  { value: 'flight-asc', label: 'Kortast restid' },
];

export function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <div className="inline-flex items-center gap-2 shrink-0">
      <label
        htmlFor="sort-offers"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#242724]/70 whitespace-nowrap"
      >
        <ArrowUpDown className="w-3.5 h-3.5 text-[#183D32]" strokeWidth={1.75} />
        Sortera:
      </label>
      <select
        id="sort-offers"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="bg-white border border-[#242724]/18 rounded-md px-3 py-2 text-xs sm:text-sm font-medium text-[#242724] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183D32] min-h-[40px]"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
