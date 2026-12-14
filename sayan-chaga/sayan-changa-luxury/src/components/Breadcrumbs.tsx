import React from 'react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export const Breadcrumbs: React.FC<{
  items: BreadcrumbItem[];
  tone?: 'dark' | 'light';
}> = ({ items, tone = 'dark' }) => {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-2 text-xs tracking-[0.1em] uppercase ${
          tone === 'dark' ? 'text-[#D8CBB6]/70' : 'text-[#292722]/65'
        }`}
      >
        {items.map((item, idx) => (
          <React.Fragment key={item.label}>
            {idx > 0 && <span aria-hidden="true">/</span>}
            {item.to ? (
              <Link
                to={item.to}
                className={`transition-colors ${
                  tone === 'dark' ? 'hover:text-[#A58B5E]' : 'hover:text-[#172820]'
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span className={tone === 'dark' ? 'text-[#F3EFE5]' : 'text-[#172820]'}>
                {item.label}
              </span>
            )}
          </React.Fragment>
        ))}
      </ol>
    </nav>
  );
};
