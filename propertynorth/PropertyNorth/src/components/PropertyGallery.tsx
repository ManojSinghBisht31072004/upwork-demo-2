import { useState } from 'react';
import { Building2, ChevronLeft, ChevronRight } from 'lucide-react';
import type { PropertyImage } from '@/types/property';

interface PropertyGalleryProps {
  images: PropertyImage[];
  address: string;
}

export function PropertyGallery({ images, address }: PropertyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedIndices, setFailedIndices] = useState<Record<number, boolean>>({});

  const safeIndex = activeIndex < images.length ? activeIndex : 0;
  const current = images[safeIndex];

  function handlePrev() {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }

  function handleNext() {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 aspect-16/10">
        {current && !failedIndices[safeIndex] ? (
          <img
            src={current.url}
            alt={current.alt}
            referrerPolicy="no-referrer"
            onError={() => setFailedIndices((prev) => ({ ...prev, [safeIndex]: true }))}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-500">
            <Building2 className="h-10 w-10 text-slate-400" aria-hidden="true" />
            <p className="mt-2 text-sm font-medium">{address}</p>
          </div>
        )}

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photo"
              className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0F1F38] shadow-sm hover:bg-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photo"
              className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0F1F38] shadow-sm hover:bg-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        <div className="absolute right-3 bottom-3 rounded-md bg-[#0F1F38]/80 px-2.5 py-1 text-xs font-medium text-white tabular-nums backdrop-blur-xs">
          {safeIndex + 1} / {Math.max(images.length, 1)}
        </div>
      </div>

      {current?.caption && (
        <p className="text-xs text-slate-500">{current.caption}</p>
      )}

      {images.length > 1 && (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {images.map((img, idx) => (
            <button
              key={`${img.url}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View photo ${idx + 1} of ${images.length}`}
              className={`relative overflow-hidden rounded-lg border aspect-4/3 transition-all ${
                idx === safeIndex
                  ? 'border-[#2B5B84] ring-2 ring-[#2B5B84]/25'
                  : 'border-slate-200 opacity-75 hover:opacity-100'
              }`}
            >
              <img
                src={img.url}
                alt={img.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
