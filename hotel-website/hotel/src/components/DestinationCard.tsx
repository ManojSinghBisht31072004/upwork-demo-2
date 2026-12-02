import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Destination } from '../types/travel';
import { formatSek } from '../utils/formatters';
import { ResilientImage } from './ResilientImage';

interface DestinationCardProps {
  destination: Destination;
  featured?: boolean;
}

export function DestinationCard({ destination, featured = false }: DestinationCardProps) {
  return (
    <Link
      to={`/resor?destination=${destination.slug}`}
      className={`group relative block overflow-hidden rounded-lg bg-[#E9E1D5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D32] ${
        featured ? 'aspect-[16/10] md:aspect-auto md:h-full min-h-[280px]' : 'aspect-[4/3]'
      }`}
    >
      <ResilientImage
        src={destination.image}
        alt={destination.imageAlt}
        fallbackTitle={destination.name}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
      />
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4 text-[#F8F7F3]">
        <div className="space-y-1">
          <p className="text-xs font-medium tracking-wide text-[#DCE5DC]">
            {destination.country} · {destination.flightTimeLabel}
          </p>
          <h3 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            {destination.name}
          </h3>
          {featured ? (
            <p className="text-sm text-[#F8F7F3]/85 max-w-md pt-0.5 hidden sm:block">
              {destination.shortDescription}
            </p>
          ) : null}
        </div>
        <div className="text-right shrink-0">
          <span className="block text-[11px] uppercase tracking-wider text-[#DCE5DC]">
            Från
          </span>
          <span className="inline-flex items-center gap-1 text-base font-semibold tabular-nums text-white">
            {formatSek(destination.startingPrice)}
            <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
