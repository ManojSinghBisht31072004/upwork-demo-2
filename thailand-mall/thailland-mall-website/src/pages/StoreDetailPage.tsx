import { ArrowLeft, Clock, MapPin, Phone, Sparkles } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { SafeImage } from '@/components/SafeImage';
import { StoreCard } from '@/components/StoreCard';
import { useApp } from '@/context/AppContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { pickText } from '@/utils/localization';

export function StoreDetailPage() {
  const { slug } = useParams();
  const { cms, language, t } = useApp();
  const isTh = language === 'th';

  const store = cms.stores.find((s) => s.slug === slug);

  useDocumentTitle(
    store
      ? `${pickText(store.name, language)} – ${store.brand === 'mall' ? t('common.mall') : t('common.market')}`
      : isTh
        ? 'ไม่พบร้านค้า'
        : 'Store Not Found'
  );

  if (!store) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold text-[#0F213E]">
          {isTh ? 'ไม่พบข้อมูลร้านค้าที่ต้องการ' : 'Store Not Found'}
        </h1>
        <p className="text-sm text-stone-600">
          {isTh ? 'ร้านค้าอาจถูกย้ายหรือลบออกจากข้อมูลตัวอย่าง' : 'This sample store entry could not be found.'}
        </p>
        <Link
          to="/stores"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F213E] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('common.backToDirectory')}</span>
        </Link>
      </div>
    );
  }

  const relatedStores = cms.stores
    .filter((s) => s.id !== store.id && (s.brand === store.brand || s.category === store.category))
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      <div>
        <Link
          to="/stores"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-[#0F213E] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('common.backToDirectory')}</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-stone-200 bg-stone-100">
              <SafeImage
                src={store.image}
                alt={pickText(store.name, language)}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-stone-500">
                <span className={store.brand === 'mall' ? 'text-[#0F213E] font-semibold' : 'text-[#B45309] font-semibold'}>
                  {store.brand === 'mall' ? t('common.mall') : t('common.market')}
                </span>
                <span aria-hidden="true"> · </span>
                <span>{store.category}</span>
                <span aria-hidden="true"> · </span>
                <span>{pickText(store.subcategory, language)}</span>
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F213E]">
                {pickText(store.name, language)}
              </h1>
              {store.isDemoContent && (
                <p className="text-xs text-stone-500">
                  {t('stores.demoNotice')}
                </p>
              )}
            </div>

            <p className="text-base text-stone-700 leading-relaxed">
              {pickText(store.description, language)}
            </p>

            <div className="bg-white rounded-xl border border-stone-200 p-5 space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4A037] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-stone-500">{isTh ? 'ตำแหน่งร้าน' : 'Location & Unit'}</p>
                  <p className="font-medium text-stone-900">
                    {pickText(store.floorZone, language)} · <span className="font-mono">{store.unitNumber}</span>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#D4A037] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-stone-500">{isTh ? 'เวลาเปิดให้บริการ' : 'Opening Hours'}</p>
                  <p className="font-medium text-stone-900 tabular-nums">{pickText(store.hours, language)}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#D4A037] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-stone-500">{isTh ? 'เบอร์ติดต่อ (ตัวอย่าง)' : 'Store Contact (Placeholder)'}</p>
                  <p className="font-medium text-stone-900 tabular-nums">{store.phonePlaceholder}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <h2 className="text-sm font-semibold text-stone-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D4A037]" />
                <span>{isTh ? 'สินค้าและบริการแนะนำ' : 'Signature Highlights'}</span>
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {store.signatureItems.map((item, idx) => (
                  <li
                    key={idx}
                    className="px-4 py-3 rounded-lg bg-white border border-stone-200 text-sm text-stone-800"
                  >
                    {pickText(item, language)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Related Stores */}
      <section className="pt-8 border-t border-stone-200">
        <h2 className="font-display text-2xl font-semibold text-[#0F213E] mb-6">
          {isTh ? 'ร้านค้าแนะนำเพิ่มเติม' : 'More Nearby Stores'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedStores.map((rel) => (
            <StoreCard key={rel.id} store={rel} />
          ))}
        </div>
      </section>
    </div>
  );
}
