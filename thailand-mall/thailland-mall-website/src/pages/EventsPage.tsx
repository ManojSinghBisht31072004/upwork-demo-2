import { ArrowRight, Calendar, MapPin, Play, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SafeImage } from '@/components/SafeImage';
import { useApp } from '@/context/AppContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { EventCategory, EventItem } from '@/types/cms';
import { pickText } from '@/utils/localization';

type EventsPageTab = 'upcoming' | 'past' | 'gallery' | 'videos';

const EVENT_CATEGORIES: EventCategory[] = [
  'Cultural Festival',
  'Food & Culinary',
  'Live Music',
  'Community & Craft',
  'Seasonal Market',
];

export function EventsPage() {
  const { cms, language, t } = useApp();
  const isTh = language === 'th';

  const [activeTab, setActiveTab] = useState<EventsPageTab>('upcoming');
  const [selectedCategory, setSelectedCategory] = useState<'All' | EventCategory>('All');
  const [lightboxPhoto, setLightboxPhoto] = useState<{ src: string; caption: string } | null>(null);
  const [activeVideoEvent, setActiveVideoEvent] = useState<EventItem | null>(null);

  useDocumentTitle(
    isTh ? 'กิจกรรมและเทศกาล – รวมโชคมอลล์ และ ตลาดรวมโชค' : 'Events – Ruamchok Mall & Ruamchok Market',
    t('events.sectionSubtitle')
  );

  const filteredEvents = useMemo(() => {
    const statusTarget = activeTab === 'past' ? 'past' : 'upcoming';
    return cms.events.filter((evt) => {
      const matchesStatus = evt.status === statusTarget;
      const matchesCat = selectedCategory === 'All' || evt.category === selectedCategory;
      return matchesStatus && matchesCat;
    });
  }, [cms.events, activeTab, selectedCategory]);

  const galleryPhotos = useMemo(() => {
    const seen = new Set<string>();
    const items: Array<{ id: string; src: string; caption: string; tag: string }> = [];

    cms.events.forEach((evt) => {
      if (evt.image && !seen.has(evt.image)) {
        seen.add(evt.image);
        items.push({
          id: `evt-${evt.id}`,
          src: evt.image,
          caption: pickText(evt.title, language),
          tag: evt.category,
        });
      }
      evt.galleryImages?.forEach((imgPath: string, idx: number) => {
        if (!seen.has(imgPath)) {
          seen.add(imgPath);
          items.push({
            id: `gal-${evt.id}-${idx}`,
            src: imgPath,
            caption: pickText(evt.title, language),
            tag: evt.category,
          });
        }
      });
    });

    return items;
  }, [cms.events, language]);

  const videoEvents = useMemo(() => {
    const withVideo = cms.events.filter((evt) => evt.hasVideoRecap);
    return withVideo.length > 0 ? withVideo : cms.events.slice(0, 3);
  }, [cms.events]);

  return (
    <div>
      {/* Twilight Concert Hero Banner */}
      <section className="relative bg-stone-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="/img/events-live-concert.jpg"
            alt={isTh ? 'การแสดงดนตรีสดและกิจกรรมชุมชน ณ รวมโชค' : 'Live music and evening celebration at Ruamchok'}
            loading="eager"
            className="w-full h-full object-cover saturate-[1.3] brightness-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/62 via-black/26 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
          <div className="max-w-2xl space-y-3">
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
              {isTh ? 'กิจกรรม' : 'Events'}
            </h1>
            <p className="text-sm sm:text-lg text-white/95 leading-relaxed max-w-xl drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]">
              {isTh
                ? 'ร่วมเป็นส่วนหนึ่งของชุมชนเชียงใหม่ พร้อมกิจกรรมและเทศกาลตลอดทั้งปี'
                : 'Be Part of Our Community'}
            </p>
          </div>
        </div>
      </section>

      {/* 4 Underline Tabs + Category Pills */}
      <section className="bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-7 overflow-x-auto border-b lg:border-b-0 border-stone-200">
            {(
              [
                { id: 'upcoming', label: t('events.upcomingTab') },
                { id: 'past', label: t('events.pastTab') },
                { id: 'gallery', label: isTh ? 'แกลเลอรีภาพ' : 'Gallery' },
                { id: 'videos', label: isTh ? 'วิดีโอ' : 'Videos' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`pb-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-[#0F213E] text-[#0F213E]'
                    : 'border-transparent text-stone-500 hover:text-stone-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {(activeTab === 'upcoming' || activeTab === 'past') && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  selectedCategory === 'All' ? 'bg-[#0F213E] text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {t('stores.allCategories')}
              </button>
              {EVENT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    selectedCategory === cat ? 'bg-[#0F213E] text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 space-y-8">
        {(activeTab === 'upcoming' || activeTab === 'past') && (
          <>
            {filteredEvents.length === 0 ? (
              <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center space-y-3">
                <p className="text-sm text-stone-600">
                  {isTh ? 'ไม่พบกิจกรรมในหมวดหมู่ที่เลือก' : 'No events found for this filter.'}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className="px-4 py-2 rounded-lg bg-[#0F213E] text-white text-xs font-semibold cursor-pointer"
                >
                  {t('stores.resetFilters')}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredEvents.map((evt) => {
                  const isMall = evt.brand === 'mall';
                  return (
                    <article
                      key={evt.id}
                      className="group bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 flex flex-col md:flex-row md:items-center gap-5 hover:border-stone-300 hover:shadow-sm transition-all"
                    >
                      <Link
                        to={`/events/${evt.slug}`}
                        className="w-full md:w-56 aspect-[16/10] rounded-xl overflow-hidden bg-stone-100 shrink-0"
                      >
                        <SafeImage
                          src={evt.image}
                          alt={pickText(evt.title, language)}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      </Link>

                      <div className="flex-1 min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className={isMall ? 'text-[#0F213E] font-semibold' : 'text-[#B45309] font-semibold'}>
                            {isMall ? t('common.mall') : t('common.market')}
                          </span>
                          <span className="text-stone-300" aria-hidden="true">·</span>
                          <span className="text-stone-500 font-medium">{evt.category}</span>
                        </div>

                        <h2 className="text-lg sm:text-xl font-semibold text-[#0F213E]">
                          <Link to={`/events/${evt.slug}`} className="hover:underline">
                            {pickText(evt.title, language)}
                          </Link>
                        </h2>

                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-stone-600 pt-0.5">
                          <span className="inline-flex items-center gap-1.5 font-medium tabular-nums">
                            <Calendar className="w-3.5 h-3.5 text-[#D4A037]" />
                            <span>
                              {evt.displayDay} {evt.displayMonth} {evt.year}
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-stone-400" />
                            <span>{pickText(evt.location, language)}</span>
                          </span>
                        </div>
                      </div>

                      <div className="md:shrink-0 pt-2 md:pt-0">
                        <Link
                          to={`/events/${evt.slug}`}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] hover:bg-[#0F213E] text-[#0F213E] hover:text-white text-xs font-semibold transition-colors"
                        >
                          <span>{t('events.learnMore')}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-stone-600">
                {isTh
                  ? 'ภาพบรรยากาศงานเทศกาล ดนตรี และตลาดชุมชน ณ รวมโชค เชียงใหม่'
                  : 'Captured festival, concert, and culinary highlights across Ruamchok Mall & Market.'}
              </p>
              <Link
                to="/events/archive"
                className="text-xs font-semibold text-[#0F213E] hover:underline whitespace-nowrap"
              >
                {isTh ? 'เปิดคลังกิจกรรมย้อนหลังทั้งหมด →' : 'Full Archive →'}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {galleryPhotos.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxPhoto({ src: item.src, caption: item.caption })}
                  className="group text-left bg-white rounded-2xl border border-stone-200 overflow-hidden hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-stone-100">
                    <SafeImage
                      src={item.src}
                      alt={item.caption}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] font-semibold text-[#B45309]">{item.tag}</p>
                    <p className="text-sm font-semibold text-[#0F213E] mt-0.5 line-clamp-1">{item.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'videos' && (
          <div className="space-y-6">
            <p className="text-sm text-stone-600">
              {isTh
                ? 'ชมวิดีโอสรุปบรรยากาศไฮไลต์จากกิจกรรมและคอนเสิร์ตที่ผ่านมา (ตัวอย่างระบบต้นแบบ)'
                : 'Watch event highlight reels from recent Chiang Mai festivals and evening performances (Prototype Recap).'}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {videoEvents.map((evt) => (
                <button
                  key={evt.id}
                  type="button"
                  onClick={() => setActiveVideoEvent(evt)}
                  className="group text-left bg-white rounded-2xl border border-stone-200 overflow-hidden hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-stone-900">
                    <SafeImage
                      src={evt.image}
                      alt={pickText(evt.title, language)}
                      className="w-full h-full object-cover opacity-85 group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-[#D4A037] text-[#0F213E] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </div>
                    <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/75 text-white text-[11px] font-mono tabular-nums">
                      {evt.videoDuration ?? '01:45'}
                    </span>
                  </div>
                  <div className="p-4 space-y-1">
                    <p className="text-xs font-medium text-[#B45309]">
                      {evt.displayDay} {evt.displayMonth} {evt.year}
                    </p>
                    <h3 className="text-base font-semibold text-[#0F213E]">{pickText(evt.title, language)}</h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Gallery Lightbox Modal */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/10] bg-stone-900">
              <SafeImage src={lightboxPhoto.src} alt={lightboxPhoto.caption} className="w-full h-full object-cover" />
            </div>
            <div className="px-5 py-4 flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-[#0F213E]">{lightboxPhoto.caption}</p>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close"
                className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Video Recap Preview Modal */}
      {activeVideoEvent && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveVideoEvent(null)}
        >
          <div
            className="max-w-2xl w-full bg-[#0F213E] text-white rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video bg-black">
              <SafeImage
                src={activeVideoEvent.image}
                alt={pickText(activeVideoEvent.title, language)}
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1930] via-transparent to-black/40 flex flex-col items-center justify-center p-6 text-center gap-3">
                <span className="px-3 py-1 rounded-full bg-[#D4A037] text-[#0F213E] text-xs font-semibold">
                  {isTh ? 'ตัวอย่างวิดีโอสรุปงาน' : 'Event Video Recap Preview'} · {activeVideoEvent.videoDuration ?? '01:45'}
                </span>
                <h3 className="text-xl font-semibold">{pickText(activeVideoEvent.title, language)}</h3>
                <p className="text-xs text-stone-300 max-w-md">
                  {pickText(activeVideoEvent.summary, language)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideoEvent(null)}
                aria-label="Close"
                className="absolute top-3 right-3 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="px-5 py-3.5 flex items-center justify-between text-xs">
              <span className="text-stone-300">{pickText(activeVideoEvent.location, language)}</span>
              <Link
                to={`/events/${activeVideoEvent.slug}`}
                onClick={() => setActiveVideoEvent(null)}
                className="font-semibold text-[#F3E5AB] hover:underline"
              >
                {isTh ? 'เปิดหน้ารายละเอียดกิจกรรม →' : 'View Event Page →'}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
