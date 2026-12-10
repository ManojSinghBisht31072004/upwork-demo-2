import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { StudyDestination } from '@/types';
import { ResponsiveImage } from '@/components/ResponsiveImage';

interface DestinationCardProps {
  destination: StudyDestination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-150 hover:border-slate-300">
      <ResponsiveImage
        src={destination.image}
        alt={destination.imageAlt}
        aspectClassName="aspect-[4/3]"
        fallbackLabel={`Study in ${destination.name}`}
      />
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium text-teal-700">
          {destination.typicalDegrees}
        </p>
        <h3 className="mt-1.5 font-display text-xl font-bold text-navy-900">
          Study in the {destination.name}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
          {destination.summary}
        </p>

        <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500">
          <span>Intakes: {destination.mainIntakes}</span>
        </div>

        <Link
          to={`/destinations#${destination.id}`}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 transition-colors hover:text-teal-700"
        >
          <span>Explore {destination.shortLabel} pathways</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
