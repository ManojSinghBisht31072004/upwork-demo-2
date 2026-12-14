import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { Product, ProductCategory } from '../types/store';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';

const CATEGORIES: ProductCategory[] = [
  'All',
  'Tees',
  'Hoodies & Crewnecks',
  'Lounge Sets',
  'Essentials',
];

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name';

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory =
    (searchParams.get('category') as ProductCategory) || 'All';

  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [query, setQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const handleCategoryChange = (cat: ProductCategory) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCat =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesQuery =
        !normalized ||
        product.name.toLowerCase().includes(normalized) ||
        product.subtitle.toLowerCase().includes(normalized) ||
        product.category.toLowerCase().includes(normalized);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [selectedCategory, sortBy, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      {/* Page Header */}
      <div className="border-b border-[#1C1B19]/10 pb-8 space-y-3">
        <p className="text-xs tracking-[0.18em] uppercase text-[#8C8275]">
          Capsule 01 · Organic Heavyweight Uniform
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#1C1B19]">
            Shop All Essentials
          </h1>
          <p className="text-sm text-[#575148] max-w-md">
            Thoughtfully proportioned garments crafted in California-milled organic
            cottons. Tap any colorway swatch to preview finishes.
          </p>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter by category"
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 text-xs font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[40px] ${
                  active
                    ? 'bg-[#1C1B19] text-[#F7F5F0]'
                    : 'bg-[#EDE8DF] text-[#4A453E] hover:bg-[#DDD5C7] hover:text-[#1C1B19]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#8C8275] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search silhouettes..."
              aria-label="Search products"
              className="w-full sm:w-56 pl-10 pr-4 py-2 bg-[#EDE8DF]/70 border border-[#1C1B19]/15 text-sm text-[#1C1B19] placeholder:text-[#8C8275] focus:outline-none focus:border-[#1C1B19] min-h-[40px]"
            />
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal
              className="w-4 h-4 text-[#8C8275] shrink-0"
              aria-hidden="true"
            />
            <label htmlFor="shop-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-[#EDE8DF]/70 border border-[#1C1B19]/15 px-3 py-2 text-xs font-medium text-[#1C1B19] focus:outline-none focus:border-[#1C1B19] min-h-[40px] cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Alphabetical</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-xs text-[#8C8275] tabular-nums">
        Showing {filteredProducts.length} of {PRODUCTS.length} pieces
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center bg-[#EDE8DF]/60 border border-[#1C1B19]/10 space-y-4">
          <p className="font-editorial text-2xl text-[#1C1B19]">
            No pieces match your current filter.
          </p>
          <p className="text-sm text-[#575148]">
            Try clearing your search or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              handleCategoryChange('All');
            }}
            className="px-6 py-2.5 bg-[#1C1B19] text-[#F7F5F0] text-xs font-semibold tracking-[0.14em] uppercase cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      )}

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
