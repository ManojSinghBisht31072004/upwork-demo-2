import { ArrowLeft, Film, Images, Play, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { EventCard } from '@/components/EventCard';
import { SafeImage } from '@/components/SafeImage';
import { useApp } from '@/context/AppContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { EventCategory, EventItem } from '@/types/cms';
import { pickText } from '@/utils/localization';

export function PastEventsArchivePage() {
  const { cms, language, t } = useApp();
  const isTh = language === 'th';

  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<'All' | EventCategory>('All');
  const [viewMode, setViewMode] = useState<'events' | 'gallery'>('events');
  const [previewEvent, setPreviewEvent] = useState<EventItem | null>(null);

  useDocumentTitle(
    isTh ? 'คลังภาพกิจกรรมที่ผ่านมา – รวมโชค' : 'Past Events Archive – Ruamchok Mall & Market',
    t('events.sectionSubtitle')
  );

  const pastEvents = useMemo(() => cms.events.filter((e) => e.status === 'past'), [cms.events]);

  const years = useMemo(() => {
    const set = new Set<string>();
    pastEvents.forEach((e) => set.add(String(e.year)));
    return ['All', ...Array.from(set).sort((a, b) => Number(b) - Number(a))];
  }, [pastEvents]);

  const categories = useMemo(() => {
    const set = new Set<EventCategory>();
    pastEvents.forEach((e) => set.add(e.category));
    return ['All' as const, ...Array.from(set)];
  }, [pastEvents]);

  const filtered = useMemo(() => {
    return pastEvents.filter((e) => {
      const matchYear = selectedYear === 'All' || String(e.year) === selectedYear;
      const matchCat = selectedCategory === 'All' || e.category === selectedCategory;
      return matchYear && matchCat;
    });
  }, [pastEvents, selectedYear, selectedCategory]);

  const galleryItems = useMemo(() => {
    return filtered.flatMap((evt) =>
      evt.galleryImages.map((img, idx) => ({
        id: `${evt.id}-img-${idx}`,
        src: img,
        event: evt,
      }))
    );
  }, [filtered]);

  return (
    <div>
      {/* Archive Header */}
      <section className="bg-white border-b border-stone-200 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            to="/events"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-[#0F213E]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('common.backToEvents')}</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-[#B45309]">
                {isTh ? 'ความทรงจำและชุมชนเชียงใหม่' : 'Community Heritage & Celebrations'}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0F213E]">
                {t('events.pastTab')}
              </h1>
              <p className="text-base text-stone-600">
                {isTh
                  ? 'รวบรวมภาพบรรยากาศเทศกาลวัฒนธรรมล้านนา มหกรรมอาหาร และกิจกรรมดนตรีตลอดหลายปีที่ผ่านมา'
                  : 'Explore past cultural festivals, Northern culinary fairs, craft markets, and twilight concerts across Ruamchok Mall and Market.'}
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-stone-100 w-fit shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('events')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  viewMode === 'events' ? 'bg-[#0F213E] text-white' : 'text-stone-700'
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>{isTh ? 'มุมมองกิจกรรม' : 'Events View'}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('gallery')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  viewMode === 'gallery' ? 'bg-[#0F213E] text-white' : 'text-stone-700'
                }`}
              >
                <Images className="w-3.5 h-3.5" />
                <span>{isTh ? 'มุมมองแกลเลอรี' : 'Gallery View'}</span>
              </button>
            </div>
          </div>

          {/* Year & Category Filters */}
          <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-1.5">
              {years.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setSelectedYear(yr)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
                    selectedYear === yr ? 'bg-[#D4A037] text-[#0F213E]' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {yr === 'All' ? (isTh ? 'ทุกปี' : 'All Years') : yr}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    selectedCategory === cat ? 'bg-[#0F213E] text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {cat === 'All' ? t('stores.allCategories') : cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Archive Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center space-y-3">
            <p className="text-sm text-stone-600">
              {isTh ? 'ไม่พบกิจกรรมในปีหรือหมวดหมู่ที่เลือก' : 'No archived events match your filter.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedYear('All');
                setSelectedCategory('All');
              }}
              className="px-4 py-2 rounded-lg bg-[#0F213E] text-white text-xs font-semibold cursor-pointer"
            >
              {t('stores.resetFilters')}
            </button>
          </div>
        ) : viewMode === 'events' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((evt) => (
              <EventCard key={evt.id} event={evt} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {galleryItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPreviewEvent(item.event)}
                className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-stone-200 bg-stone-100 text-left cursor-pointer"
              >
                <SafeImage
                  src={item.src}
                  alt={pickText(item.event.title, language)}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent flex flex-col justify-end p-4 text-white">
                  <p className="text-[11px] text-[#F3E5AB] font-medium tabular-nums">
                    {item.event.year} · {item.event.category}
                  </p>
                  <p className="text-sm font-semibold line-clamp-1">
                    {pickText(item.event.title, language)}
                  </p>
                </div>
                {item.event.hasVideoRecap && (
                  <span className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white">
                    <Play className="w-3.5 h-3.5 fill-current" />
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </section>

      {previewEvent && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={() => setPreviewEvent(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9]">
              <SafeImage
                src={previewEvent.image}
                alt={pickText(previewEvent.title, language)}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setPreviewEvent(null)}
                aria-label="Close modal"
                className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-stone-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <p className="text-xs font-medium text-stone-500 tabular-nums">
                {previewEvent.displayDay} {previewEvent.displayMonth} {previewEvent.year} · {previewEvent.category}
              </p>
              <h3 className="text-xl font-bold text-[#0F213E]">{pickText(previewEvent.title, language)}</h3>
              <p className="text-sm text-stone-600">{pickText(previewEvent.fullDescription, language)}</p>
              <div className="pt-2">
                <Link
                  to={`/events/${previewEvent.slug}`}
                  className="inline-flex items-center px-4 py-2 rounded-lg bg-[#0F213E] text-white text-xs font-semibold"
                >
                  {t('events.learnMore')} →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
