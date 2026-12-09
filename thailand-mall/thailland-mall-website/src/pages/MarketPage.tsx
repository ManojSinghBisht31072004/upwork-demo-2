import { ArrowRight, Flame, Leaf, Palette, Sun } from 'lucide-react';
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

export function MarketPage() {
  const { cms, language, t } = useApp();
  const isTh = language === 'th';
  const brand = BRAND_PROFILES.market;
  const [selectedPromo, setSelectedPromo] = useState<PromotionItem | null>(null);

  useDocumentTitle(
    isTh ? 'ตลาดรวมโชค – อาหารพื้นเมืองและตลาดชุมชน เชียงใหม่' : 'Ruamchok Market – Local Culture, Food & Community',
    pickText(brand.summary, language)
  );

  const marketVendors = useMemo(() => cms.stores.filter((s) => s.brand === 'market'), [cms.stores]);
  const marketPromos = useMemo(
    () => cms.promotions.filter((p) => p.brand === 'market' || p.brand === 'all').slice(0, 3),
    [cms.promotions]
  );
  const marketEvents = useMemo(
    () => cms.events.filter((e) => e.brand === 'market').slice(0, 3),
    [cms.events]
  );

  const zones = [
    {
      icon: Leaf,
      title: { en: 'Morning Fresh Harvest Hall', th: 'โซนตลาดสดและผลผลิตเกษตรยามเช้า' },
      hours: '06:00 – 18:00',
      desc: {
        en: 'Highland organic vegetables, seasonal tropical fruits, wildflower honey, and traditional Thai pantry ingredients.',
        th: 'ผักอินทรีย์จากดอย ผลไม้ตามฤดูกาล น้ำผึ้งดอกลำไย และวัตถุดิบปรุงอาหารพื้นเมืองสดใหม่ทุกเช้า',
      },
    },
    {
      icon: Palette,
      title: { en: 'Craft Alley & Local Makers', th: 'ตรอกงานคราฟต์และหัตถกรรมท้องถิ่น' },
      hours: '09:00 – 21:00',
      desc: {
        en: 'Handwoven bamboo lighting, Sankampaeng cotton textiles, herbal compresses, and Chiang Mai ceramics.',
        th: 'โคมไฟไม้ไผ่สาน ผ้าทอมือสันกำแพง ลูกประคบสมุนไพร และเครื่องปั้นดินเผาจากช่างฝีมือเชียงใหม่',
      },
    },
    {
      icon: Flame,
      title: { en: 'Twilight Culinary Courtyard', th: 'ลานอาหารพื้นเมืองและสตรีทฟู้ดยามเย็น' },
      hours: '16:00 – 22:00',
      desc: {
        en: 'Charcoal-grilled Sai Ua, heritage Khao Soi kitchens, fresh grilled river prawns, and mango sticky rice under warm lanterns.',
        th: 'ไส้อั่วปิ้งเตาถ่าน ข้าวซอยสูตรต้นตำรับ กุ้งแม่น้ำเผา และข้าวเหนียวมะม่วงใต้แสงโคมยามค่ำ',
      },
    },
  ];

  return (
    <div>
      {/* Market Hero */}
      <section className="relative bg-stone-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="/img/market-evening-food.jpg"
            alt={pickText(brand.name, language)}
            loading="eager"
            className="w-full h-full object-cover saturate-[1.3] brightness-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/62 via-black/28 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
          <div className="max-w-2xl space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <img src="/img/logo-market.svg" alt="Ruamchok Market" className="h-9 sm:h-10 bg-white px-3 py-1 rounded-lg" />
              <span className="text-xs font-semibold text-[#FDE68A] drop-shadow-xs">
                {pickText(brand.hours, language)}
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight drop-shadow-sm">
              {pickText(brand.name, language)}
            </h1>
            <p className="text-base sm:text-lg text-[#FDE68A] font-medium drop-shadow-xs">
              {pickText(brand.tagline, language)}
            </p>
            <p className="text-sm sm:text-base text-white/95 leading-relaxed max-w-xl drop-shadow-xs">
              {pickText(brand.summary, language)}
            </p>
            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <Link
                to="/stores?brand=market"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold transition-colors"
              >
                <span>{isTh ? 'ดูร้านค้าในตลาดรวมโชค' : 'Explore Market Vendors'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/mall"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-white/50 bg-black/25 hover:bg-black/40 backdrop-blur-sm text-white text-sm font-semibold transition-colors"
              >
                <span>{isTh ? 'สลับไปรวมโชคมอลล์' : 'Switch to Ruamchok Mall'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Market Zones */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#0F766E] mb-1">
              {isTh ? 'จังหวะชีวิตจากเช้าจรดค่ำ' : 'Morning Harvest to Twilight Street Food'}
            </p>
            <h2 className="font-display text-3xl font-semibold text-stone-900">
              {isTh ? 'โซนเด่นภายในตลาดรวมโชค' : 'Market Zones & Experiences'}
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 text-xs font-medium text-stone-600">
            <Sun className="w-4 h-4 text-[#B45309]" />
            <span>{pickText(brand.highlights[2], language)}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {zones.map((zone, idx) => {
            const Icon = zone.icon;
            return (
              <div key={idx} className="rounded-2xl border border-stone-200 bg-white p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-[#B45309]/10 text-[#B45309] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-stone-500 tabular-nums">{zone.hours}</span>
                </div>
                <h3 className="text-lg font-semibold text-stone-900">{pickText(zone.title, language)}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{pickText(zone.desc, language)}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Market Vendors */}
      <section className="bg-[#F5F0E6] border-y border-stone-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-3xl font-semibold text-stone-900">
                {isTh ? 'ร้านอาหารและงานคราฟต์ในตลาดรวมโชค' : 'Featured Market Stalls & Makers'}
              </h2>
              <p className="text-sm text-stone-600 mt-1">{t('stores.demoNotice')}</p>
            </div>
            <Link to="/stores?brand=market" className="text-sm font-semibold text-[#B45309] hover:text-[#0F213E] whitespace-nowrap">
              {t('stores.viewAll')} →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {marketVendors.map((store) => (
              <StoreCard key={store.id} store={store} />
            ))}
          </div>
        </div>
      </section>

      {/* Market Promos & Events */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
        <div>
          <h2 className="font-display text-3xl font-semibold text-stone-900 mb-6">
            {isTh ? 'โปรโมชันตลาดรวมโชค' : 'Market Specials & Tasting Passes'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {marketPromos.map((promo) => (
              <PromotionCard key={promo.id} promotion={promo} onSelect={setSelectedPromo} />
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-3xl font-semibold text-stone-900 mb-6">
            {isTh ? 'กิจกรรมชุมชนตลาดรวมโชค' : 'Market Festivals & Community Nights'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {marketEvents.map((evt) => (
              <EventCard key={evt.id} event={evt} />
            ))}
          </div>
        </div>
      </section>

      <PromotionDetailModal promotion={selectedPromo} onClose={() => setSelectedPromo(null)} />
    </div>
  );
}
