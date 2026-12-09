import { ArrowRight, Calendar, Search, Store, Tag, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { pickText } from '@/utils/localization';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const { cms, language, t } = useApp();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const normalized = query.trim().toLowerCase();

  const matchingStores = useMemo(() => {
    if (!normalized) return cms.stores.slice(0, 4);
    return cms.stores
      .filter(
        (s) =>
          s.name.en.toLowerCase().includes(normalized) ||
          s.name.th.toLowerCase().includes(normalized) ||
          s.category.toLowerCase().includes(normalized)
      )
      .slice(0, 5);
  }, [cms.stores, normalized]);

  const matchingEvents = useMemo(() => {
    if (!normalized) return cms.events.slice(0, 3);
    return cms.events
      .filter(
        (e) =>
          e.title.en.toLowerCase().includes(normalized) ||
          e.title.th.toLowerCase().includes(normalized) ||
          e.category.toLowerCase().includes(normalized)
      )
      .slice(0, 4);
  }, [cms.events, normalized]);

  const matchingPromos = useMemo(() => {
    if (!normalized) return cms.promotions.slice(0, 2);
    return cms.promotions
      .filter(
        (p) =>
          p.title.en.toLowerCase().includes(normalized) ||
          p.title.th.toLowerCase().includes(normalized)
      )
      .slice(0, 3);
  }, [cms.promotions, normalized]);

  if (!open) return null;

  const goTo = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F213E]/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global destination search"
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl border border-stone-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-stone-200">
          <Search className="w-5 h-5 text-stone-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('nav.searchPlaceholder')}
            className="w-full text-sm sm:text-base text-stone-900 placeholder:text-stone-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
          {/* Stores */}
          <div>
            <p className="text-xs font-semibold text-stone-500 mb-2.5">
              {language === 'th' ? 'ร้านค้าและบริการ' : 'Stores & Dining'}
            </p>
            {matchingStores.length === 0 ? (
              <p className="text-sm text-stone-500">{t('stores.noResults')}</p>
            ) : (
              <div className="divide-y divide-stone-100">
                {matchingStores.map((store) => (
                  <button
                    key={store.id}
                    type="button"
                    onClick={() => goTo(`/stores/${store.slug}`)}
                    className="w-full py-2.5 flex items-center justify-between gap-3 text-left hover:bg-stone-50 px-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Store className="w-4 h-4 text-[#0F213E] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-stone-900 truncate">
                          {pickText(store.name, language)}
                        </p>
                        <p className="text-xs text-stone-500 truncate">
                          {store.brand === 'mall' ? t('common.mall') : t('common.market')} · {store.category} · {store.unitNumber}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-stone-400 shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Events */}
          <div>
            <p className="text-xs font-semibold text-stone-500 mb-2.5">
              {language === 'th' ? 'กิจกรรมและเทศกาล' : 'Events'}
            </p>
            <div className="divide-y divide-stone-100">
              {matchingEvents.map((evt) => (
                <button
                  key={evt.id}
                  type="button"
                  onClick={() => goTo(`/events/${evt.slug}`)}
                  className="w-full py-2.5 flex items-center justify-between gap-3 text-left hover:bg-stone-50 px-2 rounded-lg transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Calendar className="w-4 h-4 text-[#B45309] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-stone-900 truncate">
                        {pickText(evt.title, language)}
                      </p>
                      <p className="text-xs text-stone-500 truncate">
                        {evt.displayDay} {evt.displayMonth} {evt.year} · {pickText(evt.location, language)}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-stone-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Promotions */}
          <div>
            <p className="text-xs font-semibold text-stone-500 mb-2.5">
              {language === 'th' ? 'โปรโมชัน' : 'Promotions'}
            </p>
            <div className="divide-y divide-stone-100">
              {matchingPromos.map((promo) => (
                <button
                  key={promo.id}
                  type="button"
                  onClick={() => goTo('/promotions')}
                  className="w-full py-2.5 flex items-center justify-between gap-3 text-left hover:bg-stone-50 px-2 rounded-lg transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Tag className="w-4 h-4 text-[#0F766E] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-stone-900 truncate">
                        {pickText(promo.title, language)}
                      </p>
                      <p className="text-xs text-stone-500 truncate">
                        {pickText(promo.category, language)}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-stone-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
