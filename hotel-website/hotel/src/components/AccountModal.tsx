import { useState } from 'react';
import { Check, User, X } from 'lucide-react';
import { DEPARTURE_AIRPORTS } from '../config';

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
  preferredAirport: string;
  onSaveAirport: (airport: string) => void;
}

export function AccountModal({
  open,
  onClose,
  preferredAirport,
  onSaveAirport,
}: AccountModalProps) {
  const [selectedAirport, setSelectedAirport] = useState(preferredAirport);
  const [savedNotice, setSavedNotice] = useState(false);

  if (!open) return null;

  const handleSave = () => {
    onSaveAirport(selectedAirport);
    setSavedNotice(true);
    window.setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 650);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      className="fixed inset-0 z-50 bg-[#242724]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
    >
      <div className="bg-white border border-[#242724]/12 rounded-lg max-w-md w-full p-6 space-y-5 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#DCE5DC]/60 text-[#183D32] flex items-center justify-center">
              <User className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <div>
              <h2
                id="account-modal-title"
                className="font-editorial text-2xl font-semibold text-[#242724]"
              >
                Mitt ResaNord
              </h2>
              <p className="text-xs text-[#242724]/65">
                Reseinställningar (prototyp)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Stäng"
            className="w-9 h-9 rounded-md hover:bg-[#F8F7F3] flex items-center justify-center text-[#242724]/70 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          <label
            htmlFor="preferred-airport"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242724]/70"
          >
            Föredragen avreseflygplats
          </label>
          <select
            id="preferred-airport"
            value={selectedAirport}
            onChange={(e) => setSelectedAirport(e.target.value)}
            className="w-full bg-[#F8F7F3] border border-[#242724]/15 rounded-md px-3 py-2.5 text-sm text-[#242724] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183D32]"
          >
            {DEPARTURE_AIRPORTS.map((airport) => (
              <option key={airport} value={airport}>
                {airport}
              </option>
            ))}
          </select>
          <p className="text-xs text-[#242724]/65 leading-relaxed">
            Används som förval när du söker resor från startsidan. Dina sparade favoriter lagras lokalt i webbläsaren.
          </p>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-[#242724]/75 hover:text-[#242724] cursor-pointer"
          >
            Avbryt
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2.5 bg-[#183D32] hover:bg-[#122E25] text-[#F8F7F3] text-xs font-semibold rounded-md inline-flex items-center gap-1.5 cursor-pointer"
          >
            {savedNotice ? (
              <>
                <Check className="w-4 h-4" />
                Sparat
              </>
            ) : (
              'Spara inställning'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
