import { Phone, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CLUB_CONFIG } from '@/config';
import { useLanguage } from '@/hooks/useLanguage';

interface FooterProps {
  onNavigateSection: (sectionId: string, routePath: string) => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();

  const links = [
    { id: 'home', path: '/', label: t.nav.home },
    { id: 'about', path: '/about', label: t.nav.about },
    { id: 'training', path: '/training', label: t.nav.training },
    { id: 'gallery', path: '/gallery', label: t.nav.gallery },
    { id: 'contact', path: '/contact', label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-[#B89A62]/20 bg-[#0F1F18] text-[#F1EBDD]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 font-serif text-2xl font-semibold tracking-wide text-[#F1EBDD]">
              <svg
                width="24"
                height="24"
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
                className="text-[#B89A62]"
              >
                <path d="M20 46C28 36 28 28 20 18" stroke="#F1EBDD" strokeWidth="3" strokeLinecap="round" />
                <line x1="20" y1="18" x2="20" y2="46" stroke="currentColor" strokeWidth="1.8" />
                <line x1="14" y1="32" x2="50" y2="32" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M44 26.5L51 32L44 37.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{CLUB_CONFIG.clubName[language]}</span>
            </div>
            <p className="mt-1 text-xs text-[#D4BA86]">
              {CLUB_CONFIG.clubSubtitle[language]}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F1EBDD]/75">
              {t.footer.tagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#B89A62] uppercase">
              {t.footer.navTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {links.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                      onNavigateSection(item.id, item.path);
                    }}
                    className="text-[#F1EBDD]/82 transition-colors hover:text-[#B89A62]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Language Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#B89A62] uppercase">
              {t.footer.contactTitle}
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={CLUB_CONFIG.phoneHref}
                className="flex items-center gap-2.5 text-[#F1EBDD]/85 transition-colors hover:text-[#B89A62]"
              >
                <Phone className="h-4 w-4 text-[#B89A62]" aria-hidden="true" />
                <span className="tabular-nums">{CLUB_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={CLUB_CONFIG.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#F1EBDD]/85 transition-colors hover:text-[#B89A62]"
              >
                <Send className="h-4 w-4 text-[#B89A62]" aria-hidden="true" />
                <span>{CLUB_CONFIG.telegramHandle}</span>
              </a>
            </div>

            <div className="mt-6">
              <p className="mb-2 text-xs text-[#F1EBDD]/60">{t.nav.languageLabel}</p>
              <div
                role="group"
                aria-label={t.nav.languageLabel}
                className="inline-flex items-center border border-[#F1EBDD]/20 bg-[#172D23] p-0.5 rounded-sm"
              >
                <button
                  type="button"
                  onClick={() => setLanguage('uk')}
                  className={`px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    language === 'uk'
                      ? 'bg-[#B89A62] text-[#172D23]'
                      : 'text-[#F1EBDD]/75 hover:text-[#F1EBDD]'
                  }`}
                >
                  UA
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    language === 'en'
                      ? 'bg-[#B89A62] text-[#172D23]'
                      : 'text-[#F1EBDD]/75 hover:text-[#F1EBDD]'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#F1EBDD]/10 pt-6 text-xs text-[#F1EBDD]/60 sm:flex-row sm:items-center">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.placeholderBadge}</p>
        </div>
      </div>
    </footer>
  );
}
