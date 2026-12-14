import { X } from 'lucide-react';

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
}

const SIZE_ROWS = [
  { size: 'XS', chest: '40.5"', length: '26.5"', shoulder: '20.0"' },
  { size: 'S', chest: '42.5"', length: '27.5"', shoulder: '21.0"' },
  { size: 'M', chest: '44.5"', length: '28.5"', shoulder: '22.0"' },
  { size: 'L', chest: '46.5"', length: '29.5"', shoulder: '23.0"' },
  { size: 'XL', chest: '49.0"', length: '30.5"', shoulder: '24.0"' },
  { size: 'XXL', chest: '51.5"', length: '31.5"', shoulder: '25.0"' },
];

export function SizeGuideModal({ open, onClose }: SizeGuideModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="size-guide-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-[#F7F5F0] text-[#1C1B19] max-w-xl w-full p-6 sm:p-8 shadow-2xl relative space-y-5"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close size guide"
          className="absolute top-4 right-4 p-2 text-[#8C8275] hover:text-[#1C1B19] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1.5">
          <p className="text-xs tracking-[0.16em] uppercase text-[#8C8275]">
            Garment Measurements
          </p>
          <h3 id="size-guide-title" className="font-editorial text-2xl">
            Unisex Architectural Fit Guide
          </h3>
          <p className="text-sm text-[#575148]">
            SOLEN silhouettes feature an intentional drop-shoulder relaxed drape.
            Measurements reflect garment flat specs in inches.
          </p>
        </div>

        <div className="overflow-x-auto border border-[#1C1B19]/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#EDE8DF] text-xs uppercase tracking-[0.12em] text-[#575148]">
              <tr>
                <th className="py-3 px-4 font-semibold">Size</th>
                <th className="py-3 px-4 font-semibold">Chest (Circumference)</th>
                <th className="py-3 px-4 font-semibold">Body Length</th>
                <th className="py-3 px-4 font-semibold">Shoulder</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1C1B19]/10 tabular-nums font-mono text-xs sm:text-sm">
              {SIZE_ROWS.map((row) => (
                <tr key={row.size} className="hover:bg-[#EDE8DF]/50">
                  <td className="py-3 px-4 font-semibold font-sans">{row.size}</td>
                  <td className="py-3 px-4">{row.chest}</td>
                  <td className="py-3 px-4">{row.length}</td>
                  <td className="py-3 px-4">{row.shoulder}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-[#6B645B]">
          Between sizes? Take your true size for the intended relaxed Southern California
          silhouette, or size down one step for a closer shoulder line.
        </p>
      </div>
    </div>
  );
}
