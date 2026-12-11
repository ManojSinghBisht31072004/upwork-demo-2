import { Check, Plus } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import type { MenuItem } from '@/types';
import { formatPrice } from '@/utils/currency';
import { SafeImage } from './SafeImage';

interface DishCardProps {
  dish: MenuItem;
  tone?: 'cream' | 'dark';
}

export function DishCard({ dish, tone = 'cream' }: DishCardProps) {
  const { currency, addToCart, cart } = useStore();
  const inCartQty = cart.find((entry) => entry.item.id === dish.id)?.quantity ?? 0;

  const isDark = tone === 'dark';

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-0.5 ${
        isDark
          ? 'bg-[#052E20] border border-[#FFF2D8]/12 text-[#FFF2D8] shadow-lg'
          : 'bg-[#FFFDF7] border border-[#073B2A]/10 text-[#073B2A] shadow-md'
      }`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#042419]">
        <SafeImage
          src={dish.image}
          alt={dish.imageAlt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div
            className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium ${
              isDark ? 'text-[#FFC928]/90' : 'text-[#A34321]'
            }`}
          >
            <span>{dish.category}</span>
            {dish.spiceLevel && (
              <>
                <span aria-hidden="true">·</span>
                <span>{dish.spiceLevel} Spice</span>
              </>
            )}
            {dish.dietary && dish.dietary.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span>{dish.dietary.join(' · ')}</span>
              </>
            )}
          </div>

          <h3
            className={`mt-2 text-lg font-bold leading-snug ${
              isDark ? 'text-[#FFF2D8]' : 'text-[#073B2A]'
            }`}
          >
            {dish.name}
          </h3>

          <p
            className={`mt-2 text-sm leading-relaxed line-clamp-3 ${
              isDark ? 'text-[#FFF2D8]/75' : 'text-[#073B2A]/75'
            }`}
          >
            {dish.description}
          </p>
        </div>

        <div
          className={`mt-5 flex items-center justify-between gap-3 border-t pt-4 ${
            isDark ? 'border-[#FFF2D8]/10' : 'border-[#073B2A]/10'
          }`}
        >
          <span
            className={`text-lg font-bold tabular-nums ${
              isDark ? 'text-[#FFC928]' : 'text-[#073B2A]'
            }`}
          >
            {formatPrice(dish.priceUsd, currency)}
          </span>

          <button
            type="button"
            onClick={() => addToCart(dish)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC928] px-4 py-2 text-xs font-bold text-[#073B2A] shadow-sm transition-all duration-150 hover:bg-[#FFB800] active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            {inCartQty > 0 ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add Another ({inCartQty})</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add to Order</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
