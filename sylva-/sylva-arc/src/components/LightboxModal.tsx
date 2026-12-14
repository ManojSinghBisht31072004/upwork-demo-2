import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '@/types/archery';
import { useLanguage } from '@/hooks/useLanguage';
import { ImageWithFallback } from '@/components/ImageWithFallback';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const { language, t } = useLanguage();

  const currentItem = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !currentItem) return null;

  const handlePrev = () => onChangeIndex((activeIndex - 1 + items.length) % items.length);
  const handleNext = () => onChangeIndex((activeIndex + 1) % items.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentItem.title[language]}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1F18]/94 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-[#B89A62]/30 bg-[#172D23] text-[#F1EBDD]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#F1EBDD]/15 px-5 py-3.5">
          <div>
            <p className="text-xs tracking-[0.12em] text-[#B89A62] uppercase">
              {t.gallery.filters[currentItem.category]} ·{' '}
              <span className="tabular-nums">
                {activeIndex + 1} / {items.length}
              </span>
            </p>
            <h3 className="font-serif text-xl font-semibold text-[#F1EBDD]">
              {currentItem.title[language]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.gallery.closeLightbox}
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#F1EBDD]/20 text-[#F1EBDD] transition-colors hover:border-[#B89A62] hover:text-[#B89A62] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative flex flex-1 items-center justify-center bg-[#0F1F18] p-3 sm:p-6">
          <ImageWithFallback
            src={currentItem.image}
            alt={currentItem.alt[language]}
            className="max-h-[65vh] w-auto max-w-full rounded-sm object-contain"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t.gallery.prevImage}
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-[#F1EBDD]/25 bg-[#172D23]/85 text-[#F1EBDD] transition-colors hover:border-[#B89A62] hover:text-[#B89A62] cursor-pointer sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t.gallery.nextImage}
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-[#F1EBDD]/25 bg-[#172D23]/85 text-[#F1EBDD] transition-colors hover:border-[#B89A62] hover:text-[#B89A62] cursor-pointer sm:right-5"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        <div className="border-t border-[#F1EBDD]/15 px-5 py-3.5 text-sm text-[#F1EBDD]/85">
          {currentItem.caption[language]}
        </div>
      </div>
    </div>
  );
}
