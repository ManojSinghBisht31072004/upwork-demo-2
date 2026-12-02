import { FormEvent, useState } from 'react';
import { Calendar, Clock, MapPin, PlaneTakeoff, Search, Users } from 'lucide-react';
import {
  DEPARTURE_AIRPORTS,
  DEPARTURE_MONTHS,
  TRAVELLER_OPTIONS,
  TRIP_DURATIONS,
} from '../config';
import { DESTINATIONS } from '../data/destinations';
import { SearchCriteria } from '../types/travel';

interface SearchFormProps {
  initialCriteria?: Partial<SearchCriteria>;
  onSearch: (criteria: SearchCriteria) => void;
  variant?: 'hero' | 'compact';
}

export function SearchForm({
  initialCriteria,
  onSearch,
  variant = 'hero',
}: SearchFormProps) {
  const [destination, setDestination] = useState(
    initialCriteria?.destination ?? 'kreta',
  );
  const [departureAirport, setDepartureAirport] = useState(
    initialCriteria?.departureAirport ?? 'Stockholm Arlanda',
  );
  const [departureMonth, setDepartureMonth] = useState(
    initialCriteria?.departureMonth ?? 'all',
  );
  const [durationNights, setDurationNights] = useState(
    initialCriteria?.durationNights ?? 7,
  );
  const [travellerKey, setTravellerKey] = useState(() => {
    const adults = initialCriteria?.adults ?? 2;
    const children = initialCriteria?.children ?? 0;
    return `${adults}-${children}`;
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const [adultsStr, childrenStr] = travellerKey.split('-');
    onSearch({
      destination,
      departureAirport,
      departureMonth,
      durationNights,
      adults: Number(adultsStr) || 2,
      children: Number(childrenStr) || 0,
    });
  };

  const isHero = variant === 'hero';

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white border border-[#242724]/12 ${
        isHero
          ? 'rounded-xl shadow-[0_18px_48px_-16px_rgba(24,61,50,0.22)] p-4 sm:p-5'
          : 'rounded-lg shadow-sm p-3.5 sm:p-4'
      }`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 lg:gap-0 lg:divide-x lg:divide-[#242724]/12 items-stretch">
        {/* Destination */}
        <div className="lg:col-span-3 lg:pr-4 flex flex-col justify-center">
          <label
            htmlFor={`dest-${variant}`}
            className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide uppercase text-[#242724]/60 mb-1"
          >
            <MapPin className="w-3.5 h-3.5 text-[#183D32]" strokeWidth={1.75} />
            Destination
          </label>
          <select
            id={`dest-${variant}`}
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full bg-[#F8F7F3] lg:bg-transparent border border-[#242724]/12 lg:border-0 rounded-md lg:rounded-none px-3 py-2.5 lg:px-0 lg:py-1 text-sm font-medium text-[#242724] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183D32]"
          >
            <option value="alla">Alla destinationer</option>
            {DESTINATIONS.map((dest) => (
              <option key={dest.slug} value={dest.slug}>
                {dest.name}, {dest.country}
              </option>
            ))}
          </select>
        </div>

        {/* Departure Airport */}
        <div className="lg:col-span-3 lg:px-4 flex flex-col justify-center">
          <label
            htmlFor={`airport-${variant}`}
            className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide uppercase text-[#242724]/60 mb-1"
          >
            <PlaneTakeoff className="w-3.5 h-3.5 text-[#183D32]" strokeWidth={1.75} />
            Avreseflygplats
          </label>
          <select
            id={`airport-${variant}`}
            value={departureAirport}
            onChange={(e) => setDepartureAirport(e.target.value)}
            className="w-full bg-[#F8F7F3] lg:bg-transparent border border-[#242724]/12 lg:border-0 rounded-md lg:rounded-none px-3 py-2.5 lg:px-0 lg:py-1 text-sm font-medium text-[#242724] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183D32]"
          >
            {DEPARTURE_AIRPORTS.map((airport) => (
              <option key={airport} value={airport}>
                {airport}
              </option>
            ))}
          </select>
        </div>

        {/* Departure Month / Date */}
        <div className="lg:col-span-2 lg:px-4 flex flex-col justify-center">
          <label
            htmlFor={`month-${variant}`}
            className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide uppercase text-[#242724]/60 mb-1"
          >
            <Calendar className="w-3.5 h-3.5 text-[#183D32]" strokeWidth={1.75} />
            Resedatum
          </label>
          <select
            id={`month-${variant}`}
            value={departureMonth}
            onChange={(e) => setDepartureMonth(e.target.value)}
            className="w-full bg-[#F8F7F3] lg:bg-transparent border border-[#242724]/12 lg:border-0 rounded-md lg:rounded-none px-3 py-2.5 lg:px-0 lg:py-1 text-sm font-medium text-[#242724] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183D32]"
          >
            {DEPARTURE_MONTHS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        {/* Duration */}
        <div className="lg:col-span-1 lg:px-3 flex flex-col justify-center">
          <label
            htmlFor={`nights-${variant}`}
            className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide uppercase text-[#242724]/60 mb-1"
          >
            <Clock className="w-3.5 h-3.5 text-[#183D32]" strokeWidth={1.75} />
            Reslängd
          </label>
          <select
            id={`nights-${variant}`}
            value={durationNights}
            onChange={(e) => setDurationNights(Number(e.target.value))}
            className="w-full bg-[#F8F7F3] lg:bg-transparent border border-[#242724]/12 lg:border-0 rounded-md lg:rounded-none px-3 py-2.5 lg:px-0 lg:py-1 text-sm font-medium text-[#242724] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183D32]"
          >
            <option value={0}>Alla</option>
            {TRIP_DURATIONS.map((nights) => (
              <option key={nights} value={nights}>
                {nights} nätter
              </option>
            ))}
          </select>
        </div>

        {/* Travellers */}
        <div className="lg:col-span-2 lg:px-4 flex flex-col justify-center">
          <label
            htmlFor={`travellers-${variant}`}
            className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide uppercase text-[#242724]/60 mb-1"
          >
            <Users className="w-3.5 h-3.5 text-[#183D32]" strokeWidth={1.75} />
            Resenärer
          </label>
          <select
            id={`travellers-${variant}`}
            value={travellerKey}
            onChange={(e) => setTravellerKey(e.target.value)}
            className="w-full bg-[#F8F7F3] lg:bg-transparent border border-[#242724]/12 lg:border-0 rounded-md lg:rounded-none px-3 py-2.5 lg:px-0 lg:py-1 text-sm font-medium text-[#242724] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183D32]"
          >
            {TRAVELLER_OPTIONS.map((opt) => (
              <option key={opt.label} value={`${opt.adults}-${opt.children}`}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Submit CTA */}
        <div className="lg:col-span-1 lg:pl-3 flex items-center justify-end">
          <button
            type="submit"
            className="w-full lg:w-auto min-h-[46px] px-5 py-3 bg-[#183D32] hover:bg-[#122E25] text-[#F8F7F3] text-sm font-semibold rounded-lg transition-colors duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D32]"
          >
            <Search className="w-4 h-4" strokeWidth={2} />
            <span>Sök resor</span>
          </button>
        </div>
      </div>
    </form>
  );
}
