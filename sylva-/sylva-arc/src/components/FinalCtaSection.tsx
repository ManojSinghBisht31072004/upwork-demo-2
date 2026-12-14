import { useLanguage } from '@/hooks/useLanguage';
import { CelticDivider, OrganicEdge } from '@/components/CelticDivider';

interface FinalCtaSectionProps {
  onJoinCommunity: () => void;
}

export function FinalCtaSection({ onJoinCommunity }: FinalCtaSectionProps) {
  const { t } = useLanguage();

  return (
    <section className="relative bg-[#172D23] text-[#F1EBDD]">
      <div className="bg-[#F1EBDD]">
        <OrganicEdge fillClassName="text-[#172D23]" />
      </div>

      <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 sm:py-28">
        <CelticDivider tone="dark" className="mb-8" />
        <h2
          className="font-serif font-semibold leading-[1.1] text-[#F1EBDD]"
          style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)' }}
        >
          {t.finalCta.headline}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#F1EBDD]/82 sm:text-lg">
          {t.finalCta.supporting}
        </p>
        <div className="mt-9">
          <button
            type="button"
            onClick={onJoinCommunity}
            className="whitespace-nowrap rounded-sm bg-[#B89A62] px-7 py-3.5 text-sm font-semibold text-[#172D23] transition-colors duration-150 hover:bg-[#D4BA86] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1EBDD] cursor-pointer"
          >
            {t.finalCta.button}
          </button>
        </div>
      </div>
    </section>
  );
}
