import { ArrowRight } from 'lucide-react';
import { TRAINING_PROGRAMS } from '@/data/trainings';
import { useLanguage } from '@/hooks/useLanguage';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { CelticDivider } from '@/components/CelticDivider';

interface TrainingSectionProps {
  onSelectProgram: (programId: string) => void;
}

export function TrainingSection({ onSelectProgram }: TrainingSectionProps) {
  const { language, t } = useLanguage();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="training"
      ref={ref}
      data-visible={isVisible}
      className="reveal-section bg-[#F1EBDD] py-20 text-[#172D23] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#526747] uppercase">
            {t.training.kicker}
          </p>
          <h2
            className="mt-3 font-serif font-semibold leading-[1.12] text-[#172D23]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
          >
            {t.training.headline}
          </h2>
          <CelticDivider tone="light" className="my-6 max-w-xs justify-start" />
          <p className="border border-[#493B2D]/15 bg-[#E6DEC9]/65 px-4 py-3 text-sm leading-relaxed text-[#493B2D]">
            {t.training.notice}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {TRAINING_PROGRAMS.map((program) => (
            <article
              key={program.id}
              className={`flex flex-col justify-between rounded-sm border p-7 transition-colors duration-200 sm:p-8 ${
                program.featured
                  ? 'border-[#172D23]/30 bg-[#E6DEC9]/80'
                  : 'border-[#493B2D]/15 bg-[#EAE2D0]/55 hover:border-[#493B2D]/30'
              }`}
            >
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] text-[#526747] uppercase">
                  {program.subtitle[language]}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#172D23] sm:text-3xl">
                  {program.title[language]}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#493B2D] sm:text-base">
                  {program.description[language]}
                </p>

                <dl className="mt-6 divide-y divide-[#493B2D]/15 border-t border-b border-[#493B2D]/15 text-sm">
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="font-medium text-[#493B2D]/80">{t.training.scheduleLabel}</dt>
                    <dd className="text-right font-medium text-[#172D23] tabular-nums">
                      {program.schedule[language]}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="font-medium text-[#493B2D]/80">{t.training.durationLabel}</dt>
                    <dd className="text-right font-medium text-[#172D23] tabular-nums">
                      {program.duration[language]}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="font-medium text-[#493B2D]/80">{t.training.priceLabel}</dt>
                    <dd className="text-right font-semibold text-[#172D23] tabular-nums">
                      {program.price[language]}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="font-medium text-[#493B2D]/80">{t.training.gearLabel}</dt>
                    <dd className="text-right text-[#493B2D]">
                      {program.equipmentIncluded[language]}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onSelectProgram(program.id)}
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#172D23] px-5 py-3 text-sm font-semibold text-[#F1EBDD] transition-colors duration-150 hover:bg-[#526747] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172D23] cursor-pointer"
                >
                  <span>{t.training.bookButton}</span>
                  <ArrowRight className="h-4 w-4 text-[#B89A62]" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
