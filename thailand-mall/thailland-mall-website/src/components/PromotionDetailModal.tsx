import { Calendar, Store, X } from 'lucide-react';
import { useEffect } from 'react';
import { SafeImage } from '@/components/SafeImage';
import { useApp } from '@/context/AppContext';
import { PromotionItem } from '@/types/cms';
import { formatDisplayDate, pickText } from '@/utils/localization';

interface PromotionDetailModalProps {
  promotion: PromotionItem | null;
  onClose: () => void;
}

export function PromotionDetailModal({ promotion, onClose }: PromotionDetailModalProps) {
  const { language, t } = useApp();
  const isTh = language === 'th';

  useEffect(() => {
    if (!promotion) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [promotion, onClose]);

  if (!promotion) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F213E]/65 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={pickText(promotion.title, language)}
    >
      <div
        className="w-full max-w-xl bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-stone-100 shrink-0">
          <SafeImage
            src={promotion.image}
            alt={pickText(promotion.title, language)}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close promotion details"
            className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-stone-800 hover:bg-white shadow cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          <p className="text-xs font-medium text-stone-500">
            <span className="text-[#B45309] font-semibold">
              {promotion.brand === 'mall'
                ? t('common.mall')
                : promotion.brand === 'market'
                  ? t('common.market')
                  : `${t('common.mall')} & ${t('common.market')}`}
            </span>
            <span aria-hidden="true"> · </span>
            <span>{pickText(promotion.category, language)}</span>
          </p>

          <h3 className="text-xl font-bold text-[#0F213E] leading-snug">
            {pickText(promotion.title, language)}
          </h3>

          <p className="text-sm text-stone-700 leading-relaxed">
            {pickText(promotion.summary, language)}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-stone-100 text-xs text-stone-600">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#D4A037] shrink-0" />
              <span className="tabular-nums">
                {formatDisplayDate(promotion.startDate, language)} – {formatDisplayDate(promotion.expiryDate, language)}
              </span>
            </div>
            {promotion.storeName && (
              <div className="flex items-center gap-2">
                <Store className="w-4 h-4 text-[#0F213E] shrink-0" />
                <span>{pickText(promotion.storeName, language)}</span>
              </div>
            )}
          </div>

          <div className="bg-stone-50 rounded-xl p-4 border border-stone-200 space-y-2">
            <h4 className="text-xs font-semibold text-stone-800">
              {t('promos.termsLabel')}
            </h4>
            <ul className="space-y-1.5 text-xs text-stone-600 list-disc pl-4">
              {promotion.terms.map((term, idx) => (
                <li key={idx}>{pickText(term, language)}</li>
              ))}
            </ul>
            <p className="text-[11px] text-stone-500 pt-1">
              {isTh
                ? 'หมายเหตุ: ข้อเสนอนี้เป็นข้อมูลตัวอย่างสำหรับการนำเสนอระบบต้นแบบ'
                : 'Note: Sample promotional offer presented for prototype demonstration.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
