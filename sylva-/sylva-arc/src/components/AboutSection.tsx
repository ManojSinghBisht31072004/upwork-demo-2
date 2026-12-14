import { CLUB_CONFIG } from '@/config';
import { useLanguage } from '@/hooks/useLanguage';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { CelticDivider } from '@/components/CelticDivider';
import { ImageWithFallback } from '@/components/ImageWithFallback';

export function AboutSection() {
  const { language, t } = useLanguage();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      data-visible={isVisible}
      className="reveal-section bg-[#F1EBDD] py-20 text-[#172D23] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy Column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#526747] uppercase">
                {t.about.kicker}
              </p>
              <h2
                className="mt-3 font-serif font-semibold leading-[1.12] text-[#172D23]"
                style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
              >
                {t.about.headline}
              </h2>

              <CelticDivider tone="light" className="my-7 max-w-xs justify-start" />

              <div className="space-y-5 text-base leading-[1.75] text-[#493B2D]">
                {t.about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Three hairline-divided woodland principles */}
            <div className="mt-10 divide-y divide-[#493B2D]/15 border-t border-b border-[#493B2D]/15">
              {t.about.pillars.map((pillar) => (
                <div key={pillar.index} className="grid grid-cols-12 gap-4 py-4">
                  <div className="col-span-2 font-serif text-lg font-semibold text-[#B89A62] tabular-nums">
                    {pillar.index}.
                  </div>
                  <div className="col-span-10">
                    <h3 className="font-serif text-xl font-semibold text-[#172D23]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#493B2D]">
                      {pillar.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Woodland Photograph Column */}
          <div className="flex flex-col lg:col-span-6">
            <figure className="flex h-full flex-col">
              <div className="relative min-h-[380px] flex-1 overflow-hidden rounded-sm border border-[#493B2D]/15 bg-[#172D23]">
                <ImageWithFallback
                  src={CLUB_CONFIG.images.about}
                  alt={
                    language === 'uk'
                      ? 'Лісовий майданчик зі солом’яними мішенями під деревами'
                      : 'Woodland archery clearing with woven straw targets under oak canopy'
                  }
                  className="h-full w-full object-cover lg:absolute lg:inset-0"
                />
              </div>
              <figcaption className="mt-3 text-xs tracking-wide text-[#493B2D]/80">
                {t.about.imageCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
