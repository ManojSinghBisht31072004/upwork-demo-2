import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '@/components/SafeImage';
import { useApp } from '@/context/AppContext';
import { StoreItem } from '@/types/cms';
import { pickText } from '@/utils/localization';

interface StoreCardProps {
  store: StoreItem;
}

export function StoreCard({ store }: StoreCardProps) {
  const { language, t } = useApp();
  const isTh = language === 'th';
  const isMall = store.brand === 'mall';

  return (
    <Link
      to={`/stores/${store.slug}`}
      className="group flex flex-col bg-white rounded-2xl border border-stone-200 overflow-hidden hover:border-stone-300 hover:shadow-md transition-all duration-200"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-stone-100">
        <SafeImage
          src={store.image}
          alt={pickText(store.name, language)}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-stone-500 flex items-center gap-1.5 truncate">
            <span className={isMall ? 'text-[#0F213E] font-semibold' : 'text-[#B45309] font-semibold'}>
              {isMall ? t('common.mall') : t('common.market')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{pickText(store.subcategory, language)}</span>
          </p>
          <h3 className="text-lg font-semibold text-[#0F213E] group-hover:text-[#1D3B6B] transition-colors">
            {pickText(store.name, language)}
          </h3>
          <p className="text-xs text-stone-500 truncate">
            {pickText(store.floorZone, language)} · <span className="font-mono tabular-nums">{store.unitNumber}</span>
          </p>
        </div>

        <div className="pt-1">
          <span className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F4F3EF] group-hover:bg-[#0F213E] text-[#0F213E] group-hover:text-white text-xs font-semibold transition-colors">
            <span>{isTh ? 'ดูรายละเอียดร้าน' : 'View Details'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
