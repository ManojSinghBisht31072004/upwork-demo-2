import { ArrowRight, Calendar } from 'lucide-react';
import { SafeImage } from '@/components/SafeImage';
import { useApp } from '@/context/AppContext';
import { PromotionItem } from '@/types/cms';
import { formatDisplayDate, pickText } from '@/utils/localization';

interface PromotionCardProps {
  promotion: PromotionItem;
  onSelect: (promo: PromotionItem) => void;
}

export function PromotionCard({ promotion, onSelect }: PromotionCardProps) {
  const { language, t } = useApp();

  const brandLabel =
    promotion.brand === 'mall'
      ? t('common.mall')
      : promotion.brand === 'market'
        ? t('common.market')
        : `${t('common.mall')} & ${t('common.market')}`;

  return (
    <article className="group flex flex-col bg-white rounded-xl border border-stone-200 overflow-hidden hover:border-stone-300 hover:shadow-md transition-all duration-200">
      <div className="aspect-[16/10] w-full overflow-hidden bg-stone-100">
        <SafeImage
          src={promotion.image}
          alt={pickText(promotion.title, language)}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-stone-500 truncate">
            <span className="text-[#B45309] font-semibold">{brandLabel}</span>
            <span aria-hidden="true"> · </span>
            <span>{pickText(promotion.category, language)}</span>
          </p>
          <h3 className="text-lg font-semibold text-stone-900 leading-snug">
            {pickText(promotion.title, language)}
          </h3>
          <p className="text-sm text-stone-600 line-clamp-2">
            {pickText(promotion.summary, language)}
          </p>
        </div>

        <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs text-stone-500 tabular-nums">
            <Calendar className="w-3.5 h-3.5 text-stone-400" />
            <span>
              {formatDisplayDate(promotion.startDate, language)} – {formatDisplayDate(promotion.expiryDate, language)}
            </span>
          </span>
          <button
            type="button"
            onClick={() => onSelect(promotion)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F213E] hover:text-[#B45309] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <span>{t('promos.exploreOffer')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
