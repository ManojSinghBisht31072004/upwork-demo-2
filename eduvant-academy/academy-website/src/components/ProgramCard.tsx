import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Program } from '@/src/types';
import { ProgramPlate } from './EditorialPlate';

interface ProgramCardProps {
  program: Program;
}

export function ProgramCard({ program }: ProgramCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-lg border border-[#E4E0D8] bg-white transition-all duration-200 hover:border-[#B68D40]">
      <div>
        <ProgramPlate
          category={program.category}
          plateCode={program.plateCode}
          shortTitle={program.shortTitle}
        />
        <div className="p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-medium text-[#9A742B]">{program.subCategory}</span>
            <span aria-hidden="true">·</span>
            <span>{program.durationSample}</span>
          </div>

          <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-[#0F2342]">
            {program.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            {program.shortDescription}
          </p>

          <div className="mt-4 border-t border-[#F0EDE6] pt-4">
            <p className="text-xs font-medium text-slate-500">
              Format: <span className="text-slate-800">{program.prepFormat}</span>
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
              {program.keyBenefits.slice(0, 3).map((benefit) => (
                <li key={benefit} className="flex items-start gap-2">
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#B68D40]"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-[#F0EDE6] px-6 py-4">
        <Link
          to={`/programs/${program.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2342] transition-colors group-hover:text-[#9A742B] whitespace-nowrap"
        >
          <span>Explore Program</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
