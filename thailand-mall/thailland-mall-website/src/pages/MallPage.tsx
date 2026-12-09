import { ArrowRight, Clock, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { EventCard } from '@/components/EventCard';
import { PromotionCard } from '@/components/PromotionCard';
import { PromotionDetailModal } from '@/components/PromotionDetailModal';
import { SafeImage } from '@/components/SafeImage';
import { StoreCard } from '@/components/StoreCard';
import { useApp } from '@/context/AppContext';
import { BRAND_PROFILES } from '@/data/cmsDefaults';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PromotionItem } from '@/types/cms';
import { pickText } from '@/utils/localization';

export function MallPage() {
  const { cms, language, t } = useApp();
  const isTh = language === 'th';
  const brand = BRAND_PROFILES.mall;
  const [selectedPromo, setSelectedPromo] = useState<PromotionItem | null>(null);

  useDocumentTitle(
    isTh ? 'รวมโชคมอลล์ – ศูนย์การค้าและไลฟ์สไตล์ เชียงใหม่' : 'Ruamchok Mall – Premium Shopping & Lifestyle',
    pickText(brand.summary, language)
  );

  const mallStores = useMemo(() => cms.stores.filter((s) => s.brand === 'mall'), [cms.stores]);
  const mallPromos = useMemo(
    () => cms.promotions.filter((p) => p.brand === 'mall' || p.brand === 'all').slice(0, 3),
    [cms.promotions]
  );
  const mallEvents = useMemo(
    () => cms.events.filter((e) => e.brand === 'mall').slice(0, 3),
    [cms.events]
  );

  const floorGuide = [
    {
      floor: 'G',
      name: { en: 'Ground Floor · Atrium & Courtyard', th: 'ชั้น G · โถงเอเทรียมและลานน้ำพุ' },
      summary: {
        en: 'Specialty coffee bars, flagship linen fashion boutiques, concierge lounge, and fountain plaza access.',
        th: 'คาเฟ่สเปเชียลตี้ บูติกแฟชั่นผ้าลินิน เคาน์เตอร์ประชาสัมพันธ์ และทางออกสู่ลานน้ำพุ',
      },
    },
    {
      floor: '1F',
      name: { en: '1st Floor · Beauty, Tech & Services', th: 'ชั้น 1 · ความงาม เทคโนโลยี และบริการ' },
      summary: {
        en: 'Botanical skincare apothecary, personal electronics showroom, optical care lab, and convenience services.',
        th: 'ผลิตภัณฑ์ความงามจากธรรมชาติ โชว์รูมเทคโนโลยี คลินิกแว่นตา และบริการครบวงจร',
      },
    },
    {
      floor: '2F',
      name: { en: '2nd Floor · Dining Terrace & Wellness', th: 'ชั้น 2 · เทอร์เรซอาหารและสตูดิโอสุขภาพ' },
      summary: {
        en: 'Japanese izakaya dining, tactile homeware gallery, and sunlit reformer pilates wellness studio.',
        th: 'ร้านอาหารญี่ปุ่น โซนของตกแต่งบ้าน และสตูดิโอพิลาทิสรับแสงธรรมชาติ',
      },
    },
  ];

  return (
    <div>
      {/* Mall Hero */}
      <section className="relative bg-stone-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="/img/mall-atrium-interior.jpg"
            alt={pickText(brand.name, language)}
            loading="eager"
            className="w-full h-full object-cover object-center saturate-[1.35] brightness-[1.08] contrast-[1.04]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-black/58 via-black/20 to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
          <div className="max-w-2xl space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <img src="/img/logo-mall.svg" alt="Ruamchok Mall" className="h-9 sm:h-10 bg-white px-3 py-1 rounded-lg" />
              <span className="text-xs font-semibold text-[#F3E5AB] drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]">
                {pickText(brand.hours, language)}
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
              {pickText(brand.name, language)}
            </h1>
            <p className="text-base sm:text-lg text-[#F3E5AB] font-medium drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)]">
              {pickText(brand.tagline, language)}
            </p>
            <p className="text-sm sm:text-base text-white/95 leading-relaxed max-w-xl drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]">
              {pickText(brand.summary, language)}
            </p>
            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <Link
                to="/stores?brand=mall"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#D4A037] hover:bg-[#C39028] text-[#0F213E] text-sm font-semibold transition-colors"
              >
                <span>{isTh ? 'ดูร้านค้าในรวมโชคมอลล์' : 'Browse Mall Stores'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/market"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-white/50 bg-black/25 hover:bg-black/40 backdrop-blur-sm text-white text-sm font-semibold transition-colors"
              >
                <span>{isTh ? 'สลับไปตลาดรวมโชค' : 'Switch to Ruamchok Market'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl border border-stone-200 p-6 space-y-2">
            <Clock className="w-5 h-5 text-[#D4A037]" />
            <h2 className="text-base font-semibold text-[#0F213E]">
              {isTh ? 'เปิดบริการทุกวัน' : 'Comfortable Daily Hours'}
            </h2>
            <p className="text-sm text-stone-600">{pickText(brand.hours, language)}</p>
          </div>
          <div className="bg-white rounded-xl border border-stone-200 p-6 space-y-2">
            <Layers className="w-5 h-5 text-[#D4A037]" />
            <h2 className="text-base font-semibold text-[#0F213E]">
              {isTh ? 'พื้นที่ 3 ชั้นเชื่อมสวนกลาง' : '3 Curated Floors'}
            </h2>
            <p className="text-sm text-stone-600">{pickText(brand.highlights[0], language)}</p>
          </div>
          <div className="bg-white rounded-xl border border-stone-200 p-6 space-y-2">
            <ShieldCheck className="w-5 h-5 text-[#D4A037]" />
            <h2 className="text-base font-semibold text-[#0F213E]">
              {isTh ? 'สิ่งอำนวยความสะดวกครบครัน' : 'Concierge & Parking'}
            </h2>
            <p className="text-sm text-stone-600">{pickText(brand.highlights[1], language)}</p>
          </div>
        </div>
      </section>

      {/* Floor Guide */}
      <section className="bg-white border-y border-stone-200 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold text-[#D4A037] mb-1">
              {isTh ? 'ผังชั้นภายในอาคาร' : 'Architectural Directory'}
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#0F213E]">
              {isTh ? 'สำรวจแต่ละชั้นของรวมโชคมอลล์' : 'Explore Each Floor'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {floorGuide.map((item) => (
              <div key={item.floor} className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-bold text-[#0F213E]">{item.floor}</span>
                  <Sparkles className="w-4 h-4 text-[#D4A037]" />
                </div>
                <h3 className="text-base font-semibold text-stone-900">{pickText(item.name, language)}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{pickText(item.summary, language)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curated Mall Stores */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F213E]">
              {isTh ? 'ร้านค้าและคาเฟ่ในรวมโชคมอลล์' : 'Curated Mall Boutiques & Dining'}
            </h2>
            <p className="text-sm text-stone-600 mt-1">{t('stores.demoNotice')}</p>
          </div>
          <Link to="/stores?brand=mall" className="text-sm font-semibold text-[#0F213E] hover:text-[#B45309] whitespace-nowrap">
            {t('stores.viewAll')} →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mallStores.slice(0, 8).map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      </section>

      {/* Mall Promotions & Events */}
      <section className="bg-white border-t border-stone-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <h2 className="font-display text-3xl font-semibold text-[#0F213E] mb-6">
              {isTh ? 'สิทธิพิเศษประจำรวมโชคมอลล์' : 'Mall Privileges & Offers'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mallPromos.map((promo) => (
                <PromotionCard key={promo.id} promotion={promo} onSelect={setSelectedPromo} />
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-3xl font-semibold text-[#0F213E] mb-6">
              {isTh ? 'กิจกรรม ณ รวมโชคมอลล์' : 'Mall Events & Gatherings'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mallEvents.map((evt) => (
                <EventCard key={evt.id} event={evt} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <PromotionDetailModal promotion={selectedPromo} onClose={() => setSelectedPromo(null)} />
    </div>
  );
}
