import { Link } from 'react-router-dom';
import { Calendar, Clock, ExternalLink, MapPin } from 'lucide-react';
import type { PopUpEvent } from '@/types';
import { SafeImage } from './SafeImage';

interface EventCardProps {
  event: PopUpEvent;
}

export function EventCard({ event }: EventCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#073B2A]/10 bg-[#FFFDF7] text-[#073B2A] shadow-md transition-transform duration-200 hover:-translate-y-0.5">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#042419]">
        <SafeImage
          src={event.image}
          alt={event.imageAlt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="text-xs font-semibold text-[#A34321]">
            {event.isPast ? 'Past Event Archive (Sample)' : `Sample Pop-Up · ${event.neighborhood}`}
          </p>

          <h3 className="mt-1.5 text-xl font-bold text-[#073B2A] leading-snug">
            {event.title}
          </h3>

          <div className="mt-3 space-y-1.5 text-sm text-[#073B2A]/85">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#C85A32] shrink-0" aria-hidden="true" />
              <span>{event.dateLabel}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#C85A32] shrink-0" aria-hidden="true" />
              <span>{event.timeLabel}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#C85A32] shrink-0" aria-hidden="true" />
              <span>{event.location}</span>
            </div>
          </div>

          <p className="mt-3.5 text-sm leading-relaxed text-[#073B2A]/75">
            {event.description}
          </p>

          {event.highlights && event.highlights.length > 0 && (
            <p className="mt-3 text-xs font-medium text-[#073B2A]/70">
              {event.highlights.join(' · ')}
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#073B2A]/10 pt-4">
          <a
            href={event.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#073B2A] px-4 py-2 text-xs font-semibold text-[#FFF2D8] transition-colors hover:bg-[#052E20] whitespace-nowrap"
          >
            <span>Get Directions</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          {!event.isPast && (
            <Link
              to="/order"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC928] px-4 py-2 text-xs font-bold text-[#073B2A] transition-colors hover:bg-[#FFB800] whitespace-nowrap"
            >
              <span>Pre-Order Pickup</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
