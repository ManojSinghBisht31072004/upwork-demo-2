import { ArrowRight, CheckCircle2, Compass, Maximize2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { LeasingEnquiryForm } from '@/components/LeasingEnquiryForm';
import { SafeImage } from '@/components/SafeImage';
import { useApp } from '@/context/AppContext';
import { LEASING_BENEFITS } from '@/data/leasing';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { BrandFilter } from '@/types/cms';
import { pickText } from '@/utils/localization';

export function LeasingPage() {
  const { cms, language, t } = useApp();
  const isTh = language === 'th';

  const [brandFilter, setBrandFilter] = useState<BrandFilter>('all');
  const [selectedSpaceCode, setSelectedSpaceCode] = useState<string>('');

  useDocumentTitle(
    isTh ? 'เช่าพื้นที่ธุรกิจ – รวมโชคมอลล์ และ ตลาดรวมโชค' : 'Leasing Opportunities – Ruamchok Mall & Market',
    t('leasing.subtitle')
  );

  const filteredSpaces = useMemo(() => {
    return cms.leasingSpaces.filter((sp) => brandFilter === 'all' || sp.brand === brandFilter);
  }, [cms.leasingSpaces, brandFilter]);

  const handleSelectSpace = (code: string) => {
    setSelectedSpaceCode(code);
    const el = document.getElementById('leasing-enquiry-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Leasing Hero Banner */}
      <section className="relative bg-stone-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="/img/mall-atrium-interior.jpg"
            alt={isTh ? 'บรรยากาศศูนย์การค้ารวมโชค' : 'Ruamchok Mall and Market lifestyle concourse'}
            loading="eager"
            className="w-full h-full object-cover saturate-[1.32] brightness-[1.07]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/62 via-black/26 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
          <div className="max-w-2xl space-y-3">
            <h1 className="font-display text-3xl sm:text-5xl font-semibold leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
              {isTh ? 'โอกาสการเช่าพื้นที่ธุรกิจ' : 'Leasing Opportunities'}
            </h1>
            <p className="text-sm sm:text-lg text-white/95 leading-relaxed max-w-xl drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]">
              {isTh
                ? 'ร่วมเป็นส่วนหนึ่งของรวมโชคมอลล์ และตลาดรวมโชค เชียงใหม่'
                : 'Be part of Ruamchok Mall & Market'}
            </p>
          </div>
        </div>
      </section>

      {/* Split Feature: Grow Your Business in Chiang Mai */}
      <section className="bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F213E] leading-tight">
                  {t('leasing.headline')}
                </h2>
                <p className="text-base text-stone-600 leading-relaxed">
                  {t('leasing.subtitle')}
                </p>
              </div>

              <ul className="space-y-3">
                {[
                  { en: 'Flexible leasing options', th: 'รูปแบบสัญญาเช่าที่ยืดหยุ่นเหมาะกับทุกขนาดธุรกิจ' },
                  { en: 'Prime location', th: 'ทำเลศักยภาพสี่แยกรวมโชค เชื่อมต่อชุมชนเชียงใหม่' },
                  { en: 'Strong customer base', th: 'ฐานลูกค้าประจำทั้งชาวเชียงใหม่และนักท่องเที่ยวตลอดวัน' },
                ].map((bullet, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm font-semibold text-[#0F213E]">
                    <CheckCircle2 className="w-5 h-5 text-[#D4A037] shrink-0" />
                    <span>{isTh ? bullet.th : bullet.en}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#leasing-enquiry-form"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F213E] hover:bg-[#1B3358] text-white text-sm font-semibold transition-colors"
                >
                  <span>{t('leasing.cta')}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#available-spaces"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-[#0F213E] text-sm font-semibold transition-colors"
                >
                  <span>{t('leasing.exploreSpaces')}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] lg:aspect-[5/4] rounded-2xl overflow-hidden border border-stone-200 shadow-sm bg-stone-100">
                <SafeImage
                  src="/img/leasing-commercial-space.jpg"
                  alt={isTh ? 'พื้นที่เช่าเชิงพาณิชย์คุณภาพ ณ รวมโชค' : 'Modern commercial storefront inside Ruamchok Mall'}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Ruamchok */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEASING_BENEFITS.map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-stone-200 p-6 space-y-2.5">
              <p className="font-mono text-sm font-semibold text-[#B45309] tabular-nums">{item.metric}</p>
              <h3 className="text-lg font-semibold text-[#0F213E]">{pickText(item.title, language)}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">{pickText(item.description, language)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Available Commercial Spaces */}
      <section id="available-spaces" className="bg-white border-y border-stone-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#0F213E]">
                {isTh ? 'พื้นที่เช่าเชิงพาณิชย์ที่เปิดรับพันธมิตร (ตัวอย่าง)' : 'Available Commercial Spaces (Sample)'}
              </h2>
              <p className="text-sm text-stone-600 mt-1">
                {isTh
                  ? 'เลือกดูยูนิตทั้งในโซนอาคารศูนย์การค้าและตลาดรวมโชค'
                  : 'Compare Mall flagship units, dining terraces, and Market culinary or craft kiosks.'}
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-stone-100 w-fit">
              {(
                [
                  { id: 'all', label: t('stores.allDestinations') },
                  { id: 'mall', label: t('common.mall') },
                  { id: 'market', label: t('common.market') },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setBrandFilter(item.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    brandFilter === item.id ? 'bg-[#0F213E] text-white' : 'text-stone-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSpaces.map((space) => (
              <article
                key={space.id}
                className="flex flex-col bg-[#FAF9F6] rounded-xl border border-stone-200 overflow-hidden"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-stone-200">
                  <SafeImage
                    src={space.image}
                    alt={pickText(space.title, language)}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-stone-500">
                      <span className="font-mono font-semibold text-[#0F213E]">{space.code}</span>
                      <span className="font-medium text-[#0F766E]">{space.availability}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-stone-900">
                      {pickText(space.title, language)}
                    </h3>
                    <p className="text-xs text-stone-600">{pickText(space.zone, language)}</p>
                    <p className="text-sm text-stone-700 pt-1">
                      <span className="font-medium">{isTh ? 'เหมาะสำหรับ: ' : 'Ideal for: '}</span>
                      {pickText(space.idealFor, language)}
                    </p>
                    <ul className="space-y-1 pt-2">
                      {space.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-stone-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A037] shrink-0 mt-0.5" />
                          <span>{pickText(feat, language)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-stone-200 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-stone-800 tabular-nums">
                      <Maximize2 className="w-3.5 h-3.5 text-stone-500" />
                      <span>{space.sizeSqm} sqm</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectSpace(space.code)}
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#0F213E] hover:bg-[#1B3358] text-white text-xs font-semibold cursor-pointer transition-colors"
                    >
                      <span>{isTh ? 'สอบถามยูนิตนี้' : 'Enquire Unit'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Enquiry Form */}
      <section id="leasing-enquiry-form" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#0F766E]">
                {isTh ? 'ทำเลและการเข้าถึง' : 'Location & Accessibility'}
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#0F213E]">
                {isTh ? 'ใจกลางย่านที่อยู่อาศัยฝั่งเหนือของเชียงใหม่' : 'Gateway to Northern Chiang Mai'}
              </h2>
              <p className="text-sm text-stone-600 leading-relaxed">
                {isTh
                  ? 'สี่แยกรวมโชคเป็นจุดเชื่อมต่อสำคัญระหว่างถนนวงแหวนรอบกลางกับเส้นทางสู่แม่โจ้ สันทราย แม่ริม และคูเมืองเชียงใหม่ ทำให้เข้าถึงกลุ่มผู้อยู่อาศัยและนักท่องเที่ยวได้อย่างต่อเนื่อง'
                  : 'Located at Ruamchok Intersection along the Outer Ring Road (Hwy 121), connecting established residential neighbourhoods with easy access to Nimman, Old City, Mae Rim, and San Sai.'}
              </p>
            </div>

            <div className="rounded-2xl border border-stone-200 overflow-hidden bg-white">
              <SafeImage
                src="/img/contact-location-map.svg"
                alt="Ruamchok Chiang Mai Location Map"
                className="w-full h-auto"
              />
              <div className="p-4 border-t border-stone-200 flex items-center gap-2 text-xs text-stone-600">
                <Compass className="w-4 h-4 text-[#D4A037] shrink-0" />
                <span>
                  {isTh
                    ? 'ที่จอดรถกว้างขวาง รองรับทั้งผู้มาช้อปปิ้งในมอลล์และตลาด'
                    : 'Shared destination parking & direct pedestrian access between Mall and Market.'}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LeasingEnquiryForm key={selectedSpaceCode} preselectedSpaceCode={selectedSpaceCode} />
          </div>
        </div>
      </section>
    </div>
  );
}
