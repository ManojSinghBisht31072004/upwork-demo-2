import { useMemo, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS } from '@/data/gallery';
import { GalleryCategory } from '@/types/archery';
import { useLanguage } from '@/hooks/useLanguage';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { CelticDivider, OrganicEdge } from '@/components/CelticDivider';
import { ImageWithFallback } from '@/components/ImageWithFallback';
import { LightboxModal } from '@/components/LightboxModal';

export function GallerySection() {
  const { language, t } = useLanguage();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const filterKeys: GalleryCategory[] = ['all', 'archery', 'craft', 'community'];

  return (
    <section
      id="gallery"
      ref={ref}
      data-visible={isVisible}
      className="reveal-section relative bg-[#0F1F18] text-[#F1EBDD]"
    >
      <div className="bg-[#F1EBDD]">
        <OrganicEdge fillClassName="text-[#0F1F18]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#B89A62] uppercase">
              {t.gallery.kicker}
            </p>
            <h2
              className="mt-3 font-serif font-semibold leading-[1.12] text-[#F1EBDD]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
            >
              {t.gallery.headline}
            </h2>
            <p className="mt-3 text-base text-[#F1EBDD]/78">{t.gallery.lead}</p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label={t.gallery.headline}
            className="flex flex-wrap items-center gap-1.5 border border-[#F1EBDD]/15 bg-[#172D23] p-1 rounded-sm self-start lg:self-auto"
          >
            {filterKeys.map((key) => {
              const isActive = activeFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(key);
                    setLightboxIndex(null);
                  }}
                  className={`whitespace-nowrap shrink-0 rounded-sm px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#B89A62] text-[#172D23]'
                      : 'text-[#F1EBDD]/80 hover:text-[#F1EBDD]'
                  }`}
                >
                  {t.gallery.filters[key]}
                </button>
              );
            })}
          </div>
        </div>

        <CelticDivider tone="dark" className="my-10 justify-start max-w-xs" />

        {/* Masonry-style editorial gallery */}
        <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-sm border border-[#F1EBDD]/15 bg-[#172D23] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A62] cursor-pointer"
            >
              <div
                className={
                  item.aspect === 'portrait' ? 'aspect-[3/4] w-full' : 'aspect-[4/3] w-full'
                }
              >
                <ImageWithFallback
                  src={item.image}
                  alt={item.alt[language]}
                  fallbackTitle={item.title[language]}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>

              {/* Scrim & editorial caption overlay */}
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#0F1F18]/90 via-[#0F1F18]/25 to-transparent p-5 opacity-95 transition-opacity duration-200 sm:opacity-85 sm:group-hover:opacity-100">
                <div className="flex justify-end">
                  <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#F1EBDD]/25 bg-[#0F1F18]/70 text-[#F1EBDD] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-[0.12em] text-[#D4BA86] uppercase">
                    {t.gallery.filters[item.category]}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#F1EBDD]">
                    {item.title[language]}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#F1EBDD]/82">
                    {item.caption[language]}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <OrganicEdge fillClassName="text-[#F1EBDD]" />

      <LightboxModal
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
