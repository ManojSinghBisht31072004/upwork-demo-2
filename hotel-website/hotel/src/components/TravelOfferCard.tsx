import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Plane, Star } from 'lucide-react';
import { TravelOffer } from '../types/travel';
import {
  formatBeachDistance,
  formatFlightDuration,
  formatSek,
  formatSwedishDate,
  formatTravellersLabel,
  getGuestScoreLabel,
} from '../utils/formatters';
import { ResilientImage } from './ResilientImage';

interface TravelOfferCardProps {
  offer: TravelOffer;
  adults?: number;
  childrenCount?: number;
  isSaved: boolean;
  onToggleSave: (offerId: string) => void;
  variant?: 'list' | 'grid';
}

export function TravelOfferCard({
  offer,
  adults = 2,
  childrenCount = 0,
  isSaved,
  onToggleSave,
  variant = 'list',
}: TravelOfferCardProps) {
  const payingTravellers = adults + childrenCount * 0.7;
  const totalEstimatedPrice = Math.round(offer.pricePerPerson * payingTravellers);
  const querySuffix = `?adults=${adults}&children=${childrenCount}`;
  const detailPath = `/erbjudande/${offer.id}${querySuffix}`;

  if (variant === 'grid') {
    return (
      <article className="group bg-white border border-[#242724]/10 rounded-lg overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-[0_12px_32px_-12px_rgba(24,61,50,0.16)]">
        <div className="relative aspect-[4/3] overflow-hidden bg-[#E9E1D5]">
          <Link to={detailPath} className="block w-full h-full">
            <ResilientImage
              src={offer.images[0]}
              alt={`${offer.hotelName} i ${offer.destinationName}`}
              fallbackTitle={offer.hotelName}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </Link>
          <button
            type="button"
            onClick={() => onToggleSave(offer.id)}
            aria-label={isSaved ? 'Ta bort från sparade' : 'Spara resa'}
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-[#242724] flex items-center justify-center shadow-sm hover:bg-white transition-colors cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 ${isSaved ? 'fill-[#183D32] text-[#183D32]' : 'text-[#242724]'}`}
              strokeWidth={1.75}
            />
          </button>
        </div>

        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs text-[#242724]/65">
              <span>
                {offer.destinationName} · {offer.area}
              </span>
              <span className="inline-flex items-center gap-0.5 text-[#183D32]" aria-label={`${offer.starRating} stjärnor`}>
                {Array.from({ length: offer.starRating }).map((_, idx) => (
                  <Star key={idx} className="w-3 h-3 fill-[#183D32] text-[#183D32]" />
                ))}
              </span>
            </div>

            <Link to={detailPath} className="block">
              <h3 className="font-editorial text-2xl font-semibold text-[#242724] group-hover:text-[#183D32] transition-colors leading-snug">
                {offer.hotelName}
              </h3>
            </Link>

            <p className="text-xs text-[#242724]/75">
              {offer.mealPlan} · {offer.durationNights} nätter · {offer.departureAirport}
            </p>
            <p className="text-xs text-[#242724]/60">
              Avresa {formatSwedishDate(offer.departureDate)} · {offer.provider}
            </p>
          </div>

          <div className="pt-4 border-t border-[#242724]/10 flex items-end justify-between gap-3">
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#242724]/55">
                Per person
              </span>
              <span className="text-xl font-semibold text-[#242724] tabular-nums">
                {formatSek(offer.pricePerPerson)}
              </span>
            </div>

            <Link
              to={detailPath}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#183D32] hover:bg-[#122E25] text-[#F8F7F3] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              Jämför resa
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  // Editorial List Layout (Search Results Page)
  return (
    <article className="group bg-white border border-[#242724]/10 rounded-lg overflow-hidden transition-shadow duration-200 hover:shadow-[0_12px_32px_-14px_rgba(24,61,50,0.18)]">
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Image Column */}
        <div className="md:col-span-4 relative aspect-[4/3] md:aspect-auto md:min-h-[250px] overflow-hidden bg-[#E9E1D5]">
          <Link to={detailPath} className="block w-full h-full">
            <ResilientImage
              src={offer.images[0]}
              alt={`${offer.hotelName} i ${offer.area}, ${offer.destinationName}`}
              fallbackTitle={offer.hotelName}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </Link>
          <button
            type="button"
            onClick={() => onToggleSave(offer.id)}
            aria-label={isSaved ? 'Ta bort från sparade' : 'Spara resa'}
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-[#242724] flex items-center justify-center shadow-sm hover:bg-white transition-colors cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 ${isSaved ? 'fill-[#183D32] text-[#183D32]' : 'text-[#242724]'}`}
              strokeWidth={1.75}
            />
          </button>
        </div>

        {/* Details Column */}
        <div className="md:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs text-[#242724]/65">
              <span>
                {offer.destinationName} · {offer.area}
              </span>
              <span className="inline-flex items-center gap-0.5" aria-label={`${offer.starRating} stjärnor`}>
                {Array.from({ length: offer.starRating }).map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-[#183D32] text-[#183D32]" />
                ))}
              </span>
            </div>

            <Link to={detailPath} className="block">
              <h3 className="font-editorial text-2xl sm:text-[26px] font-semibold text-[#242724] group-hover:text-[#183D32] transition-colors leading-tight">
                {offer.hotelName}
              </h3>
            </Link>

            <div className="text-xs font-medium text-[#242724]/80 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-[#183D32] font-semibold tabular-nums">
                {offer.guestRating.toFixed(1).replace('.', ',')} / 10
              </span>
              <span>{getGuestScoreLabel(offer.guestRating)}</span>
              <span aria-hidden="true" className="text-[#242724]/30">·</span>
              <span className="text-[#242724]/60 tabular-nums">
                {offer.reviewCount} omdömen
              </span>
            </div>

            <p className="text-sm text-[#242724]/80 pt-1">
              {offer.mealPlan} · {offer.accommodationType} ·{' '}
              {formatBeachDistance(offer.beachDistanceMeters)}
            </p>
          </div>

          <div className="pt-3 border-t border-[#242724]/10 space-y-1.5 text-xs text-[#242724]/75">
            <div className="flex items-center gap-2">
              <Plane className="w-3.5 h-3.5 text-[#183D32] shrink-0" strokeWidth={1.75} />
              <span>
                {offer.departureAirport} ({offer.airportCode} → {offer.destinationAirportCode}) · Direktflyg {formatFlightDuration(offer.flightDurationMinutes)}
              </span>
            </div>
            <p className="pl-5 text-[#242724]/65 tabular-nums">
              {offer.durationNights} nätter · {formatSwedishDate(offer.departureDate)} – {formatSwedishDate(offer.returnDate)}
            </p>
          </div>
        </div>

        {/* Price & Comparison CTA Column */}
        <div className="md:col-span-3 p-5 sm:p-6 bg-[#F8F7F3]/75 border-t md:border-t-0 md:border-l border-[#242724]/10 flex flex-col justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#183D32]">
              {offer.availabilityLabel}
            </p>
            <p className="text-xs text-[#242724]/65">
              Bästa pris via <span className="font-semibold text-[#242724]">{offer.provider}</span>
            </p>
            {offer.providerQuotes.length > 1 ? (
              <p className="text-[11px] text-[#242724]/55">
                Jämförd hos {offer.providerQuotes.length} researrangörer
              </p>
            ) : null}
          </div>

          <div className="space-y-3">
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#242724]/55">
                Pris per person
              </span>
              <span className="block text-2xl sm:text-[26px] font-semibold text-[#242724] tabular-nums tracking-tight">
                {formatSek(offer.pricePerPerson)}
              </span>
              <span className="block text-xs text-[#242724]/65 tabular-nums mt-0.5">
                Totalt {formatSek(totalEstimatedPrice)} ({formatTravellersLabel(adults, childrenCount)})
              </span>
            </div>

            <Link
              to={detailPath}
              className="w-full min-h-[44px] px-4 py-2.5 bg-[#183D32] hover:bg-[#122E25] text-[#F8F7F3] text-sm font-semibold rounded-md transition-colors duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              Se erbjudande
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
