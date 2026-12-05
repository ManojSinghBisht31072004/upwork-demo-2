import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({
  items,
  light = false,
}: {
  items: BreadcrumbItem[];
  light?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-2 text-xs tracking-wide ${
          light ? 'text-[#F6F4EF]/75' : 'text-[#242421]/65'
        }`}
      >
        <li>
          <Link
            to="/"
            className={`hover:underline underline-offset-4 ${
              light ? 'hover:text-white' : 'hover:text-[#242421]'
            }`}
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center gap-2">
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            {item.to ? (
              <Link
                to={item.to}
                className={`hover:underline underline-offset-4 ${
                  light ? 'hover:text-white' : 'hover:text-[#242421]'
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span className={light ? 'text-[#F6F4EF]' : 'text-[#242421] font-medium'}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
