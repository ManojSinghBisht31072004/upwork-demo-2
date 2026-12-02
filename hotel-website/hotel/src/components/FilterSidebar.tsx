import { RotateCcw } from 'lucide-react';
import {
  DEPARTURE_AIRPORTS,
  DEPARTURE_MONTHS,
  TRIP_DURATIONS,
} from '../config';
import { DESTINATIONS } from '../data/destinations';
import {
  AccommodationType,
  FilterState,
  MealPlan,
} from '../types/travel';
import { PriceRangeSlider } from './PriceRangeSlider';

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  activeFilterCount: number;
  priceBounds: { min: number; max: number };
}

const MEAL_PLANS: MealPlan[] = [
  'Endast rum',
  'Frukost ingår',
  'Halvpension',
  'All Inclusive',
];

const ACCOMMODATION_TYPES: AccommodationType[] = [
  'Boutiquehotell',
  'Resorthotell',
  'Lägenhetshotell',
  'Vuxenhotell',
];

const BEACH_DISTANCES = [
  { label: 'Alla avstånd', value: null },
  { label: 'Max 100 m till strand', value: 100 },
  { label: 'Max 250 m till strand', value: 250 },
  { label: 'Max 500 m till strand', value: 500 },
] as const;

export function FilterSidebar({
  filters,
  onChange,
  onReset,
  activeFilterCount,
  priceBounds,
}: FilterSidebarProps) {
  const toggleDuration = (nights: number) => {
    const exists = filters.durations.includes(nights);
    const next = exists
      ? filters.durations.filter((d) => d !== nights)
      : [...filters.durations, nights];
    onChange({ ...filters, durations: next });
  };

  const toggleMealPlan = (plan: MealPlan) => {
    const exists = filters.mealPlans.includes(plan);
    const next = exists
      ? filters.mealPlans.filter((m) => m !== plan)
      : [...filters.mealPlans, plan];
    onChange({ ...filters, mealPlans: next });
  };

  const toggleAccommodation = (type: AccommodationType) => {
    const exists = filters.accommodationTypes.includes(type);
    const next = exists
      ? filters.accommodationTypes.filter((t) => t !== type)
      : [...filters.accommodationTypes, type];
    onChange({ ...filters, accommodationTypes: next });
  };

  return (
    <div className="bg-white border border-[#242724]/10 rounded-lg divide-y divide-[#242724]/10">
      <div className="p-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-editorial text-xl font-semibold text-[#242724]">
            Filtrera resor
          </h2>
          {activeFilterCount > 0 ? (
            <p className="text-xs text-[#183D32] mt-0.5">
              {activeFilterCount} aktiva filter
            </p>
          ) : null}
        </div>
        {activeFilterCount > 0 ? (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#183D32] hover:underline py-1.5 px-2 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Rensa
          </button>
        ) : null}
      </div>

      {/* Destination */}
      <div className="p-5 space-y-2.5">
        <label
          htmlFor="filter-destination"
          className="block text-xs font-semibold uppercase tracking-wider text-[#242724]/70"
        >
          Destination
        </label>
        <select
          id="filter-destination"
          value={filters.destination}
          onChange={(e) => onChange({ ...filters, destination: e.target.value })}
          className="w-full bg-[#F8F7F3] border border-[#242724]/15 rounded-md px-3 py-2 text-sm text-[#242724] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183D32]"
        >
          <option value="alla">Alla destinationer</option>
          {DESTINATIONS.map((dest) => (
            <option key={dest.slug} value={dest.slug}>
              {dest.name} ({dest.country})
            </option>
          ))}
        </select>
      </div>

      {/* Price range */}
      <div className="p-5 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#242724]/70">
          Pris per person
        </p>
        <PriceRangeSlider
          minLimit={priceBounds.min}
          maxLimit={priceBounds.max}
          minValue={filters.minPrice}
          maxValue={filters.maxPrice}
          onChange={(minPrice, maxPrice) =>
            onChange({ ...filters, minPrice, maxPrice })
          }
        />
      </div>

      {/* Departure airport & date */}
      <div className="p-5 space-y-4">
        <div className="space-y-2">
          <label
            htmlFor="filter-airport"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242724]/70"
          >
            Avreseflygplats
          </label>
          <select
            id="filter-airport"
            value={filters.departureAirport}
            onChange={(e) =>
              onChange({ ...filters, departureAirport: e.target.value })
            }
            className="w-full bg-[#F8F7F3] border border-[#242724]/15 rounded-md px-3 py-2 text-sm text-[#242724] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183D32]"
          >
            {DEPARTURE_AIRPORTS.map((airport) => (
              <option key={airport} value={airport}>
                {airport}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="filter-month"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242724]/70"
          >
            Avresedatum
          </label>
          <select
            id="filter-month"
            value={filters.departureMonth}
            onChange={(e) =>
              onChange({ ...filters, departureMonth: e.target.value })
            }
            className="w-full bg-[#F8F7F3] border border-[#242724]/15 rounded-md px-3 py-2 text-sm text-[#242724] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183D32]"
          >
            {DEPARTURE_MONTHS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Trip duration */}
      <div className="p-5 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#242724]/70">
          Reslängd
        </p>
        <div className="grid grid-cols-2 gap-2">
          {TRIP_DURATIONS.map((nights) => {
            const active = filters.durations.includes(nights);
            return (
              <button
                key={nights}
                type="button"
                onClick={() => toggleDuration(nights)}
                className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer min-h-[38px] ${
                  active
                    ? 'bg-[#183D32] text-[#F8F7F3] border-[#183D32]'
                    : 'bg-[#F8F7F3] text-[#242724] border-[#242724]/15 hover:border-[#183D32]'
                }`}
              >
                {nights} nätter
              </button>
            );
          })}
        </div>
      </div>

      {/* Hotel rating */}
      <div className="p-5 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#242724]/70">
          Hotellstandard
        </p>
        <div className="flex flex-col gap-2">
          {[
            { label: 'Alla kategorier', value: null },
            { label: 'Minst 3 stjärnor', value: 3 },
            { label: 'Minst 4 stjärnor', value: 4 },
            { label: 'Endast 5 stjärnor', value: 5 },
          ].map((opt) => (
            <label
              key={opt.label}
              className="inline-flex items-center gap-2.5 text-sm text-[#242724] cursor-pointer py-0.5"
            >
              <input
                type="radio"
                name="hotel-stars"
                checked={filters.minStars === opt.value}
                onChange={() => onChange({ ...filters, minStars: opt.value })}
                className="w-4 h-4 accent-[#183D32]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Meal plan */}
      <div className="p-5 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#242724]/70">
          Måltider
        </p>
        <div className="flex flex-col gap-2">
          {MEAL_PLANS.map((plan) => (
            <label
              key={plan}
              className="inline-flex items-center gap-2.5 text-sm text-[#242724] cursor-pointer py-0.5"
            >
              <input
                type="checkbox"
                checked={filters.mealPlans.includes(plan)}
                onChange={() => toggleMealPlan(plan)}
                className="w-4 h-4 rounded accent-[#183D32]"
              />
              <span>{plan}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Accommodation type */}
      <div className="p-5 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#242724]/70">
          Boendetyp
        </p>
        <div className="flex flex-col gap-2">
          {ACCOMMODATION_TYPES.map((type) => (
            <label
              key={type}
              className="inline-flex items-center gap-2.5 text-sm text-[#242724] cursor-pointer py-0.5"
            >
              <input
                type="checkbox"
                checked={filters.accommodationTypes.includes(type)}
                onChange={() => toggleAccommodation(type)}
                className="w-4 h-4 rounded accent-[#183D32]"
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Beach distance */}
      <div className="p-5 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#242724]/70">
          Avstånd till strand
        </p>
        <div className="flex flex-col gap-2">
          {BEACH_DISTANCES.map((opt) => (
            <label
              key={opt.label}
              className="inline-flex items-center gap-2.5 text-sm text-[#242724] cursor-pointer py-0.5"
            >
              <input
                type="radio"
                name="beach-distance"
                checked={filters.maxBeachDistance === opt.value}
                onChange={() =>
                  onChange({ ...filters, maxBeachDistance: opt.value })
                }
                className="w-4 h-4 accent-[#183D32]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
