import {
  Compass,
  Heart,
  Info,
  Laptop,
  LayoutGrid,
  MoreHorizontal,
  Search,
  ShoppingBag,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { ComponentType, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SafeImage } from '@/components/SafeImage';
import { StoreCard } from '@/components/StoreCard';
import { useApp } from '@/context/AppContext';
import { STORE_CATEGORIES } from '@/data/stores';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { BrandFilter, StoreCategory } from '@/types/cms';
import { pickText } from '@/utils/localization';

const CATEGORY_ICONS: Record<'All' | StoreCategory, ComponentType<{ className?: string }>> = {
  All: LayoutGrid,
  Fashion: ShoppingBag,
  'Food & Beverage': Utensils,
  Beauty: Sparkles,
  Lifestyle: Heart,
  Electronics: Laptop,
  Services: MoreHorizontal,
  Others: Compass,
};

export function StoresDirectoryPage() {
  const { cms, language, t } = useApp();
  const isTh = language === 'th';
  const [searchParams, setSearchParams] = useSearchParams();

  const initialBrand = (searchParams.get('brand') as BrandFilter) || 'all';
  const [brandFilter, setBrandFilter] = useState<BrandFilter>(
    initialBrand === 'mall' || initialBrand === 'market' ? initialBrand : 'all'
  );
  const [categoryFilter, setCategoryFilter] = useState<'All' | StoreCategory>('All');
  const [query, setQuery] = useState('');

  useDocumentTitle(
    isTh ? 'สารบัญร้านค้า – รวมโชคมอลล์ และ ตลาดรวมโชค' : 'Store Directory – Ruamchok Mall & Market',
    t('stores.sectionSubtitle')
  );

  const handleBrandChange = (next: BrandFilter) => {
    setBrandFilter(next);
    if (next === 'all') {
      searchParams.delete('brand');
    } else {
      searchParams.set('brand', next);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filteredStores = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cms.stores.filter((store) => {
      const matchesBrand = brandFilter === 'all' || store.brand === brandFilter;
      const matchesCat = categoryFilter === 'All' || store.category === categoryFilter;
      const matchesQuery =
        !q ||
        store.name.en.toLowerCase().includes(q) ||
        store.name.th.toLowerCase().includes(q) ||
        store.description.en.toLowerCase().includes(q) ||
        store.description.th.toLowerCase().includes(q) ||
        store.subcategory.en.toLowerCase().includes(q) ||
        store.unitNumber.toLowerCase().includes(q);
      return matchesBrand && matchesCat && matchesQuery;
    });
  }, [cms.stores, brandFilter, categoryFilter, query]);

  return (
    <div>
      {/* Full-bleed Shopping Hero Banner */}
      <section className="relative bg-stone-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="/img/store-fashion-shoppers.jpg"
            alt={isTh ? 'บรรยากาศการช้อปปิ้งภายในรวมโชคมอลล์' : 'Shoppers enjoying Ruamchok Mall'}
            loading="eager"
            className="w-full h-full object-cover object-center saturate-[1.3] brightness-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/62 via-black/26 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
          <div className="max-w-2xl space-y-3">
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
              {isTh ? 'สารบัญร้านค้า' : 'Store Directory'}
            </h1>
            <p className="text-sm sm:text-lg text-white/95 leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]">
              {t('stores.sectionSubtitle')}
            </p>
            <p className="inline-flex items-start sm:items-center gap-2 pt-1 sm:pt-2 text-xs text-stone-100 drop-shadow-xs">
              <Info className="w-3.5 h-3.5 text-[#D4A037] shrink-0 mt-0.5 sm:mt-0" />
              <span>{t('stores.demoNotice')}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Search, Destination Switcher & Category Icons */}
      <section className="bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          {/* Centered Search Input */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('stores.searchInput')}
              aria-label={t('stores.searchInput')}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-stone-200 bg-[#FAF9F6] text-sm text-stone-900 placeholder:text-stone-400 shadow-xs focus:outline-none focus:ring-2 focus:ring-[#0F213E]/20 focus:border-[#0F213E]"
            />
          </div>

          {/* All / Mall / Market Switcher */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-1 p-1 rounded-full border border-stone-200 bg-[#FAF9F6]">
              {(
                [
                  { id: 'all', label: t('stores.allDestinations') },
                  { id: 'mall', label: isTh ? 'รวมโชคมอลล์' : 'Mall' },
                  { id: 'market', label: isTh ? 'ตลาดรวมโชค' : 'Market' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleBrandChange(item.id)}
                  className={`px-5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    brandFilter === item.id
                      ? 'bg-[#0F213E] text-white shadow-xs'
                      : 'text-stone-700 hover:text-[#0F213E]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Icon Selector Strip */}
          <div className="flex items-center justify-start sm:justify-center gap-4 sm:gap-7 overflow-x-auto pt-2 pb-1">
            {(
              [
                { id: 'All' as const, label: t('stores.allCategories') },
                ...STORE_CATEGORIES.map((cat) => ({
                  id: cat.id,
                  label: pickText(cat.label, language),
                })),
              ]
            ).map((item) => {
              const Icon = CATEGORY_ICONS[item.id];
              const isSelected = categoryFilter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCategoryFilter(item.id)}
                  className="group flex flex-col items-center gap-2 min-w-[74px] cursor-pointer shrink-0"
                >
                  <span
                    className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-colors ${
                      isSelected
                        ? 'bg-[#0F213E] border-[#0F213E] text-[#F3E5AB] shadow-sm'
                        : 'bg-[#FAF9F6] border-stone-200 text-[#0F213E] group-hover:border-[#0F213E]/40'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span
                    className={`text-xs whitespace-nowrap transition-colors ${
                      isSelected ? 'font-semibold text-[#0F213E]' : 'font-medium text-stone-600 group-hover:text-[#0F213E]'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results 3-Column Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-6 flex items-center justify-between text-xs text-stone-500">
          <span className="tabular-nums">
            {isTh
              ? `แสดง ${filteredStores.length} ร้านค้าตัวอย่าง`
              : `Showing ${filteredStores.length} sample stores`}
          </span>
        </div>

        {filteredStores.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center space-y-4">
            <p className="text-sm text-stone-600">{t('stores.noResults')}</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategoryFilter('All');
                handleBrandChange('all');
              }}
              className="px-4 py-2 rounded-lg bg-[#0F213E] text-white text-xs font-semibold cursor-pointer"
            >
              {t('stores.resetFilters')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStores.map((store) => (
              <StoreCard key={store.id} store={store} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
