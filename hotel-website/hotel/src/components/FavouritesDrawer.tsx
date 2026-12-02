import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Trash2, X } from 'lucide-react';
import { TRAVEL_OFFERS } from '../data/offers';
import { formatSek } from '../utils/formatters';
import { ResilientImage } from './ResilientImage';

interface FavouritesDrawerProps {
  open: boolean;
  onClose: () => void;
  savedIds: string[];
  onToggleSave: (offerId: string) => void;
  onClearAll: () => void;
}

export function FavouritesDrawer({
  open,
  onClose,
  savedIds,
  onToggleSave,
  onClearAll,
}: FavouritesDrawerProps) {
  if (!open) return null;

  const savedOffers = TRAVEL_OFFERS.filter((offer) =>
    savedIds.includes(offer.id),
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sparade reseerbjudanden"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#242724]/45 transition-opacity"
      />
      <div className="relative z-10 w-full max-w-md bg-[#F8F7F3] h-full shadow-2xl flex flex-col border-l border-[#242724]/10">
        <div className="p-5 sm:p-6 bg-white border-b border-[#242724]/10 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#242724]">
              Sparade resor
            </h2>
            <p className="text-xs text-[#242724]/65 tabular-nums">
              {savedOffers.length} {savedOffers.length === 1 ? 'sparat erbjudande' : 'sparade erbjudanden'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Stäng sparade resor"
            className="w-10 h-10 rounded-md hover:bg-[#F8F7F3] flex items-center justify-center text-[#242724] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          {savedOffers.length === 0 ? (
            <div className="bg-white border border-[#242724]/10 rounded-lg p-8 text-center space-y-3">
              <Heart className="w-7 h-7 text-[#183D32]/50 mx-auto" strokeWidth={1.5} />
              <p className="font-editorial text-xl text-[#242724]">
                Inga sparade resor ännu
              </p>
              <p className="text-xs text-[#242724]/70 leading-relaxed">
                Klicka på hjärtat på valfritt reseerbjudande för att spara och jämföra dina favoriter här.
              </p>
              <Link
                to="/resor?destination=kreta"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#183D32] text-[#F8F7F3] text-xs font-semibold rounded-md mt-2"
              >
                Utforska resor
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            savedOffers.map((offer) => (
              <div
                key={offer.id}
                className="bg-white border border-[#242724]/10 rounded-lg overflow-hidden flex gap-3.5 p-3"
              >
                <Link
                  to={`/erbjudande/${offer.id}`}
                  onClick={onClose}
                  className="w-24 h-24 rounded-md overflow-hidden shrink-0 bg-[#E9E1D5]"
                >
                  <ResilientImage
                    src={offer.images[0]}
                    alt={offer.hotelName}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/erbjudande/${offer.id}`}
                        onClick={onClose}
                        className="font-editorial text-lg font-semibold text-[#242724] hover:text-[#183D32] truncate"
                      >
                        {offer.hotelName}
                      </Link>
                      <button
                        type="button"
                        onClick={() => onToggleSave(offer.id)}
                        aria-label={`Ta bort ${offer.hotelName}`}
                        className="text-[#242724]/45 hover:text-[#242724] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#242724]/65">
                      {offer.destinationName} · {offer.durationNights} nätter · {offer.mealPlan}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm font-semibold text-[#242724] tabular-nums">
                      {formatSek(offer.pricePerPerson)} / pers
                    </span>
                    <Link
                      to={`/erbjudande/${offer.id}`}
                      onClick={onClose}
                      className="text-xs font-semibold text-[#183D32] hover:underline"
                    >
                      Se erbjudande →
                    </Link>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {savedOffers.length > 0 ? (
          <div className="p-5 bg-white border-t border-[#242724]/10 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClearAll}
              className="text-xs font-medium text-[#242724]/70 hover:text-[#242724] cursor-pointer"
            >
              Rensa alla
            </button>
            <Link
              to="/resor"
              onClick={onClose}
              className="px-4 py-2.5 bg-[#183D32] text-[#F8F7F3] text-xs font-semibold rounded-md"
            >
              Fortsätt jämföra
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}
