import { useLanguage } from '@/hooks/useLanguage';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { CelticDivider, OrganicEdge } from '@/components/CelticDivider';

export function WhyJoinSection() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      data-visible={isVisible}
      className="reveal-section relative bg-[#172D23] text-[#F1EBDD]"
    >
      <div className="bg-[#F1EBDD]">
        <OrganicEdge fillClassName="text-[#172D23]" />
      </div>
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#B89A62] uppercase">
            {t.whyJoin.kicker}
          </p>
          <h2
            className="mt-3 font-serif font-semibold leading-[1.12] text-[#F1EBDD]"
            style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)' }}
          >
            {t.whyJoin.headline}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#F1EBDD]/80">
            {t.whyJoin.lead}
          </p>
          <CelticDivider tone="dark" className="mt-7" />
        </div>

        {/* Editorial 5-pillar grid with clean asymmetric balance */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {t.whyJoin.items.map((item, idx) => {
            const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            return (
              <article
                key={item.index}
                className={`${spanClass} flex flex-col justify-between rounded-sm border border-[#F1EBDD]/15 bg-[#0F1F18]/55 p-7 transition-colors duration-200 hover:border-[#B89A62]/45`}
              >
                <div>
                  <span className="font-serif text-2xl font-semibold text-[#B89A62] tabular-nums">
                    {item.index}.
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-[#F1EBDD]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F1EBDD]/82 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <OrganicEdge fillClassName="text-[#F1EBDD]" />
    </section>
  );
}
