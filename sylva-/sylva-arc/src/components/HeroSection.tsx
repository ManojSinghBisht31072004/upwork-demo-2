import { ArrowDownRight } from 'lucide-react';
import { CLUB_CONFIG } from '@/config';
import { useLanguage } from '@/hooks/useLanguage';
import { ImageWithFallback } from '@/components/ImageWithFallback';
import { OrganicEdge } from '@/components/CelticDivider';

interface HeroSectionProps {
  onDiscoverClub: () => void;
  onJoinTraining: () => void;
}

export function HeroSection({ onDiscoverClub, onJoinTraining }: HeroSectionProps) {
  const { language, t } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] flex-col justify-end overflow-hidden bg-[#0F1F18] pt-24 text-[#F1EBDD]"
    >
      {/* Background woodland photography */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={CLUB_CONFIG.images.hero}
          alt={
            language === 'uk'
              ? 'Традиційний лучник у лісі натягує дерев’яний лук серед ранкових сонячних променів'
              : 'Traditional archer drawing a wooden longbow in an ancient misty forest at dawn'
          }
          className="h-full w-full object-cover object-center"
        />
        {/* Measured contrast scrims for crisp readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1F18] via-[#172D23]/65 to-[#0F1F18]/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F1F18]/85 via-[#0F1F18]/45 to-transparent" />
      </div>

      {/* Editorial Hero Foreground */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-20 sm:px-8 sm:pb-24">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-medium tracking-[0.16em] text-[#D4BA86] uppercase sm:text-sm">
            {t.hero.kicker}
          </p>

          <h1
            className="font-serif font-semibold leading-[1.06] tracking-tight text-[#F1EBDD]"
            style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.75rem)' }}
          >
            {t.hero.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F1EBDD]/88 sm:text-lg">
            {t.hero.supporting}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onDiscoverClub}
              className="whitespace-nowrap shrink-0 rounded-sm bg-[#B89A62] px-6 py-3.5 text-sm font-semibold text-[#172D23] transition-colors duration-150 hover:bg-[#D4BA86] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1EBDD] cursor-pointer"
            >
              {t.hero.primaryCta}
            </button>

            <button
              type="button"
              onClick={onJoinTraining}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-sm border border-[#F1EBDD]/35 bg-[#172D23]/55 px-6 py-3.5 text-sm font-semibold text-[#F1EBDD] backdrop-blur-xs transition-colors duration-150 hover:border-[#B89A62] hover:bg-[#172D23]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89A62] cursor-pointer"
            >
              <span>{t.hero.secondaryCta}</span>
              <ArrowDownRight className="h-4 w-4 text-[#B89A62]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Organic woodland edge transition into warm parchment */}
      <div className="relative z-10">
        <OrganicEdge fillClassName="text-[#F1EBDD]" />
      </div>
    </section>
  );
}
