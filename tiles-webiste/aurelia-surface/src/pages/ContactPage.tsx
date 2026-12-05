import { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, Globe, Clock } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { InquiryForm } from '@/components/InquiryForm';
import { BRAND_INFO, COUNTRY_MARKETS } from '@/data/brand';
import { useLocale } from '@/context/LocaleContext';
import { InquiryPayload } from '@/types';

type ContactTab = 'general' | 'project' | 'dealer';

const TAB_MAP: Record<ContactTab, { label: string; type: InquiryPayload['inquiryType'] }> = {
  general: { label: 'General Inquiry', type: 'General Inquiry' },
  project: { label: 'Project Inquiry', type: 'Project Specification' },
  dealer: { label: 'Dealer & Distributor', type: 'Dealer & Distributor' },
};

export function ContactPage() {
  const { market, setMarketCode } = useLocale();
  const [activeTab, setActiveTab] = useState<ContactTab>('general');

  const whatsappUrl = `https://wa.me/${BRAND_INFO.demoWhatsapp}?text=${encodeURIComponent(
    `Hello AURELIA SURFACES (${market.name} Desk), I have a surface specification inquiry.`
  )}`;

  return (
    <>
      <SeoHead
        title="Contact & Showrooms — International Architectural Desk"
        description="Connect with AURELIA SURFACES for project specifications, sample kits, dealer & distributor partnerships, and demonstration showroom appointments."
      />

      <div className="pt-32 pb-20 lg:pb-28 bg-[#F6F4EF] min-h-screen">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: 'Contact' }]} />

          <div className="max-w-3xl space-y-4 mb-14">
            <p className="text-xs uppercase tracking-[0.18em] text-[#A58B68]">
              Global Client & Trade Concierge
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl text-[#242421] leading-[1.06]">
              Contact Our Surface Desk
            </h1>
            <p className="text-base sm:text-lg text-[#242421]/75 leading-relaxed">
              Reach out for architectural samples, project quotes, or international distribution discussions. Showroom addresses and contact lines below are marked clearly as demonstration details.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Demo Showroom & Contact Information */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#E7E0D5] p-6 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-[#A58B68] mb-2">
                    Demonstration Showroom Details
                  </p>
                  <h2 className="font-serif text-2xl text-[#242421]">
                    Flagship Concept Gallery (Demo)
                  </h2>
                </div>

                <div className="space-y-4 text-sm text-[#242421]/80">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#A58B68] shrink-0 mt-1" />
                    <span>{BRAND_INFO.demoShowroomAddress}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#A58B68] shrink-0 mt-1" />
                    <span>{BRAND_INFO.demoShowroomHours}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#A58B68] shrink-0 mt-1" />
                    <span>{BRAND_INFO.demoEmail}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#A58B68] shrink-0 mt-1" />
                    <span className="font-mono text-xs pt-0.5">{BRAND_INFO.demoPhone}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E7E0D5]">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#242421] text-[#F6F4EF] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#A58B68] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Message on WhatsApp (Configurable Demo)</span>
                  </a>
                </div>
              </div>

              {/* Country Selector Card */}
              <div className="bg-[#E7E0D5]/55 border border-[#E7E0D5] p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#A58B68]">
                  <Globe className="w-4 h-4" />
                  <span>Select Regional Market</span>
                </div>
                <select
                  value={market.code}
                  onChange={(e) => setMarketCode(e.target.value)}
                  aria-label="Select country or regional market"
                  className="w-full bg-white border border-[#E7E0D5] px-3.5 py-2.5 text-sm text-[#242421] focus:outline-none focus:border-[#A58B68]"
                >
                  {COUNTRY_MARKETS.map((m) => (
                    <option key={m.code} value={m.code}>
                      {m.name} ({m.region})
                    </option>
                  ))}
                </select>
                <div className="text-xs text-[#242421]/75 space-y-1">
                  <p>Active Desk: {market.showroomLabel}</p>
                  <p>Illustrative Sample Lead Time: {market.sampleLeadTime}</p>
                </div>
              </div>
            </div>

            {/* Right Tabbed Inquiry Forms */}
            <div className="lg:col-span-7 bg-white border border-[#E7E0D5] p-6 sm:p-10">
              <div className="flex flex-wrap gap-2 border-b border-[#E7E0D5] pb-4 mb-8">
                {(Object.keys(TAB_MAP) as ContactTab[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveTab(key)}
                    className={`px-4 py-2.5 text-xs uppercase tracking-[0.13em] border transition-colors cursor-pointer ${
                      activeTab === key
                        ? 'bg-[#242421] text-[#F6F4EF] border-[#242421]'
                        : 'bg-[#F6F4EF] text-[#242421]/80 border-[#E7E0D5] hover:border-[#A58B68]'
                    }`}
                  >
                    {TAB_MAP[key].label}
                  </button>
                ))}
              </div>

              <h2 className="font-serif text-3xl text-[#242421] mb-2">
                {TAB_MAP[activeTab].label}
              </h2>
              <p className="text-sm text-[#242421]/70 mb-6">
                All inquiries are validated and confirmed locally as part of this demonstration prototype.
              </p>

              <InquiryForm
                key={activeTab}
                inquiryType={TAB_MAP[activeTab].type}
                showProductFields={activeTab !== 'general'}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
