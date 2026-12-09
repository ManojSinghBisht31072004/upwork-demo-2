import { ArrowRight, Clock, MapPin, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '@/components/SafeImage';
import { useApp } from '@/context/AppContext';
import { EventItem } from '@/types/cms';
import { pickText } from '@/utils/localization';

interface EventCardProps {
  event: EventItem;
  variant?: 'horizontal' | 'vertical';
}

export function EventCard({ event, variant = 'vertical' }: EventCardProps) {
  const { language, t } = useApp();
  const isMall = event.brand === 'mall';

  if (variant === 'horizontal') {
    return (
      <Link
        to={`/events/${event.slug}`}
        className="group flex flex-col sm:flex-row bg-white rounded-xl border border-stone-200 overflow-hidden hover:border-stone-300 hover:shadow-md transition-all duration-200"
      >
        <div className="relative sm:w-44 aspect-[16/10] sm:aspect-auto shrink-0 overflow-hidden bg-stone-100">
          <SafeImage
            src={event.image}
            alt={pickText(event.title, language)}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
          <div className="absolute top-3 left-3 w-12 py-1.5 rounded-lg bg-[#0F213E] text-white text-center shadow-sm">
            <div className="text-base font-bold leading-none tabular-nums">{event.displayDay}</div>
            <div className="text-[10px] font-semibold tracking-wider text-[#F3E5AB] mt-0.5">
              {event.displayMonth}
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-stone-500">
              <span className={isMall ? 'text-[#0F213E] font-semibold' : 'text-[#B45309] font-semibold'}>
                {isMall ? t('common.mall') : t('common.market')}
              </span>
              <span aria-hidden="true"> · </span>
              <span>{event.category}</span>
            </p>
            <h3 className="text-base font-semibold text-stone-900 group-hover:text-[#0F213E] transition-colors">
              {pickText(event.title, language)}
            </h3>
          </div>

          <div className="space-y-1 text-xs text-stone-600">
            <p className="flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              <span className="truncate">{pickText(event.location, language)}</span>
            </p>
            <p className="flex items-center gap-1.5 tabular-nums">
              <Clock className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              <span>{pickText(event.timeRange, language)}</span>
            </p>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/events/${event.slug}`}
      className="group flex flex-col bg-white rounded-xl border border-stone-200 overflow-hidden hover:border-stone-300 hover:shadow-md transition-all duration-200"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
        <SafeImage
          src={event.image}
          alt={pickText(event.title, language)}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 px-2.5 py-1.5 rounded-lg bg-[#0F213E]/95 text-white text-center">
          <div className="text-base font-bold leading-none tabular-nums">{event.displayDay}</div>
          <div className="text-[10px] font-semibold tracking-wider text-[#F3E5AB] mt-0.5">
            {event.displayMonth} {event.year}
          </div>
        </div>
        {event.hasVideoRecap && (
          <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/75 text-white text-xs font-medium">
            <Play className="w-3 h-3 fill-current" />
            <span className="tabular-nums">{event.videoDuration ?? 'Recap'}</span>
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-stone-500 truncate">
            <span className={isMall ? 'text-[#0F213E] font-semibold' : 'text-[#B45309] font-semibold'}>
              {isMall ? t('common.mall') : t('common.market')}
            </span>
            <span aria-hidden="true"> · </span>
            <span>{event.category}</span>
          </p>
          <h3 className="text-lg font-semibold text-stone-900 group-hover:text-[#0F213E] transition-colors">
            {pickText(event.title, language)}
          </h3>
          <p className="text-sm text-stone-600 line-clamp-2">
            {pickText(event.summary, language)}
          </p>
        </div>

        <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2 text-xs text-stone-500">
          <span className="truncate">{pickText(event.location, language)}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#0F213E] shrink-0">
            <span>{t('events.learnMore')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
