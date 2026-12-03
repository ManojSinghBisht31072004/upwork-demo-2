import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductDetailModal } from '@/components/ProductDetailModal';
import { SafeImage } from '@/components/SafeImage';
import { useBakery } from '@/context/BakeryContext';
import type { Product, ProductCategory } from '@/types/bakery';
import { formatCurrencyExact, getEventStatus, getRemainingStock } from '@/utils/format';

const CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Sourdough Loaves',
  'Focaccia & Flatbreads',
  'Sweet Bakes',
  'Seasonal Specials',
];

export function ProductsPage() {
  const { products, events } = useBakery();
  const [category, setCategory] = useState<'All' | ProductCategory>('All');
  const [query, setQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const openEvents = useMemo(
    () => events.filter((e) => getEventStatus(e) === 'Open'),
    [events]
  );

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (!p.isActive) return false;
      if (category !== 'All' && p.category !== category) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.ingredients.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [products, category, query]);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2A1E17]/10">
        <div className="max-w-2xl">
          <p className="text-xs text-[#7C685A]">Bakery Catalog</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2A1E17] mt-1.5">
            Our Naturally Leavened Bakes
          </h1>
          <p className="text-sm sm:text-base text-[#5C473B] mt-3 leading-relaxed">
            Every loaf and pastry is fermented with our house wild levain and baked in limited
            quantities during our weekly and seasonal Bread Drops.
          </p>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-[#7C685A] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search loaves or ingredients..."
            aria-label="Search bakery products"
            className="w-full pl-10 pr-4 min-h-[44px] rounded-lg bg-white border border-[#2A1E17]/15 text-base sm:text-sm text-[#2A1E17] placeholder:text-[#7C685A]"
          />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex sm:flex-wrap items-center gap-2 py-6 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 min-h-[40px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[#2A1E17] text-[#FAF7F2]'
                  : 'bg-[#F3ECE1] text-[#5C473B] hover:text-[#2A1E17] hover:bg-[#E8DEC9]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center bg-white border border-[#2A1E17]/10 rounded-xl">
          <p className="font-serif text-xl text-[#2A1E17]">No bakes matched your search</p>
          <p className="text-sm text-[#5C473B] mt-2">
            Try clearing your search term or selecting a different category.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
            className="mt-5 px-4 py-2 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-xs font-medium hover:bg-[#3F2E24]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => {
            const availableDrops = openEvents.filter((e) => e.productIds.includes(product.id));
            const totalLiveStock = availableDrops.reduce(
              (sum, evt) => sum + getRemainingStock(evt, product.id),
              0
            );
            const firstOpenDrop = availableDrops[0];

            return (
              <article
                key={product.id}
                className="bg-white border border-[#2A1E17]/10 rounded-xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="w-full block text-left overflow-hidden"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      aspectClass="aspect-[4/3]"
                      className="hover:[&_img]:scale-[1.03]"
                    />
                  </button>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-[#7C685A]">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.weight}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{product.fermentationHours}h</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="text-left"
                      >
                        <h2 className="font-serif text-xl text-[#2A1E17] hover:text-[#B45B3E] transition-colors">
                          {product.name}
                        </h2>
                      </button>
                      <span className="text-base font-semibold text-[#2A1E17] tabular-nums shrink-0">
                        {formatCurrencyExact(product.price)}
                      </span>
                    </div>

                    <p className="text-sm text-[#5C473B] leading-relaxed">
                      {product.shortDescription}
                    </p>

                    <p className="text-xs text-[#7C685A]">
                      Allergens: {product.allergens.join(', ')}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[#2A1E17]/8 flex items-center justify-between gap-3">
                  <span
                    className={`text-xs font-medium tabular-nums ${
                      availableDrops.length === 0
                        ? 'text-[#7C685A]'
                        : totalLiveStock === 0
                          ? 'text-[#7C685A]'
                          : totalLiveStock <= 3
                            ? 'text-[#B45B3E]'
                            : 'text-[#3D6B52]'
                    }`}
                  >
                    {availableDrops.length === 0
                      ? 'Scheduled for upcoming drop'
                      : totalLiveStock === 0
                        ? 'Sold out in active drops'
                        : `${totalLiveStock} available now`}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="px-3 py-2 rounded-lg border border-[#2A1E17]/15 text-xs font-medium text-[#2A1E17] hover:bg-[#F3ECE1] transition-colors whitespace-nowrap"
                    >
                      Details
                    </button>
                    {firstOpenDrop && (
                      <Link
                        to={`/order?drop=${firstOpenDrop.id}`}
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-xs font-medium hover:bg-[#3F2E24] transition-colors whitespace-nowrap"
                      >
                        Order
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}
