import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface HotelGalleryProps {
  hotelName: string;
  images: string[];
}

export function HotelGallery({ hotelName, images }: HotelGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safeImages = images.length > 0 ? images : ['/images/hero-mediterranean-terrace.jpg'];
  const currentSrc = safeImages[activeIndex] ?? safeImages[0];

  useEffect(() => {
    setActiveIndex(0);
  }, [hotelName]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % safeImages.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + safeImages.length) % safeImages.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen, safeImages.length]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + safeImages.length) % safeImages.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % safeImages.length);
  };

  return (
    <div className="space-y-3">
      {/* Main Hero Frame */}
      <div className="relative aspect-[16/9] sm:aspect-[16/10] overflow-hidden rounded-lg bg-[#E9E1D5] group">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Öppna bildgalleri för ${hotelName}`}
          className="block w-full h-full text-left cursor-pointer"
        >
          <ResilientImage
            src={currentSrc}
            alt={`${hotelName} — bild ${activeIndex + 1} av ${safeImages.length}`}
            fallbackTitle={hotelName}
            loading="eager"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
          />
        </button>

        {safeImages.length > 1 ? (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Föregående bild"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#242724] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Nästa bild"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#242724] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
            </button>
          </>
        ) : null}

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="absolute bottom-3 right-3 px-3.5 py-2 rounded-md bg-white/95 hover:bg-white text-xs font-medium text-[#242724] inline-flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer tabular-nums"
        >
          <Expand className="w-3.5 h-3.5 text-[#183D32]" strokeWidth={1.75} />
          Bild {activeIndex + 1} / {safeImages.length}
        </button>
      </div>

      {/* Thumbnails */}
      {safeImages.length > 1 ? (
        <div className="grid grid-cols-4 gap-3">
          {safeImages.map((imgSrc, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`${imgSrc}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Visa bild ${idx + 1}`}
                className={`relative aspect-[4/3] overflow-hidden rounded-md bg-[#E9E1D5] cursor-pointer transition-all ${
                  isActive
                    ? 'ring-2 ring-[#183D32] ring-offset-2 ring-offset-[#F8F7F3]'
                    : 'opacity-75 hover:opacity-100'
                }`}
              >
                <ResilientImage
                  src={imgSrc}
                  alt={`${hotelName} miniatyr ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Lightbox Modal */}
      {lightboxOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Bildgalleri för ${hotelName}`}
          className="fixed inset-0 z-50 bg-[#242724]/95 flex flex-col items-center justify-center p-4 sm:p-8"
        >
          <div className="w-full max-w-5xl flex items-center justify-between text-[#F8F7F3] mb-4">
            <span className="font-editorial text-xl sm:text-2xl">{hotelName}</span>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Stäng bildgalleri"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative w-full max-w-5xl aspect-[16/10] bg-black/30 rounded-lg overflow-hidden">
            <ResilientImage
              src={currentSrc}
              alt={`${hotelName} — bild ${activeIndex + 1}`}
              className="w-full h-full object-contain"
            />
            {safeImages.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Föregående bild"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#242724] flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Nästa bild"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#242724] flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            ) : null}
          </div>

          <p className="text-xs text-[#DCE5DC] mt-3 tabular-nums">
            Bild {activeIndex + 1} av {safeImages.length}
          </p>
        </div>
      ) : null}
    </div>
  );
}
