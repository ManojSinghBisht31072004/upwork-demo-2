import { Link } from 'react-router-dom';
import { Building2, Home, KeyRound } from 'lucide-react';
import { PORTAL_LIST } from '@/config';
import type { PortalId } from '@/types/property';

interface WebsiteSwitcherProps {
  activePortal: PortalId;
  variant?: 'hero' | 'toolbar';
  className?: string;
}

const PORTAL_ICONS: Record<PortalId, typeof KeyRound> = {
  rentals: KeyRound,
  sale: Home,
  commercial: Building2,
};

export function WebsiteSwitcher({
  activePortal,
  variant = 'toolbar',
  className = '',
}: WebsiteSwitcherProps) {
  const isHero = variant === 'hero';

  return (
    <div
      role="navigation"
      aria-label="PropertyNorth website portals"
      className={`inline-flex flex-wrap items-center gap-1 rounded-lg p-1 ${
        isHero
          ? 'bg-white/12 backdrop-blur-md border border-white/20'
          : 'bg-slate-100 border border-slate-200/80'
      } ${className}`}
    >
      {PORTAL_LIST.map((portal) => {
        const Icon = PORTAL_ICONS[portal.id];
        const isActive = portal.id === activePortal;

        return (
          <Link
            key={portal.id}
            to={portal.route}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B5B84] ${
              isActive
                ? 'bg-white text-[#0F1F38] shadow-xs'
                : isHero
                  ? 'text-white/85 hover:bg-white/10 hover:text-white'
                  : 'text-slate-600 hover:text-[#0F1F38]'
            }`}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{portal.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
