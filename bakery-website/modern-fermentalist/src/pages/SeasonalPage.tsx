import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '@/components/SafeImage';
import { useBakery } from '@/context/BakeryContext';
import {
  formatCurrencyExact,
  formatDateLong,
  getEventStatus,
  getRemainingStock,
} from '@/utils/format';

export function SeasonalPage() {
  const { products, events } = useBakery();

  const seasonalEvent =
    events.find((e) => e.type === 'Seasonal Preorder' && getEventStatus(e) === 'Open') ??
    events.find((e) => e.type === 'Seasonal Preorder') ??
    events[0];

  const seasonalProducts = products.filter(
    (p) => p.isActive && (p.isSeasonal || seasonalEvent?.productIds.includes(p.id))
  );

  const featuredSeasonal =
    products.find((p) => p.isActive && p.isSeasonal) ?? seasonalProducts[0];

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-16">
      {/* Spotlight Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs text-[#B45B3E] font-medium">
            Seasonal Menu · Small-Batch Limited Releases
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2A1E17] leading-[1.08]">
            Winter Table: Fig, Walnut, Rosemary & Wildflower Honey.
          </h1>
          <p className="text-base text-[#5C473B] leading-relaxed">
            Our seasonal offerings celebrate Hudson Valley harvests and cold-weather pairings.
            Every seasonal menu runs as an independent preorder drop so you can reserve centerpiece
            loaves for dinner tables and weekend gatherings.
          </p>
          {seasonalEvent && (
            <div className="pt-2 space-y-3">
              <p className="text-sm text-[#2A1E17]">
                <span className="font-semibold">{seasonalEvent.title}</span> · Pickup{' '}
                {formatDateLong(seasonalEvent.pickupDate)}
              </p>
              <Link
                to={`/order?drop=${seasonalEvent.id}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#B45B3E] text-[#FAF7F2] text-sm font-medium hover:bg-[#94442B] transition-colors whitespace-nowrap"
              >
                Preorder Seasonal Menu
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl overflow-hidden border border-[#2A1E17]/10">
            <SafeImage
              src={featuredSeasonal?.image || '/images/seasonal-special.jpg'}
              alt={featuredSeasonal?.name || 'Seasonal Special Loaf'}
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* Seasonal Lineup */}
      <section className="border-t border-[#2A1E17]/10 pt-14">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs text-[#7C685A]">Current Seasonal Selection</p>
          <h2 className="font-serif text-3xl text-[#2A1E17] mt-1.5">
            Paired for Cheese Boards, Soups & Morning Coffee
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {seasonalProducts.map((product) => {
            const stock = seasonalEvent ? getRemainingStock(seasonalEvent, product.id) : 0;
            const isOpen = seasonalEvent && getEventStatus(seasonalEvent) === 'Open';

            return (
              <article
                key={product.id}
                className="bg-white border border-[#2A1E17]/10 rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12"
              >
                <div className="sm:col-span-5">
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    aspectClass="aspect-[4/3] sm:aspect-auto sm:h-full"
                  />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-xs text-[#7C685A]">
                      {product.category} · {product.weight}
                    </p>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif text-xl text-[#2A1E17]">{product.name}</h3>
                      <span className="text-sm font-semibold text-[#2A1E17] tabular-nums">
                        {formatCurrencyExact(product.price)}
                      </span>
                    </div>
                    <p className="text-xs text-[#5C473B] leading-relaxed">{product.description}</p>
                    <p className="text-xs text-[#7C685A] pt-1">
                      <span className="font-medium text-[#2A1E17]">Pairing notes: </span>
                      {product.tastingNotes}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#2A1E17]/8 flex items-center justify-between gap-3">
                    <span
                      className={`text-xs tabular-nums ${
                        !isOpen || stock === 0
                          ? 'text-[#7C685A]'
                          : stock <= 3
                            ? 'text-[#B45B3E] font-medium'
                            : 'text-[#3D6B52]'
                      }`}
                    >
                      {!isOpen
                        ? 'Upcoming seasonal bake'
                        : stock === 0
                          ? 'Sold out'
                          : `${stock} left in seasonal drop`}
                    </span>
                    {seasonalEvent && (
                      <Link
                        to={`/order?drop=${seasonalEvent.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2A1E17] hover:text-[#B45B3E] whitespace-nowrap"
                      >
                        Order now
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
