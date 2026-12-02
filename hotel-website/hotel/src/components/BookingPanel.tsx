import { useState } from 'react';
import {
  Check,
  ExternalLink,
  Heart,
  Info,
  Plane,
  ShieldCheck,
  X,
} from 'lucide-react';
import { TRAVELLER_OPTIONS } from '../config';
import { ProviderQuote, TravelOffer } from '../types/travel';
import {
  formatFlightDuration,
  formatSek,
  formatSwedishDate,
  formatTravellersLabel,
} from '../utils/formatters';

interface BookingPanelProps {
  offer: TravelOffer;
  selectedQuote: ProviderQuote;
  onSelectQuote: (quote: ProviderQuote) => void;
  initialAdults: number;
  initialChildren: number;
  isSaved: boolean;
  onToggleSave: () => void;
}

export function BookingPanel({
  offer,
  selectedQuote,
  onSelectQuote,
  initialAdults,
  initialChildren,
  isSaved,
  onToggleSave,
}: BookingPanelProps) {
  const [travellerKey, setTravellerKey] = useState(
    `${initialAdults}-${initialChildren}`,
  );
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const [adultsStr, childrenStr] = travellerKey.split('-');
  const adults = Number(adultsStr) || 2;
  const children = Number(childrenStr) || 0;
  const payingTravellers = adults + children * 0.7;
  const totalEstimatedPrice = Math.round(
    selectedQuote.pricePerPerson * payingTravellers,
  );

  return (
    <>
      <aside className="bg-white border border-[#242724]/12 rounded-lg p-6 space-y-6 lg:sticky lg:top-24">
        {/* Price Header */}
        <div className="space-y-1 pb-5 border-b border-[#242724]/10">
          <div className="flex items-center justify-between gap-2 text-xs text-[#242724]/65">
            <span>Researrangör: <strong className="text-[#242724]">{selectedQuote.provider}</strong></span>
            <span className="text-[#183D32] font-medium">{offer.availabilityLabel}</span>
          </div>
          <div className="flex items-baseline justify-between gap-3 pt-1">
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#242724]/55">
                Pris per person
              </span>
              <span className="text-3xl font-semibold text-[#242724] tabular-nums tracking-tight">
                {formatSek(selectedQuote.pricePerPerson)}
              </span>
            </div>
            <div className="text-right">
              <span className="block text-[11px] uppercase tracking-wider text-[#242724]/55">
                Uppskattat totalpris
              </span>
              <span className="text-lg font-semibold text-[#183D32] tabular-nums">
                {formatSek(totalEstimatedPrice)}
              </span>
            </div>
          </div>
        </div>

        {/* Provider Switcher if multiple quotes */}
        {offer.providerQuotes.length > 1 ? (
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#242724]/65">
              Välj researrangör att boka hos
            </p>
            <div className="space-y-1.5">
              {offer.providerQuotes.map((quote) => {
                const active = quote.provider === selectedQuote.provider;
                return (
                  <button
                    key={quote.provider}
                    type="button"
                    onClick={() => onSelectQuote(quote)}
                    className={`w-full px-3.5 py-2.5 rounded-md border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      active
                        ? 'border-[#183D32] bg-[#DCE5DC]/35 text-[#242724]'
                        : 'border-[#242724]/12 bg-[#F8F7F3]/60 text-[#242724]/80 hover:border-[#183D32]/50'
                    }`}
                  >
                    <span className="text-sm font-medium">{quote.provider}</span>
                    <span className="text-sm font-semibold tabular-nums">
                      {formatSek(quote.pricePerPerson)} / pers
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* Trip Summary Details */}
        <div className="space-y-3 text-sm text-[#242724]/85">
          <div className="flex items-start justify-between gap-4">
            <span className="text-[#242724]/60">Avreseflygplats</span>
            <span className="font-medium text-right">
              {offer.departureAirport} ({offer.airportCode})
            </span>
          </div>
          <div className="flex items-start justify-between gap-4">
            <span className="text-[#242724]/60">Resedatum</span>
            <span className="font-medium text-right tabular-nums">
              {formatSwedishDate(offer.departureDate)} – {formatSwedishDate(offer.returnDate)} ({offer.durationNights} nätter)
            </span>
          </div>
          <div className="flex items-start justify-between gap-4">
            <span className="text-[#242724]/60">Måltider</span>
            <span className="font-medium text-right">{offer.mealPlan}</span>
          </div>

          <div className="pt-1">
            <label
              htmlFor="booking-travellers"
              className="block text-xs text-[#242724]/60 mb-1"
            >
              Resenärer
            </label>
            <select
              id="booking-travellers"
              value={travellerKey}
              onChange={(e) => setTravellerKey(e.target.value)}
              className="w-full bg-[#F8F7F3] border border-[#242724]/15 rounded-md px-3 py-2.5 text-sm font-medium text-[#242724] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183D32]"
            >
              {TRAVELLER_OPTIONS.map((opt) => (
                <option key={opt.label} value={`${opt.adults}-${opt.children}`}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Flight Schedule */}
        <div className="bg-[#F8F7F3] rounded-md p-4 space-y-2 text-xs text-[#242724]/80">
          <div className="flex items-center gap-2 font-semibold text-[#242724]">
            <Plane className="w-3.5 h-3.5 text-[#183D32]" strokeWidth={1.75} />
            <span>Flygtider ({offer.airline})</span>
          </div>
          <div className="flex justify-between tabular-nums">
            <span>Utresa ({offer.airportCode} → {offer.destinationAirportCode})</span>
            <span className="font-medium">{offer.flightTimeOut}</span>
          </div>
          <div className="flex justify-between tabular-nums">
            <span>Hemresa ({offer.destinationAirportCode} → {offer.airportCode})</span>
            <span className="font-medium">{offer.flightTimeHome}</span>
          </div>
          <p className="text-[#242724]/60 pt-0.5">
            Direktflyg · Restid ca {formatFlightDuration(offer.flightDurationMinutes)}
          </p>
        </div>

        {/* Included & Terms */}
        <ul className="space-y-2 text-xs text-[#242724]/75">
          <li className="flex items-start gap-2">
            <Check className="w-4 h-4 text-[#183D32] shrink-0 mt-0.5" strokeWidth={2} />
            <span>{selectedQuote.includedBag}</span>
          </li>
          <li className="flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#183D32] shrink-0 mt-0.5" strokeWidth={1.75} />
            <span>{selectedQuote.cancellationNote}</span>
          </li>
        </ul>

        {/* Actions */}
        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={() => setDemoModalOpen(true)}
            className="w-full min-h-[48px] px-5 py-3 bg-[#183D32] hover:bg-[#122E25] text-[#F8F7F3] text-sm font-semibold rounded-md transition-colors duration-150 inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Se pris och boka</span>
            <ExternalLink className="w-4 h-4" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={onToggleSave}
            className="w-full min-h-[44px] px-4 py-2.5 bg-white hover:bg-[#F8F7F3] text-[#242724] border border-[#242724]/18 text-xs font-semibold rounded-md transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 ${isSaved ? 'fill-[#183D32] text-[#183D32]' : 'text-[#242724]'}`}
              strokeWidth={1.75}
            />
            <span>{isSaved ? 'Sparad i favoriter' : 'Spara i favoriter'}</span>
          </button>
        </div>

        <p className="text-[11px] text-[#242724]/55 leading-relaxed">
          Slutför bokning hos {selectedQuote.provider}. ResaNord jämför priser och tar aldrig ut någon bokningsavgift.
        </p>
      </aside>

      {/* Affiliate Demo Confirmation Modal */}
      {demoModalOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-redirect-title"
          className="fixed inset-0 z-50 bg-[#242724]/60 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="bg-white border border-[#242724]/15 rounded-lg max-w-lg w-full p-6 sm:p-7 space-y-5 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#183D32] mb-1">
                  Demonstrationsvy · Partnervidarebefordran
                </p>
                <h3
                  id="demo-redirect-title"
                  className="font-editorial text-2xl font-semibold text-[#242724]"
                >
                  Vidare till {selectedQuote.provider}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDemoModalOpen(false)}
                aria-label="Stäng"
                className="w-9 h-9 rounded-md hover:bg-[#F8F7F3] flex items-center justify-center text-[#242724]/70 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#F8F7F3] border border-[#242724]/10 rounded-md p-4 space-y-2 text-sm">
              <p className="font-semibold text-[#242724]">{offer.hotelName}</p>
              <p className="text-xs text-[#242724]/75">
                {offer.destinationName} · {offer.durationNights} nätter · {formatTravellersLabel(adults, children)} · {offer.mealPlan}
              </p>
              <p className="text-sm font-semibold text-[#183D32] tabular-nums pt-1">
                Uppskattat pris: {formatSek(totalEstimatedPrice)} ({formatSek(selectedQuote.pricePerPerson)} / person)
              </p>
            </div>

            <div className="flex items-start gap-3 text-xs text-[#242724]/80 leading-relaxed bg-[#DCE5DC]/40 rounded-md p-3.5">
              <Info className="w-4 h-4 text-[#183D32] shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <p>
                  Detta är en prototyp av ResaNord. I den färdiga tjänsten skickas du vidare till researrangörens bokningssida via en spårbar partnerlänk. <strong>Ingen verklig bokning eller betalning har gjorts.</strong>
                </p>
                <p className="text-[11px] text-[#242724]/60 break-all">
                  Simulerad partneradress: {selectedQuote.partnerUrl}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 justify-end pt-1">
              <button
                type="button"
                onClick={() => setDemoModalOpen(false)}
                className="px-4 py-2.5 border border-[#242724]/18 rounded-md text-xs font-semibold text-[#242724] hover:bg-[#F8F7F3] transition-colors cursor-pointer"
              >
                Stäng fönster
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
