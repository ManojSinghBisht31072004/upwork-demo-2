import {
  ArrowRight,
  Building2,
  Calendar,
  Car,
  CheckCircle2,
  Mail,
  PlayCircle,
  Search,
  ShoppingBag,
  Store as StoreIcon,
  UtensilsCrossed,
} from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PromotionCard } from '@/components/PromotionCard';
import { PromotionDetailModal } from '@/components/PromotionDetailModal';
import { SafeImage } from '@/components/SafeImage';
import { StoreCard } from '@/components/StoreCard';
import { useApp } from '@/context/AppContext';
import { LEASING_BENEFITS } from '@/data/leasing';
import { STORE_CATEGORIES } from '@/data/stores';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PromotionItem, StoreCategory } from '@/types/cms';
import { pickText } from '@/utils/localization';

export function HomePage() {
  const { cms, language, activeBrand, setActiveBrand, recordEnquiry, t } = useApp();
  const isTh = language === 'th';

  useDocumentTitle(
    isTh
      ? 'รวมโชคมอลล์ และ ตลาดรวมโชค – เชียงใหม่'
      : 'Ruamchok Mall & Ruamchok Market – Chiang Mai',
    t('home.heroSubtitle')
  );

  const [storeQuery, setStoreQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | StoreCategory>('All');
  const [selectedPromo, setSelectedPromo] = useState<PromotionItem | null>(null);

  // Stay Updated newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);

  const filteredStores = useMemo(() => {
    const q = storeQuery.trim().toLowerCase();
    return cms.stores
      .filter((store) => {
        const matchesCat = selectedCategory === 'All' || store.category === selectedCategory;
        const matchesQuery =
          !q ||
          store.name.en.toLowerCase().includes(q) ||
          store.name.th.toLowerCase().includes(q) ||
          store.subcategory.en.toLowerCase().includes(q) ||
          store.subcategory.th.toLowerCase().includes(q);
        return matchesCat && matchesQuery;
      })
      .slice(0, 4);
  }, [cms.stores, storeQuery, selectedCategory]);

  const featuredPromotions = useMemo(
    () => cms.promotions.filter((p) => p.featured).slice(0, 3),
    [cms.promotions]
  );

  const upcomingEvents = useMemo(
    () => cms.events.filter((e) => e.status === 'upcoming').slice(0, 3),
    [cms.events]
  );

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    setNewsletterError('');
    const trimmed = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError(isTh ? 'กรุณากรอกอีเมลให้ถูกต้อง' : 'Please enter a valid email address.');
      return;
    }
    recordEnquiry({
      type: 'newsletter',
      name: 'Newsletter Subscriber',
      email: trimmed,
      phone: '-',
      destination: 'Mall & Market Updates',
      subjectOrSpace: 'Stay Updated Subscription',
      message: 'Subscribed from Homepage Stay Updated card (Demo)',
    });
    setNewsletterDone(true);
    setNewsletterEmail('');
  };

  return (
    <div>
      {/* 1. Hero Section (Aligned to Mockup) */}
      <section className="relative bg-[#0B1930] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="/img/hero-ruamchok-mall.jpg"
            alt={isTh ? 'รวมโชคมอลล์และตลาดรวมโชค เชียงใหม่ ยามเย็น' : 'Ruamchok Mall & Market Chiang Mai'}
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#09162C]/96 via-[#0F213E]/82 to-[#0F213E]/20"
            aria-hidden="true"
          />
          {/* Subtle golden decorative flourish matching mockup left curve */}
          <svg
            className="hidden lg:block absolute left-0 top-0 h-full w-64 text-[#D4A037]/30 pointer-events-none"
            viewBox="0 0 260 560"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M-30 20C110 110 140 270 10 470"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M-10 80C90 155 110 285 20 420"
              stroke="currentColor"
              strokeWidth="0.8"
            />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-24 sm:pb-28">
          <div className="max-w-xl space-y-5">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-semibold tracking-tight leading-[1.1] text-white">
              {t('home.heroTitle')}
            </h1>
            <p className="font-display text-lg sm:text-xl text-[#F3E5AB] font-medium">
              {t('home.heroTagline')}
            </p>
            <p className="text-sm sm:text-base text-stone-200 leading-relaxed max-w-md">
              {t('home.heroSubtitle')}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#destinations"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D4A037] hover:bg-[#C39028] text-[#0F213E] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>{t('home.ctaMall')}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                to="/events"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/40 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <PlayCircle className="w-4 h-4" />
                <span>{t('home.ctaMarket')}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Floating Brand Switcher + 4 Key Pillars */}
      <section className="relative z-20 -mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center">
          <div
            role="tablist"
            aria-label={isTh ? 'สลับจุดหมายปลายทาง' : 'Switch destination highlight'}
            className="bg-white rounded-2xl border border-stone-200 shadow-lg p-1.5 inline-flex items-center gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeBrand === 'mall'}
              onClick={() => setActiveBrand('mall')}
              className={`inline-flex items-center gap-2.5 px-5 sm:px-7 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeBrand === 'mall'
                  ? 'bg-[#0F213E] text-white'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <Building2 className="w-4 h-4 text-[#D4A037]" />
              <span>{t('common.mall')}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeBrand === 'market'}
              onClick={() => setActiveBrand('market')}
              className={`inline-flex items-center gap-2.5 px-5 sm:px-7 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeBrand === 'market'
                  ? 'bg-[#B45309] text-white'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <StoreIcon className="w-4 h-4" />
              <span>{t('common.market')}</span>
            </button>
          </div>
        </div>

        {/* 4 Key Pillars Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-[#0F213E] shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium text-stone-800">{t('home.pillarShopping')}</span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-[#B45309] shrink-0">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium text-stone-800">{t('home.pillarDining')}</span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-[#D4A037] shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium text-stone-800">{t('home.pillarEvents')}</span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-[#0F766E] shrink-0">
              <Car className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium text-stone-800">{t('home.pillarCommunity')}</span>
          </div>
        </div>
      </section>

      {/* 3. Discover Our Destinations */}
      <section id="destinations" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F213E] tracking-tight">
            {t('home.destTitle')}
          </h2>
          <p className="text-sm sm:text-base text-stone-600">
            {t('home.destKicker')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* Ruamchok Mall Card */}
          <Link
            to="/mall"
            className={`group relative rounded-2xl overflow-hidden border transition-all min-h-[300px] sm:min-h-[330px] flex flex-col justify-end ${
              activeBrand === 'mall' ? 'border-[#D4A037] ring-2 ring-[#D4A037]/25' : 'border-stone-200'
            }`}
          >
            <SafeImage
              src="/img/mall-atrium-interior.jpg"
              alt={t('home.mallCardTitle')}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#091529]/92 via-[#0F213E]/45 to-transparent"
              aria-hidden="true"
            />
            <div className="relative p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
              <div className="space-y-1">
                <Building2 className="w-6 h-6 text-[#F3E5AB] mb-2" />
                <h3 className="font-display text-2xl sm:text-3xl font-semibold">
                  {t('home.mallCardTitle')}
                </h3>
                <p className="text-sm text-stone-200">{t('home.mallCardSubtitle')}</p>
              </div>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F3E5AB] group-hover:bg-[#D4A037] text-[#0F213E] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors">
                <span>{t('home.mallCardDesc')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>

          {/* Ruamchok Market Card */}
          <Link
            to="/market"
            className={`group relative rounded-2xl overflow-hidden border transition-all min-h-[300px] sm:min-h-[330px] flex flex-col justify-end ${
              activeBrand === 'market' ? 'border-[#B45309] ring-2 ring-[#B45309]/25' : 'border-stone-200'
            }`}
          >
            <SafeImage
              src="/img/market-evening-food.jpg"
              alt={t('home.marketCardTitle')}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#1F110B]/92 via-[#2A1810]/45 to-transparent"
              aria-hidden="true"
            />
            <div className="relative p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
              <div className="space-y-1">
                <StoreIcon className="w-6 h-6 text-[#FDE68A] mb-2" />
                <h3 className="font-display text-2xl sm:text-3xl font-semibold">
                  {t('home.marketCardTitle')}
                </h3>
                <p className="text-sm text-stone-200">{t('home.marketCardSubtitle')}</p>
              </div>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FDE68A] group-hover:bg-[#F59E0B] text-[#1F110B] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors">
                <span>{t('home.marketCardDesc')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. Upcoming Events + Stay Updated Split (Matches Mockup Bottom Section) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left 8 cols: Upcoming Events */}
          <div className="lg:col-span-8 flex flex-col justify-between space-y-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F213E]">
                  {t('events.sectionTitle')}
                </h2>
                <p className="text-sm text-stone-600 mt-1">
                  {isTh ? 'อย่าพลาดกิจกรรมที่น่าสนใจตลอดเดือนนี้' : "Don't Miss What's Happening!"}
                </p>
              </div>
              <Link
                to="/events"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#0F213E] hover:text-[#B45309] whitespace-nowrap"
              >
                <span>{t('events.viewAll')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
              {upcomingEvents.map((evt) => (
                <Link
                  key={evt.id}
                  to={`/events/${evt.slug}`}
                  className="group bg-white rounded-xl border border-stone-200 overflow-hidden hover:shadow-md transition-all flex flex-col"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-stone-100">
                    <SafeImage
                      src={evt.image}
                      alt={pickText(evt.title, language)}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#0F213E] group-hover:text-[#B45309] line-clamp-2">
                      {pickText(evt.title, language)}
                    </h3>
                    <div className="space-y-0.5 text-xs text-stone-500">
                      <p className="font-medium text-stone-700 tabular-nums">
                        {evt.displayDay} {evt.displayMonth} {evt.year}
                      </p>
                      <p className="truncate">{evt.category}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Right 4 cols: Stay Updated Newsletter Card */}
          <div className="lg:col-span-4 relative rounded-2xl overflow-hidden bg-[#0F213E] text-white border border-stone-200 flex flex-col justify-end min-h-[300px]">
            <SafeImage
              src="/img/contact-doi-suthep-temple.jpg"
              alt="Chiang Mai Doi Suthep Golden Hour"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#09162C]/96 via-[#0F213E]/85 to-[#0F213E]/45"
              aria-hidden="true"
            />
            <div className="relative p-6 sm:p-7 space-y-4">
              <div className="w-9 h-9 rounded-lg border border-white/25 bg-white/10 flex items-center justify-center text-[#F3E5AB]">
                <Mail className="w-4 h-4" />
              </div>
              <div className="space-y-1.5">
                <h2 className="font-display text-2xl font-semibold">{t('home.stayUpdatedTitle')}</h2>
                <p className="text-xs sm:text-sm text-stone-200">{t('home.stayUpdatedDesc')}</p>
              </div>

              {newsletterDone ? (
                <div className="rounded-lg bg-white/15 border border-[#D4A037]/50 p-3 flex items-center gap-2 text-xs text-[#F3E5AB]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    {isTh ? 'ลงทะเบียนรับข่าวสารเรียบร้อยแล้ว (เดโม)' : 'Subscribed for demo updates!'}
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="space-y-2.5">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={isTh ? 'กรอกอีเมลของคุณ' : 'Your Email Address'}
                    aria-label={isTh ? 'กรอกอีเมลของคุณ' : 'Your Email Address'}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white text-stone-900 placeholder:text-stone-400 text-xs sm:text-sm focus:outline-none"
                  />
                  {newsletterError && (
                    <p className="text-xs text-[#FDE68A]">{newsletterError}</p>
                  )}
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D4A037] hover:bg-[#C39028] text-[#0F213E] text-xs font-semibold cursor-pointer transition-colors"
                  >
                    <span>{t('home.subscribeBtn')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Explore Our Stores */}
      <section className="bg-white border-y border-stone-200/80 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-xl space-y-2">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F213E] tracking-tight">
                {t('stores.sectionTitle')}
              </h2>
              <p className="text-sm sm:text-base text-stone-600">{t('stores.sectionSubtitle')}</p>
            </div>
            <Link
              to="/stores"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F213E] hover:text-[#B45309] whitespace-nowrap"
            >
              <span>{t('stores.viewAll')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <div className="relative w-full lg:max-w-md">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={storeQuery}
                onChange={(e) => setStoreQuery(e.target.value)}
                placeholder={t('stores.searchInput')}
                aria-label={t('stores.searchInput')}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-stone-300 bg-[#FAF9F6] text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#0F213E]/20"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  selectedCategory === 'All'
                    ? 'bg-[#0F213E] text-white'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {t('stores.allCategories')}
              </button>
              {STORE_CATEGORIES.slice(0, 5).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-[#0F213E] text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {pickText(cat.label, language)}
                </button>
              ))}
            </div>
          </div>

          {filteredStores.length === 0 ? (
            <div className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-10 text-center space-y-3">
              <p className="text-sm text-stone-600">{t('stores.noResults')}</p>
              <button
                type="button"
                onClick={() => {
                  setStoreQuery('');
                  setSelectedCategory('All');
                }}
                className="px-4 py-2 rounded-lg bg-[#0F213E] text-white text-xs font-semibold cursor-pointer"
              >
                {t('stores.resetFilters')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredStores.map((store) => (
                <StoreCard key={store.id} store={store} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. Promotions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F213E] tracking-tight">
              {t('promos.sectionTitle')}
            </h2>
            <p className="text-sm sm:text-base text-stone-600">{t('promos.sectionSubtitle')}</p>
          </div>
          <Link
            to="/promotions"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F213E] hover:text-[#B45309] whitespace-nowrap"
          >
            <span>{t('promos.viewAll')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPromotions.map((promo) => (
            <PromotionCard key={promo.id} promotion={promo} onSelect={setSelectedPromo} />
          ))}
        </div>
      </section>

      {/* 7. Leasing Opportunities */}
      <section className="bg-white border-t border-stone-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold text-[#B45309]">
                {isTh ? 'โอกาสทางธุรกิจและการเช่าพื้นที่' : 'Leasing Opportunities'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F213E] leading-tight">
                {t('leasing.headline')}
              </h2>
              <p className="text-base text-stone-600 leading-relaxed">
                {t('leasing.subtitle')}
              </p>

              <div className="space-y-3">
                {LEASING_BENEFITS.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#D4A037] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-stone-900">
                        {pickText(item.title, language)} · <span className="font-mono text-xs text-[#0F766E]">{item.metric}</span>
                      </p>
                      <p className="text-xs text-stone-600 mt-0.5">{pickText(item.description, language)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/leasing"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0F213E] hover:bg-[#1B3358] text-white text-sm font-semibold transition-colors"
                >
                  <span>{t('leasing.cta')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-stone-200">
                <SafeImage
                  src="/img/leasing-commercial-space.jpg"
                  alt={t('leasing.headline')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <PromotionDetailModal promotion={selectedPromo} onClose={() => setSelectedPromo(null)} />
    </div>
  );
}
