import { ArrowLeft, Bell, Calendar, Check, Clock, MapPin, Play, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EventCard } from '@/components/EventCard';
import { SafeImage } from '@/components/SafeImage';
import { useApp } from '@/context/AppContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { formatDisplayDate, pickText } from '@/utils/localization';

export function EventDetailPage() {
  const { slug } = useParams();
  const { cms, language, t } = useApp();
  const isTh = language === 'th';

  const event = cms.events.find((e) => e.slug === slug);
  const [reminded, setReminded] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  useDocumentTitle(
    event ? `${pickText(event.title, language)} – Ruamchok` : isTh ? 'ไม่พบกิจกรรม' : 'Event Not Found'
  );

  if (!event) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold text-[#0F213E]">
          {isTh ? 'ไม่พบข้อมูลกิจกรรม' : 'Event Not Found'}
        </h1>
        <Link
          to="/events"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F213E] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('common.backToEvents')}</span>
        </Link>
      </div>
    );
  }

  const related = cms.events.filter((e) => e.id !== event.id).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      <div>
        <Link
          to={event.status === 'past' ? '/events/archive' : '/events'}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-[#0F213E] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{event.status === 'past' ? t('events.pastTab') : t('common.backToEvents')}</span>
        </Link>

        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-stone-200 bg-stone-100">
              <SafeImage
                src={event.image}
                alt={pickText(event.title, language)}
                loading="eager"
                className="w-full h-full object-cover"
              />
              {event.hasVideoRecap && (
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F213E]/90 hover:bg-[#0F213E] text-white text-xs font-semibold shadow-lg cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current text-[#D4A037]" />
                  <span>
                    {isTh ? 'ชมวิดีโอสรุปกิจกรรม (ตัวอย่าง)' : 'Watch Recap Preview (Demo)'} · {event.videoDuration}
                  </span>
                </button>
              )}
            </div>

            {event.galleryImages.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {event.galleryImages.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setLightboxImage(img)}
                    className="aspect-[16/10] rounded-xl overflow-hidden border border-stone-200 hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <SafeImage
                      src={img}
                      alt={`${pickText(event.title, language)} ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-stone-500">
                <span className={event.brand === 'mall' ? 'text-[#0F213E] font-semibold' : 'text-[#B45309] font-semibold'}>
                  {event.brand === 'mall' ? t('common.mall') : t('common.market')}
                </span>
                <span aria-hidden="true"> · </span>
                <span>{event.category}</span>
                <span aria-hidden="true"> · </span>
                <span>{event.status === 'past' ? (isTh ? 'กิจกรรมที่ผ่านมา' : 'Past Archive') : (isTh ? 'กำลังจะมาถึง' : 'Upcoming')}</span>
              </p>

              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F213E] leading-tight">
                {pickText(event.title, language)}
              </h1>
            </div>

            <div className="bg-white rounded-xl border border-stone-200 p-5 space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-[#D4A037] shrink-0" />
                <span className="font-medium text-stone-900 tabular-nums">
                  {formatDisplayDate(event.dateISO, language)}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#D4A037] shrink-0" />
                <span className="font-medium text-stone-900 tabular-nums">
                  {pickText(event.timeRange, language)}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#D4A037] shrink-0" />
                <span className="font-medium text-stone-900">
                  {pickText(event.location, language)}
                </span>
              </div>
            </div>

            <p className="text-base text-stone-700 leading-relaxed">
              {pickText(event.fullDescription, language)}
            </p>

            <div className="space-y-2.5">
              <h2 className="text-sm font-semibold text-stone-900">
                {isTh ? 'ไฮไลต์ภายในงาน' : 'Programme Highlights'}
              </h2>
              <ul className="space-y-2">
                {event.highlights.map((item, idx) => (
                  <li key={idx} className="px-4 py-2.5 rounded-lg bg-white border border-stone-200 text-sm text-stone-800">
                    {pickText(item, language)}
                  </li>
                ))}
              </ul>
            </div>

            {event.status === 'upcoming' && (
              <button
                type="button"
                onClick={() => setReminded((prev) => !prev)}
                className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  reminded
                    ? 'bg-[#0F766E] text-white'
                    : 'bg-[#D4A037] hover:bg-[#C39028] text-[#0F213E]'
                }`}
              >
                {reminded ? <Check className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
                <span>
                  {reminded
                    ? isTh
                      ? 'บันทึกเตือนความจำแล้ว (เดโม)'
                      : 'Saved to Your Visit List (Demo)'
                    : isTh
                      ? 'บันทึกเตือนความจำเข้าร่วมงาน'
                      : 'Save Event Reminder (Demo)'}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Related Events */}
      <section className="pt-8 border-t border-stone-200">
        <h2 className="font-display text-2xl font-semibold text-[#0F213E] mb-6">
          {isTh ? 'กิจกรรมอื่นๆ ที่น่าสนใจ' : 'More Events at Ruamchok'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {related.map((item) => (
            <EventCard key={item.id} event={item} />
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close gallery preview"
              className="absolute -top-10 right-0 text-white hover:text-[#F3E5AB] cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <SafeImage src={lightboxImage} alt="Event gallery preview" className="w-full rounded-xl max-h-[82vh] object-contain" />
          </div>
        </div>
      )}

      {/* Video Recap Placeholder Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="bg-[#0F213E] text-white rounded-2xl max-w-2xl w-full overflow-hidden border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video relative flex items-center justify-center bg-black">
              <SafeImage src={event.image} alt={pickText(event.title, language)} className="w-full h-full object-cover opacity-55" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-[#D4A037] text-[#0F213E] flex items-center justify-center">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </div>
                <p className="text-sm font-semibold">{pickText(event.title, language)}</p>
                <p className="text-xs text-stone-300 max-w-md">
                  {isTh
                    ? 'ตัวอย่างช่องแสดงวิดีโอสรุปกิจกรรม (สามารถเชื่อมต่อ YouTube / Vimeo หรือไฟล์วิดีโอจริงเมื่อขึ้นระบบจริง)'
                    : 'Video recap placeholder — ready to embed official Ruamchok highlight reels from your CMS or video host.'}
                </p>
              </div>
            </div>
            <div className="p-4 flex items-center justify-between text-xs text-stone-300">
              <span className="tabular-nums">Duration: {event.videoDuration ?? '02:00'}</span>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                className="px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                {isTh ? 'ปิดหน้าต่าง' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
