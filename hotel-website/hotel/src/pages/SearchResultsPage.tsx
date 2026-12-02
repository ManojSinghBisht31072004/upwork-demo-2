import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import { FilterSidebar } from '../components/FilterSidebar';
import { SearchForm } from '../components/SearchForm';
import { SortDropdown } from '../components/SortDropdown';
import { TravelOfferCard } from '../components/TravelOfferCard';
import { DESTINATIONS } from '../data/destinations';
import { TRAVEL_OFFERS } from '../data/offers';
import {
  AccommodationType,
  FilterState,
  SearchCriteria,
  SortOption,
} from '../types/travel';
import { formatTravellersLabel } from '../utils/formatters';

interface SearchResultsPageProps {
  isSaved: (id: string) => boolean;
  onToggleSave: (id: string) => void;
}

const PRICE_MIN_LIMIT = 5000;
const PRICE_MAX_LIMIT = 16000;
const PAGE_SIZE = 6;

export function SearchResultsPage({
  isSaved,
  onToggleSave,
}: SearchResultsPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const initialDest = searchParams.get('destination') || 'alla';
  const initialAirport = searchParams.get('airport') || 'Alla flygplatser';
  const initialMonth = searchParams.get('month') || 'all';
  const initialNights = Number(searchParams.get('nights') || '0');
  const initialAdults = Number(searchParams.get('adults') || '2');
  const initialChildren = Number(searchParams.get('children') || '0');
  const initialType = searchParams.get('type') as AccommodationType | null;

  const [filters, setFilters] = useState<FilterState>(() => ({
    destination: initialDest,
    minPrice: PRICE_MIN_LIMIT,
    maxPrice: PRICE_MAX_LIMIT,
    departureAirport: initialAirport,
    departureMonth: initialMonth,
    durations: initialNights > 0 ? [initialNights] : [],
    minStars: null,
    mealPlans: [],
    accommodationTypes: initialType ? [initialType] : [],
    maxBeachDistance: null,
  }));

  // Sync URL query params if user navigates via header or destination links
  useEffect(() => {
    const dest = searchParams.get('destination') || 'alla';
    const airport = searchParams.get('airport') || 'Alla flygplatser';
    const month = searchParams.get('month') || 'all';
    const nights = Number(searchParams.get('nights') || '0');
    const type = searchParams.get('type') as AccommodationType | null;

    setFilters((prev) => ({
      ...prev,
      destination: dest,
      departureAirport: airport,
      departureMonth: month,
      durations: nights > 0 ? [nights] : [],
      accommodationTypes: type ? [type] : [],
    }));
    setVisibleCount(PAGE_SIZE);
  }, [searchParams]);

  const handleTopSearch = (criteria: SearchCriteria) => {
    const params = new URLSearchParams();
    if (criteria.destination && criteria.destination !== 'alla') {
      params.set('destination', criteria.destination);
    }
    if (criteria.departureAirport && criteria.departureAirport !== 'Alla flygplatser') {
      params.set('airport', criteria.departureAirport);
    }
    if (criteria.departureMonth && criteria.departureMonth !== 'all') {
      params.set('month', criteria.departureMonth);
    }
    if (criteria.durationNights > 0) {
      params.set('nights', String(criteria.durationNights));
    }
    params.set('adults', String(criteria.adults));
    if (criteria.children > 0) {
      params.set('children', String(criteria.children));
    }
    setSearchParams(params);
  };

  const resetFilters = () => {
    setFilters({
      destination: 'alla',
      minPrice: PRICE_MIN_LIMIT,
      maxPrice: PRICE_MAX_LIMIT,
      departureAirport: 'Alla flygplatser',
      departureMonth: 'all',
      durations: [],
      minStars: null,
      mealPlans: [],
      accommodationTypes: [],
      maxBeachDistance: null,
    });
    setSearchParams({});
    setVisibleCount(PAGE_SIZE);
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.destination !== 'alla') count++;
    if (filters.minPrice > PRICE_MIN_LIMIT || filters.maxPrice < PRICE_MAX_LIMIT) count++;
    if (filters.departureAirport !== 'Alla flygplatser') count++;
    if (filters.departureMonth !== 'all') count++;
    if (filters.durations.length > 0) count++;
    if (filters.minStars !== null) count++;
    if (filters.mealPlans.length > 0) count++;
    if (filters.accommodationTypes.length > 0) count++;
    if (filters.maxBeachDistance !== null) count++;
    return count;
  }, [filters]);

  const filteredAndSortedOffers = useMemo(() => {
    const filtered = TRAVEL_OFFERS.filter((offer) => {
      if (
        filters.destination !== 'alla' &&
        offer.destinationSlug !== filters.destination
      ) {
        return false;
      }
      if (
        offer.pricePerPerson < filters.minPrice ||
        offer.pricePerPerson > filters.maxPrice
      ) {
        return false;
      }
      if (
        filters.departureAirport !== 'Alla flygplatser' &&
        offer.departureAirport !== filters.departureAirport
      ) {
        return false;
      }
      if (
        filters.departureMonth !== 'all' &&
        offer.departureMonth !== filters.departureMonth
      ) {
        return false;
      }
      if (
        filters.durations.length > 0 &&
        !filters.durations.includes(offer.durationNights)
      ) {
        return false;
      }
      if (filters.minStars !== null && offer.starRating < filters.minStars) {
        return false;
      }
      if (
        filters.mealPlans.length > 0 &&
        !filters.mealPlans.includes(offer.mealPlan)
      ) {
        return false;
      }
      if (
        filters.accommodationTypes.length > 0 &&
        !filters.accommodationTypes.includes(offer.accommodationType)
      ) {
        return false;
      }
      if (
        filters.maxBeachDistance !== null &&
        offer.beachDistanceMeters > filters.maxBeachDistance
      ) {
        return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.pricePerPerson - b.pricePerPerson;
        case 'rating-desc':
          return b.guestRating - a.guestRating;
        case 'flight-asc':
          return a.flightDurationMinutes - b.flightDurationMinutes;
        case 'recommended':
        default:
          return b.recommendedScore - a.recommendedScore;
      }
    });
  }, [filters, sortBy]);

  const displayedOffers = filteredAndSortedOffers.slice(0, visibleCount);
  const hasMore = visibleCount < filteredAndSortedOffers.length;

  const destinationTitle = useMemo(() => {
    if (filters.destination === 'alla') return 'Alla resmål';
    return (
      DESTINATIONS.find((d) => d.slug === filters.destination)?.name ||
      'Vald destination'
    );
  }, [filters.destination]);

  const summaryParts = [
    destinationTitle,
    filters.departureAirport !== 'Alla flygplatser'
      ? `Från ${filters.departureAirport}`
      : 'Alla svenska avreseflygplatser',
    filters.durations.length === 1
      ? `${filters.durations[0]} nätter`
      : 'Flexibel reslängd',
    formatTravellersLabel(initialAdults, initialChildren),
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 space-y-8">
      {/* Breadcrumb & Search Header */}
      <div className="space-y-4">
        <nav aria-label="Brödsmulor" className="flex items-center gap-1.5 text-xs text-[#242724]/65">
          <Link to="/" className="hover:text-[#183D32] transition-colors">
            Hem
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#242724]/40" />
          <Link to="/resor" className="hover:text-[#183D32] transition-colors">
            Sökresultat
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#242724]/40" />
          <span className="font-medium text-[#242724]">{destinationTitle}</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#242724] tracking-tight">
              Paketresor till {destinationTitle}
            </h1>
            <p className="text-sm text-[#242724]/75">
              {summaryParts.join(' · ')}
            </p>
          </div>
          <p className="text-sm font-medium text-[#183D32] tabular-nums">
            {filteredAndSortedOffers.length}{' '}
            {filteredAndSortedOffers.length === 1 ? 'erbjudande matchar' : 'erbjudanden matchar'}
          </p>
        </div>

        {/* Editable Search Bar */}
        <SearchForm
          key={`${initialDest}-${initialAirport}-${initialMonth}-${initialNights}-${initialAdults}-${initialChildren}`}
          variant="compact"
          initialCriteria={{
            destination: filters.destination,
            departureAirport: filters.departureAirport,
            departureMonth: filters.departureMonth,
            durationNights: filters.durations[0] ?? 0,
            adults: initialAdults,
            children: initialChildren,
          }}
          onSearch={handleTopSearch}
        />
      </div>

      {/* Main Comparison Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <FilterSidebar
            filters={filters}
            onChange={(next) => {
              setFilters(next);
              setVisibleCount(PAGE_SIZE);
            }}
            onReset={resetFilters}
            activeFilterCount={activeFilterCount}
            priceBounds={{ min: PRICE_MIN_LIMIT, max: PRICE_MAX_LIMIT }}
          />
        </aside>

        {/* Results Column */}
        <div className="lg:col-span-9 space-y-5">
          {/* Toolbar: Mobile Filter Trigger + Sort */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-[#242724]/10 rounded-lg px-4 py-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 bg-[#F8F7F3] border border-[#242724]/15 rounded-md text-xs font-semibold text-[#242724] min-h-[40px] cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#183D32]" />
                <span>Filtrera</span>
                {activeFilterCount > 0 ? (
                  <span className="tabular-nums text-[#183D32]">({activeFilterCount})</span>
                ) : null}
              </button>

              <p className="text-xs sm:text-sm text-[#242724]/75 tabular-nums">
                Visar <strong className="text-[#242724]">{displayedOffers.length}</strong> av{' '}
                <strong className="text-[#242724]">{filteredAndSortedOffers.length}</strong> resor
              </p>
            </div>

            <SortDropdown value={sortBy} onChange={setSortBy} />
          </div>

          {/* Results List */}
          {displayedOffers.length === 0 ? (
            <div className="bg-white border border-[#242724]/10 rounded-lg p-10 text-center space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#242724]">
                Inga resor matchade dina valda filter
              </h2>
              <p className="text-sm text-[#242724]/75 max-w-md mx-auto leading-relaxed">
                Prova att justera prisintervallet, välja en annan avreseflygplats eller återställa dina filter för att se fler alternativ.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 bg-[#183D32] hover:bg-[#122E25] text-[#F8F7F3] text-sm font-semibold rounded-md transition-colors cursor-pointer"
              >
                Återställ alla filter
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {displayedOffers.map((offer) => (
                <TravelOfferCard
                  key={offer.id}
                  offer={offer}
                  adults={initialAdults}
                  childrenCount={initialChildren}
                  isSaved={isSaved(offer.id)}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          )}

          {/* Show More Pagination */}
          {hasMore ? (
            <div className="pt-4 flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="px-6 py-3 bg-white hover:bg-[#E9E1D5]/55 border border-[#242724]/20 text-sm font-semibold text-[#242724] rounded-md transition-colors cursor-pointer min-h-[44px]"
              >
                Visa fler resor ({filteredAndSortedOffers.length - visibleCount} kvar)
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filtrera reseerbjudanden"
          className="fixed inset-0 z-50 lg:hidden flex"
        >
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-[#242724]/50"
          />
          <div className="relative z-10 w-full max-w-sm bg-[#F8F7F3] h-full overflow-y-auto shadow-2xl flex flex-col">
            <div className="sticky top-0 z-10 bg-white border-b border-[#242724]/10 px-4 py-3.5 flex items-center justify-between">
              <span className="font-editorial text-xl font-semibold text-[#242724]">
                Filter ({filteredAndSortedOffers.length} träffar)
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Stäng filter"
                className="w-10 h-10 rounded-md hover:bg-[#F8F7F3] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 flex-1">
              <FilterSidebar
                filters={filters}
                onChange={(next) => {
                  setFilters(next);
                  setVisibleCount(PAGE_SIZE);
                }}
                onReset={resetFilters}
                activeFilterCount={activeFilterCount}
                priceBounds={{ min: PRICE_MIN_LIMIT, max: PRICE_MAX_LIMIT }}
              />
            </div>
            <div className="sticky bottom-0 bg-white border-t border-[#242724]/10 p-4">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full min-h-[44px] py-2.5 bg-[#183D32] text-[#F8F7F3] text-sm font-semibold rounded-md cursor-pointer"
              >
                Visa {filteredAndSortedOffers.length} resor
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
