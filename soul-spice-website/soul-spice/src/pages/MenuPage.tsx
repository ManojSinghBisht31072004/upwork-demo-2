import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CurrencySelector } from '@/components/CurrencySelector';
import { DishCard } from '@/components/DishCard';
import { SAMPLE_RATES_NOTICE } from '@/data/currencies';
import { MENU_CATEGORIES, MENU_ITEMS } from '@/data/menu';
import type { MenuCategory } from '@/types';
import { useStore } from '@/context/StoreContext';

type CategoryFilter = 'All' | MenuCategory;

const DIETARY_FILTERS = ['All', 'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free'] as const;

export function MenuPage() {
  const { currency } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [selectedDietary, setSelectedDietary] = useState<(typeof DIETARY_FILTERS)[number]>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;

      const matchesDietary =
        selectedDietary === 'All' ||
        (item.dietary?.some((label) =>
          label.toLowerCase().includes(selectedDietary.toLowerCase())
        ) ??
          false);

      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesCategory && matchesDietary && matchesQuery;
    });
  }, [selectedCategory, selectedDietary, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedDietary('All');
    setSearchQuery('');
  };

  return (
    <div>
      {/* Page Header */}
      <section className="tropical-dark-surface border-b border-[#FFF2D8]/10 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-[#FFC928]">
                SOUTHERN &amp; CARIBBEAN KITCHEN
              </p>
              <h1 className="mt-2 font-display text-4xl text-white sm:text-5xl">
                Explore Our Menu
              </h1>
              <p className="mt-3 max-w-2xl text-base text-[#FFF2D8]/85">
                Slow-marinated jerk meats, crispy buttermilk Southern chicken, smoky greens,
                fresh seafood, and cold-pressed tropical coolers.
              </p>
            </div>

            <div className="flex flex-col items-start gap-2 lg:items-end">
              <div className="flex items-center gap-2.5">
                <span className="text-xs text-[#FFF2D8]/75">Prices in {currency}:</span>
                <CurrencySelector compact />
              </div>
              <p className="text-[11px] text-[#FFF2D8]/60 max-w-sm lg:text-right">
                {SAMPLE_RATES_NOTICE}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters + Dish Grid */}
      <section className="cream-linen-surface py-10 text-[#073B2A] sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Tabs & Search */}
          <div className="flex flex-col gap-5 rounded-3xl border border-[#073B2A]/10 bg-[#FFFDF7] p-5 shadow-sm">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Category Buttons */}
              <div
                role="tablist"
                aria-label="Menu categories"
                className="flex flex-wrap items-center gap-2"
              >
                {(['All', ...MENU_CATEGORIES] as CategoryFilter[]).map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-full px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-[#073B2A] text-[#FFC928] shadow-sm'
                          : 'bg-[#073B2A]/8 text-[#073B2A] hover:bg-[#073B2A]/15'
                      }`}
                    >
                      {category === 'All' ? 'All Dishes' : category}
                    </button>
                  );
                })}
              </div>

              {/* Search Input */}
              <div className="relative w-full lg:w-80">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#073B2A]/50"
                  aria-hidden="true"
                />
                <label htmlFor="menu-search" className="sr-only">
                  Search dishes
                </label>
                <input
                  id="menu-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search jerk, shrimp, mac..."
                  className="w-full rounded-full border border-[#073B2A]/15 bg-[#FFF2D8]/45 py-2.5 pl-10 pr-9 text-sm text-[#073B2A] placeholder:text-[#073B2A]/50 focus:border-[#073B2A] focus:bg-white focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#073B2A]/60 hover:text-[#073B2A]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Secondary Dietary Filter Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#073B2A]/10 pt-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#073B2A]/75 mr-1">
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Dietary:</span>
                </span>
                {DIETARY_FILTERS.map((dietary) => {
                  const isActive = selectedDietary === dietary;
                  return (
                    <button
                      key={dietary}
                      type="button"
                      onClick={() => setSelectedDietary(dietary)}
                      className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#FFC928] text-[#073B2A]'
                          : 'text-[#073B2A]/75 hover:bg-[#073B2A]/8'
                      }`}
                    >
                      {dietary}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs font-medium text-[#073B2A]/70 tabular-nums">
                Showing {filteredItems.length} of {MENU_ITEMS.length} dishes
              </span>
            </div>
          </div>

          {/* Results Grid or Empty State */}
          {filteredItems.length === 0 ? (
            <div className="mt-12 rounded-3xl border border-[#073B2A]/12 bg-[#FFFDF7] p-12 text-center shadow-sm">
              <h2 className="font-display text-3xl text-[#073B2A]">No matching dishes found</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#073B2A]/75">
                Try clearing your search term or switching back to all categories to explore
                our full Southern and Caribbean menu.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-full bg-[#FFC928] px-6 py-2.5 text-sm font-bold text-[#073B2A] hover:bg-[#FFB800]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="mt-9 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((dish) => (
                <DishCard key={dish.id} dish={dish} tone="cream" />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
