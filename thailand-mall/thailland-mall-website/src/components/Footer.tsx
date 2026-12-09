import { ArrowUpRight, Globe, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '@/config';
import { useApp } from '@/context/AppContext';
import { pickText } from '@/utils/localization';

export function Footer() {
  const { language, setLanguage, t } = useApp();
  const isTh = language === 'th';

  return (
    <footer className="bg-[#0F213E] text-stone-200 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Dual Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-lg px-2.5 py-1.5 inline-flex items-center gap-2.5">
                <img src="/img/logo-mall.svg" alt="Ruamchok Mall" className="h-7 w-auto" />
                <span className="h-5 w-px bg-stone-300" aria-hidden="true" />
                <img src="/img/logo-market.svg" alt="Ruamchok Market" className="h-7 w-auto" />
              </div>
            </div>
            <p className="text-sm text-stone-300 leading-relaxed max-w-sm">
              {isTh
                ? 'รวมโชคมอลล์ และตลาดรวมโชค สองจุดหมายแห่งการช้อปปิ้ง อาหารอร่อย วัฒนธรรมท้องถิ่น และชุมชนคุณภาพในเชียงใหม่'
                : 'Ruamchok Mall and Ruamchok Market unite contemporary Chiang Mai lifestyle retail with authentic Northern Thai market culture.'}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#social-instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram (Placeholder)"
                className="p-2 rounded-lg border border-white/15 text-stone-300 hover:text-white hover:border-[#D4A037] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#social-web"
                onClick={(e) => e.preventDefault()}
                aria-label="Website & Community Channels"
                className="p-2 rounded-lg border border-white/15 text-stone-300 hover:text-white hover:border-[#D4A037] transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
              <Link
                to="/admin"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#F3E5AB] hover:text-white border border-[#D4A037]/40 rounded-lg px-3 py-1.5 transition-colors"
              >
                <span>{t('nav.adminCms')}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Destinations & Explore */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">
              {isTh ? 'จุดหมายของเรา' : 'Destinations'}
            </h3>
            <ul className="space-y-2.5 text-sm text-stone-300">
              <li>
                <Link to="/mall" className="hover:text-[#F3E5AB] transition-colors">
                  {t('common.mall')}
                </Link>
              </li>
              <li>
                <Link to="/market" className="hover:text-[#F3E5AB] transition-colors">
                  {t('common.market')}
                </Link>
              </li>
              <li>
                <Link to="/stores" className="hover:text-[#F3E5AB] transition-colors">
                  {t('nav.stores')}
                </Link>
              </li>
              <li>
                <Link to="/promotions" className="hover:text-[#F3E5AB] transition-colors">
                  {t('nav.promotions')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Community & Business */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">
              {isTh ? 'กิจกรรมและธุรกิจ' : 'Community & B2B'}
            </h3>
            <ul className="space-y-2.5 text-sm text-stone-300">
              <li>
                <Link to="/events" className="hover:text-[#F3E5AB] transition-colors">
                  {t('nav.events')}
                </Link>
              </li>
              <li>
                <Link to="/events/archive" className="hover:text-[#F3E5AB] transition-colors">
                  {t('events.pastTab')}
                </Link>
              </li>
              <li>
                <Link to="/leasing" className="hover:text-[#F3E5AB] transition-colors">
                  {t('nav.leasing')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F3E5AB] transition-colors">
                  {t('nav.about')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Placeholders & Language */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-white">
              {isTh ? 'ข้อมูลการติดต่อ (ตัวอย่าง)' : 'Location & Contact (Demo Placeholders)'}
            </h3>
            <div className="space-y-2.5 text-sm text-stone-300">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4A037] shrink-0 mt-0.5" />
                <span>
                  {pickText(
                    {
                      en: SITE_CONFIG.contactPlaceholders.addressEn,
                      th: SITE_CONFIG.contactPlaceholders.addressTh,
                    },
                    language
                  )}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4A037] shrink-0" />
                <span className="tabular-nums">{SITE_CONFIG.contactPlaceholders.mallPhone}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4A037] shrink-0" />
                <span>{SITE_CONFIG.contactPlaceholders.mallEmail}</span>
              </p>
            </div>

            <div className="pt-2 flex items-center gap-2">
              <span className="text-xs text-stone-400">
                {isTh ? 'ภาษา:' : 'Language:'}
              </span>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer transition-colors ${
                  language === 'en'
                    ? 'bg-[#D4A037] text-[#0F213E]'
                    : 'bg-white/10 text-stone-200 hover:bg-white/20'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('th')}
                className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer transition-colors ${
                  language === 'th'
                    ? 'bg-[#D4A037] text-[#0F213E]'
                    : 'bg-white/10 text-stone-200 hover:bg-white/20'
                }`}
              >
                ภาษาไทย
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-stone-400">
          <p>
            © 2026 Ruamchok Mall &amp; Ruamchok Market · Chiang Mai Prototype.
          </p>
          <p>
            {isTh
              ? 'ต้นแบบเว็บไซต์สำหรับนำเสนอ · ข้อมูลติดต่อและร้านค้าเป็นข้อมูลตัวอย่าง'
              : 'Frontend prototype for management review · Sample tenant & placeholder contact data.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
