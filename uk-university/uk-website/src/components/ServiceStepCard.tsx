import type { AdvisoryService } from '@/types';

interface ServiceStepCardProps {
  service: AdvisoryService;
  compact?: boolean;
}

export function ServiceStepCard({ service, compact = false }: ServiceStepCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex items-baseline gap-3">
        <span className="font-display text-sm font-semibold tabular-nums text-teal-700">
          {service.number}.
        </span>
        <h3 className="font-display text-lg font-bold text-navy-900">
          {service.title}
        </h3>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        {compact ? service.shortDescription : service.fullDescription}
      </p>

      {!compact && (
        <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
          {service.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
