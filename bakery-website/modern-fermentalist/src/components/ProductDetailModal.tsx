import { ArrowRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '@/components/SafeImage';
import { useBakery } from '@/context/BakeryContext';
import type { Product } from '@/types/bakery';
import { formatCurrencyExact, getEventStatus, getRemainingStock } from '@/utils/format';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const { events } = useBakery();

  if (!product) return null;

  const openDropsWithProduct = events.filter(
    (evt) => getEventStatus(evt) === 'Open' && evt.productIds.includes(product.id)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="fixed inset-0 bg-[#2A1E17]/50 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-3xl max-h-[92dvh] overflow-y-auto bg-[#FAF7F2] border border-[#2A1E17]/12 rounded-2xl shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full bg-[#FAF7F2]/95 text-[#2A1E17] hover:bg-white shadow-sm transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <SafeImage
            src={product.image}
            alt={product.name}
            aspectClass="aspect-[4/3] md:aspect-auto md:h-full"
            className="md:rounded-l-2xl"
          />

          <div className="p-5 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#7C685A]">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.weight}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{product.fermentationHours}h ferment</span>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#2A1E17]">{product.name}</h2>
                <p className="mt-1.5 text-lg font-medium text-[#2A1E17] tabular-nums">
                  {formatCurrencyExact(product.price)}
                </p>
              </div>

              <p className="text-sm text-[#5C473B] leading-relaxed">{product.description}</p>

              <div className="space-y-3 pt-2 border-t border-[#2A1E17]/10 text-xs">
                <div>
                  <span className="font-semibold text-[#2A1E17]">Tasting Notes: </span>
                  <span className="text-[#5C473B]">{product.tastingNotes}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#2A1E17]">Ingredients: </span>
                  <span className="text-[#5C473B]">{product.ingredients}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#2A1E17]">Allergens: </span>
                  <span className="text-[#5C473B]">{product.allergens.join(', ')}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#2A1E17]/10 space-y-3">
              {openDropsWithProduct.length > 0 ? (
                <>
                  <p className="text-xs font-medium text-[#2A1E17]">
                    Available in {openDropsWithProduct.length} open{' '}
                    {openDropsWithProduct.length === 1 ? 'Bread Drop' : 'Bread Drops'}:
                  </p>
                  <div className="space-y-2">
                    {openDropsWithProduct.map((drop) => {
                      const left = getRemainingStock(drop, product.id);
                      return (
                        <div
                          key={drop.id}
                          className="flex items-center justify-between gap-3 py-2 border-b border-[#2A1E17]/8 last:border-b-0"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#2A1E17] truncate">
                              {drop.title}
                            </p>
                            <p
                              className={`text-xs tabular-nums ${
                                left === 0
                                  ? 'text-[#7C685A]'
                                  : left <= 3
                                    ? 'text-[#B45B3E]'
                                    : 'text-[#3D6B52]'
                              }`}
                            >
                              {left === 0 ? 'Sold Out' : `${left} remaining`}
                            </p>
                          </div>
                          <Link
                            to={`/order?drop=${drop.id}`}
                            onClick={onClose}
                            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-xs font-medium hover:bg-[#3F2E24] transition-colors whitespace-nowrap shrink-0"
                          >
                            {left === 0 ? 'View Drop' : 'Order'}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs text-[#7C685A]">
                    Not scheduled in a currently open drop.
                  </p>
                  <Link
                    to="/bread-drops"
                    onClick={onClose}
                    className="text-xs font-medium text-[#B45B3E] hover:text-[#94442B] underline underline-offset-4 whitespace-nowrap"
                  >
                    See upcoming drops
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
