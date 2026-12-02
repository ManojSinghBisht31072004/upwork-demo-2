import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  Check,
  ChevronRight,
  MapPin,
  Plane,
  Star,
  Umbrella,
  Utensils,
} from 'lucide-react';
import { BookingPanel } from '../components/BookingPanel';
import { HotelGallery } from '../components/HotelGallery';
import { TravelOfferCard } from '../components/TravelOfferCard';
import { TRAVEL_OFFERS } from '../data/offers';
import { ProviderQuote } from '../types/travel';
import {
  formatBeachDistance,
  formatSek,
  getGuestScoreLabel,
} from '../utils/formatters';

interface OfferDetailsPageProps {
  isSaved: (id: string) => boolean;
  onToggleSave: (id: string) => void;
}

export function OfferDetailsPage({
  isSaved,
  onToggleSave,
}: OfferDetailsPageProps) {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const offer = TRAVEL_OFFERS.find((item) => item.id === id);

  const initialAdults = Number(searchParams.get('adults') || '2');
  const initialChildren = Number(searchParams.get('children') || '0');

  const [selectedQuote, setSelectedQuote] = useState<ProviderQuote | null>(
    offer ? offer.providerQuotes[0] : null,
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (offer) {
      setSelectedQuote(offer.providerQuotes[0]);
    }
  }, [offer]);

  if (!offer || !selectedQuote) {
    return (
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-20 text-center space-y-4">
        <h1 className="font-editorial text-4xl font-semibold text-[#242724]">
          Erbjudandet hittades inte
        </h1>
        <p className="text-sm text-[#242724]/75">
          Resan du sökte verkar ha tagits bort eller uppdaterats.
        </p>
        <Link
          to="/resor"
          className="inline-flex items-center px-5 py-2.5 bg-[#183D32] text-[#F8F7F3] text-sm font-semibold rounded-md"
        >
          Tillbaka till sökresultat
        </Link>
      </div>
    );
  }

  const similarOffers = TRAVEL_OFFERS.filter(
    (item) => item.id !== offer.id,
  )
    .sort((a, b) => {
      const aSameDest = a.destinationSlug === offer.destinationSlug ? 1 : 0;
      const bSameDest = b.destinationSlug === offer.destinationSlug ? 1 : 0;
      if (aSameDest !== bSameDest) return bSameDest - aSameDest;
      return b.recommendedScore - a.recommendedScore;
    })
    .slice(0, 3);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 space-y-12">
      {/* Breadcrumb */}
      <nav aria-label="Brödsmulor" className="flex flex-wrap items-center gap-1.5 text-xs text-[#242724]/65">
        <Link to="/" className="hover:text-[#183D32] transition-colors">
          Hem
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#242724]/40" />
        <Link
          to={`/resor?destination=${offer.destinationSlug}`}
          className="hover:text-[#183D32] transition-colors"
        >
          {offer.destinationName}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#242724]/40" />
        <span className="font-medium text-[#242724]">{offer.hotelName}</span>
      </nav>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Content Column */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#242724]/70">
              <span className="inline-flex items-center gap-1 font-medium text-[#183D32]">
                <MapPin className="w-3.5 h-3.5" strokeWidth={1.75} />
                {offer.area}, {offer.destinationName}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-0.5" aria-label={`${offer.starRating} stjärnor`}>
                {Array.from({ length: offer.starRating }).map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-[#183D32] text-[#183D32]" />
                ))}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums font-medium text-[#242724]">
                {offer.guestRating.toFixed(1).replace('.', ',')} / 10 ({getGuestScoreLabel(offer.guestRating)}, {offer.reviewCount} omdömen)
              </span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#242724] tracking-tight leading-[1.08]">
              {offer.hotelName}
            </h1>
          </div>

          {/* Interactive Image Gallery */}
          <HotelGallery hotelName={offer.hotelName} images={offer.images} />

          {/* Key Facts Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-[#242724]/12">
            <div className="space-y-1">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#242724]/55">
                <Umbrella className="w-3.5 h-3.5 text-[#183D32]" strokeWidth={1.75} />
                Strandavstånd
              </span>
              <p className="text-sm font-medium text-[#242724]">
                {formatBeachDistance(offer.beachDistanceMeters)}
              </p>
            </div>
            <div className="space-y-1">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#242724]/55">
                <Utensils className="w-3.5 h-3.5 text-[#183D32]" strokeWidth={1.75} />
                Måltider
              </span>
              <p className="text-sm font-medium text-[#242724]">{offer.mealPlan}</p>
            </div>
            <div className="space-y-1">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#242724]/55">
                <Plane className="w-3.5 h-3.5 text-[#183D32]" strokeWidth={1.75} />
                Avresa från
              </span>
              <p className="text-sm font-medium text-[#242724]">
                {offer.departureAirport}
              </p>
            </div>
            <div className="space-y-1">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#242724]/55">
                Boendetyp
              </span>
              <p className="text-sm font-medium text-[#242724]">
                {offer.accommodationType}
              </p>
            </div>
          </div>

          {/* Editorial Description */}
          <section className="space-y-4">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#242724]">
              Om hotellet och läget
            </h2>
            <p className="text-base text-[#242724]/85 leading-relaxed">
              {offer.description}
            </p>
            <ul className="space-y-2 pt-2">
              {offer.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#242724]/85"
                >
                  <Check className="w-4 h-4 text-[#183D32] shrink-0 mt-0.5" strokeWidth={2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Facilities */}
          <section className="space-y-4 pt-6 border-t border-[#242724]/12">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#242724]">
              Faciliteter och bekvämligheter
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {offer.facilities.map((facility) => (
                <div
                  key={facility}
                  className="flex items-center gap-2.5 text-sm text-[#242724]/85 py-1.5 border-b border-[#242724]/8"
                >
                  <Check className="w-4 h-4 text-[#183D32] shrink-0" strokeWidth={1.75} />
                  <span>{facility}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Provider Comparison Table */}
          <section className="space-y-4 pt-6 border-t border-[#242724]/12">
            <div className="space-y-1">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#242724]">
                Jämför pris hos researrangörer
              </h2>
              <p className="text-xs text-[#242724]/65">
                Välj arrangör för att uppdatera bokningspanelen till höger.
              </p>
            </div>

            <div className="bg-white border border-[#242724]/12 rounded-lg divide-y divide-[#242724]/10">
              {offer.providerQuotes.map((quote) => {
                const isSelected = quote.provider === selectedQuote.provider;
                return (
                  <div
                    key={quote.provider}
                    className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isSelected ? 'bg-[#DCE5DC]/25' : ''
                    }`}
                  >
                    <div className="space-y-1">
                      <p className="text-base font-semibold text-[#242724]">
                        {quote.provider}
                      </p>
                      <p className="text-xs text-[#242724]/70">
                        {quote.includedBag} · {quote.cancellationNote}
                      </p>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      <div className="sm:text-right">
                        <span className="block text-lg font-semibold text-[#242724] tabular-nums">
                          {formatSek(quote.pricePerPerson)}
                        </span>
                        <span className="text-[11px] text-[#242724]/60">
                          per person
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedQuote(quote)}
                        className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer min-h-[38px] ${
                          isSelected
                            ? 'bg-[#183D32] text-[#F8F7F3]'
                            : 'bg-[#F8F7F3] text-[#242724] border border-[#242724]/15 hover:border-[#183D32]'
                        }`}
                      >
                        {isSelected ? 'Vald' : 'Välj'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Sticky Booking Panel */}
        <div className="lg:col-span-5">
          <BookingPanel
            offer={offer}
            selectedQuote={selectedQuote}
            onSelectQuote={setSelectedQuote}
            initialAdults={initialAdults}
            initialChildren={initialChildren}
            isSaved={isSaved(offer.id)}
            onToggleSave={() => onToggleSave(offer.id)}
          />
        </div>
      </div>

      {/* Similar Offers */}
      <section className="pt-12 border-t border-[#242724]/12 space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#183D32]">
              Fler alternativ
            </p>
            <h2 className="font-editorial text-3xl font-semibold text-[#242724]">
              Liknande reseerbjudanden
            </h2>
          </div>
          <Link
            to={`/resor?destination=${offer.destinationSlug}`}
            className="text-sm font-semibold text-[#183D32] hover:underline whitespace-nowrap"
          >
            Alla resor till {offer.destinationName} →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {similarOffers.map((item) => (
            <TravelOfferCard
              key={item.id}
              offer={item}
              variant="grid"
              adults={initialAdults}
              childrenCount={initialChildren}
              isSaved={isSaved(item.id)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
