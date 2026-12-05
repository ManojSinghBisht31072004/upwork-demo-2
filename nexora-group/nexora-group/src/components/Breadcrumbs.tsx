import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: 'light' | 'dark';
}

export function Breadcrumbs({ items, variant = 'dark' }: BreadcrumbsProps) {
  const isLight = variant === 'light';

  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-2 text-xs font-medium">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className={isLight ? 'text-slate-400' : 'text-slate-400'}>
                  /
                </span>
              )}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={
                    isLight
                      ? 'text-slate-300 hover:text-white transition-colors'
                      : 'text-slate-500 hover:text-navy-900 transition-colors'
                  }
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current="page"
                  className={isLight ? 'text-white' : 'text-navy-900'}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
