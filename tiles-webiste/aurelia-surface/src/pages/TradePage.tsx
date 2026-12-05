import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Download, Layers, Building2, Compass, Globe } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { InquiryForm } from '@/components/InquiryForm';
import { downloadBrandCatalogue } from '@/utils/pdfGenerator';
import { InquiryPayload } from '@/types';

type AudienceKey = 'architects' | 'builders' | 'developers' | 'dealers';

const AUDIENCE_CONTENT: Record<
  AudienceKey,
  {
    tabLabel: string;
    title: string;
    inquiryType: InquiryPayload['inquiryType'];
    description: string;
    benefits: string[];
  }
> = {
  architects: {
    tabLabel: 'Architects & Designers',
    title: 'Architectural Specification & Sample Library Support',
    inquiryType: 'Architect & Designer',
    description:
      'Designed for studios specifying residential villas, luxury bathrooms, hospitality interiors, and custom slab joinery.',
    benefits: [
      'Curated physical swatch boxes shipped to studio desks (simulated demo workflow)',
      'Book-matched 120×278 cm and 160×320 cm layout guidance',
      'Downloadable technical datasheets covering DIN 51130 & ISO 10545 metrics',
      'Finish consultation across Matte, Honed, Lappato, Polished, and Textured R11',
    ],
  },
  builders: {
    tabLabel: 'Builders & Contractors',
    title: 'Site Logistics, Substrate Guidance & Batch Continuity',
    inquiryType: 'Builder & Contractor',
    description:
      'Streamlined project scheduling, adhesive pairing guidance, and consistent caliber supply for active construction sites.',
    benefits: [
      'Single-caliber pallet batching to prevent dimensional variance on large floors',
      'Adhesive & leveling clip guidance for large-format 6 mm and 12 mm slabs',
      'Dedicated 20 mm outdoor structural paver specs for raised pedestals',
      'Direct quotation turnaround simulation for BOQ schedules',
    ],
  },
  developers: {
    tabLabel: 'Real Estate Developers',
    title: 'Multi-Unit Residential & Hospitality Surface Programs',
    inquiryType: 'Developer Partnership',
    description:
      'Cohesive surface packages engineered for multi-residence towers, resort developments, and commercial mixed-use portfolios.',
    benefits: [
      'Consistent shade continuity across phased multi-floor deliveries',
      'Value-engineered pairing of ceramic wall tiles with heavy-duty porcelain floors',
      'Volume container logistics planning across international markets',
      'Turnkey sample mock-up boards for sales galleries and show apartments',
    ],
  },
  dealers: {
    tabLabel: 'Dealers & Distributors',
    title: 'International Showroom & Distribution Partnerships',
    inquiryType: 'Dealer & Distributor',
    description:
      'Expand regional portfolios with AURELIA SURFACES showroom display concepts, export packaging, and trade marketing readiness.',
    benefits: [
      'Modular showroom display rack and slab wing specification concepts',
      'Multilingual-ready digital catalogue and technical specification assets',
      'Flexible export container mix across porcelain, ceramic, and slab series',
      'Regional market exclusivity inquiry evaluation (demonstration workflow)',
    ],
  },
};

export function TradePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [audience, setAudience] = useState<AudienceKey>('architects');

  useEffect(() => {
    const param = searchParams.get('audience') as AudienceKey | null;
    if (param && AUDIENCE_CONTENT[param]) {
      setAudience(param);
    }
  }, [searchParams]);

  const active = AUDIENCE_CONTENT[audience];

  const handleTab = (key: AudienceKey) => {
    setAudience(key);
    setSearchParams({ audience: key });
  };

  return (
    <>
      <SeoHead
        title="Trade & Professionals — Architects, Designers, Builders & Distributors"
        description="Dedicated B2B trade support for architects, interior designers, builders, contractors, real estate developers, and international tile distributors."
      />

      <div className="pt-32 pb-20 lg:pb-28 bg-[#F6F4EF] min-h-screen">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: 'Trade & Professionals' }]} />

          <div className="max-w-3xl space-y-4 mb-12">
            <p className="text-xs uppercase tracking-[0.18em] text-[#A58B68]">
              B2B Specification & Export Desk
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl text-[#242421] leading-[1.06]">
              Partnering With Global Design & Building Professionals
            </h1>
            <p className="text-base sm:text-lg text-[#242421]/75 leading-relaxed">
              Select your professional discipline below for tailored technical resources, catalogue downloads, and dedicated inquiry workflows.
            </p>
          </div>

          {/* 4 Pillar Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {[
              { icon: Compass, title: 'Sample Dispatch', desc: 'Tactile stone, marble, and wood-effect surface boards.' },
              { icon: Layers, title: 'Technical Support', desc: 'Slip ratings, substrate tolerances, and ISO specification sheets.' },
              { icon: Building2, title: 'Project Collaboration', desc: 'Schedule-aligned pricing and batch consistency for builds.' },
              { icon: Globe, title: 'Export Readiness', desc: 'International distributor packaging and multi-market logistics.' },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-[#E7E0D5] p-6 space-y-2.5">
                <item.icon className="w-5 h-5 text-[#A58B68]" strokeWidth={1.6} />
                <h2 className="font-serif text-xl text-[#242421]">{item.title}</h2>
                <p className="text-xs text-[#242421]/75 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Audience Switcher Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-[#E7E0D5] pb-4 mb-10">
            {(Object.keys(AUDIENCE_CONTENT) as AudienceKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => handleTab(key)}
                className={`px-5 py-3 text-xs uppercase tracking-[0.13em] border transition-colors cursor-pointer ${
                  audience === key
                    ? 'bg-[#242421] text-[#F6F4EF] border-[#242421]'
                    : 'bg-white text-[#242421]/80 border-[#E7E0D5] hover:border-[#A58B68]'
                }`}
              >
                {AUDIENCE_CONTENT[key].tabLabel}
              </button>
            ))}
          </div>

          {/* Active Audience Panel + Dedicated Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs uppercase tracking-[0.15em] text-[#A58B68]">
                {active.tabLabel}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#242421] leading-tight">
                {active.title}
              </h2>
              <p className="text-sm sm:text-base text-[#242421]/80 leading-relaxed">
                {active.description}
              </p>

              <ul className="space-y-3 border-t border-[#E7E0D5] pt-5">
                {active.benefits.map((b) => (
                  <li
                    key={b}
                    className="text-sm text-[#242421]/80 leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-[#A58B68]"
                  >
                    {b}
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() =>
                    downloadBrandCatalogue(
                      `${active.tabLabel} Specification Catalogue`,
                      active.title
                    )
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#242421] text-xs uppercase tracking-[0.14em] text-[#242421] hover:bg-[#242421] hover:text-[#F6F4EF] transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Trade Catalogue PDF</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#E7E0D5] p-6 sm:p-10">
              <h3 className="font-serif text-2xl text-[#242421] mb-2">
                {active.inquiryType} Inquiry Form
              </h3>
              <p className="text-xs text-[#242421]/65 mb-6">
                Tailored intake for {active.tabLabel.toLowerCase()}. Validated locally in your browser.
              </p>
              <InquiryForm
                key={audience}
                inquiryType={active.inquiryType}
                showProductFields={audience !== 'dealers'}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
