import { useMemo, useState } from 'react';
import { PromotionCard } from '@/components/PromotionCard';
import { PromotionDetailModal } from '@/components/PromotionDetailModal';
import { useApp } from '@/context/AppContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { BrandFilter, PromotionItem } from '@/types/cms';
import { pickText } from '@/utils/localization';

export function PromotionsPage() {
  const { cms, language, t } = useApp();
  const isTh = language === 'th';

  const [brandFilter, setBrandFilter] = useState<BrandFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [selectedPromo, setSelectedPromo] = useState<PromotionItem | null>(null);

  useDocumentTitle(
    isTh ? 'โปรโมชัน – รวมโชคมอลล์ และ ตลาดรวมโชค' : 'Promotions – Ruamchok Mall & Market',
    t('promos.sectionSubtitle')
  );

  const categories = useMemo(() => {
    const set = new Set<string>();
    cms.promotions.forEach((p) => set.add(pickText(p.category, language)));
    return ['All', ...Array.from(set)];
  }, [cms.promotions, language]);

  const filteredPromotions = useMemo(() => {
    return cms.promotions.filter((promo) => {
      const matchesBrand = brandFilter === 'all' || promo.brand === brandFilter || promo.brand === 'all';
      const matchesCat = categoryFilter === 'All' || pickText(promo.category, language) === categoryFilter;
      return matchesBrand && matchesCat;
    });
  }, [cms.promotions, brandFilter, categoryFilter, language]);

  return (
    <div>
      <section className="bg-white border-b border-stone-200 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#B45309]">
              {isTh ? 'สิทธิพิเศษสำหรับลูกค้า (ข้อมูลตัวอย่าง)' : 'Seasonal Offers & Privileges (Sample Data)'}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0F213E]">
              {t('promos.sectionTitle')}
            </h1>
            <p className="text-base text-stone-600">{t('promos.sectionSubtitle')}</p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-stone-200">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-stone-100 w-fit">
              {(
                [
                  { id: 'all', label: t('stores.allDestinations') },
                  { id: 'mall', label: t('common.mall') },
                  { id: 'market', label: t('common.market') },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setBrandFilter(item.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    brandFilter === item.id ? 'bg-[#0F213E] text-white' : 'text-stone-700 hover:text-[#0F213E]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    categoryFilter === cat
                      ? 'bg-[#D4A037] text-[#0F213E]'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {cat === 'All' ? t('stores.allCategories') : cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {filteredPromotions.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center space-y-3">
            <p className="text-sm text-stone-600">
              {isTh ? 'ไม่พบโปรโมชันในหมวดหมู่ที่เลือก' : 'No promotions match this filter.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setBrandFilter('all');
                setCategoryFilter('All');
              }}
              className="px-4 py-2 rounded-lg bg-[#0F213E] text-white text-xs font-semibold cursor-pointer"
            >
              {t('stores.resetFilters')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPromotions.map((promo) => (
              <PromotionCard key={promo.id} promotion={promo} onSelect={setSelectedPromo} />
            ))}
          </div>
        )}
      </section>

      <PromotionDetailModal promotion={selectedPromo} onClose={() => setSelectedPromo(null)} />
    </div>
  );
}
