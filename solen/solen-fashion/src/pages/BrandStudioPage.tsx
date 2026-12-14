import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Copy, Download, Instagram, Sparkles } from 'lucide-react';
import { BRAND_COLORS, BRAND_CONFIG } from '../config/brand';
import { BRAND_VOICE_GUIDELINES, INSTAGRAM_GRID } from '../data/editorial';
import { BrandMonogram, BrandWordmark } from '../components/BrandMark';
import { SafeImage } from '../components/SafeImage';

type StudioTab = 'guidelines' | 'social';
type TemplateKind = 'launch' | 'quote' | 'promo' | 'story';
type TemplateTheme = 'ivory' | 'sand' | 'charcoal';

const TEMPLATE_PRESETS: Record<
  TemplateKind,
  { label: string; defaultHeadline: string; defaultSubline: string; cta: string }
> = {
  launch: {
    label: 'Launch Announcement',
    defaultHeadline: 'Capsule 01 Arrives',
    defaultSubline: 'Heavyweight organic forms crafted in Laguna Beach.',
    cta: 'Shop Early Access',
  },
  quote: {
    label: 'Affirmation Quote',
    defaultHeadline: 'Confidence is rarely loud. It is the stillness of knowing who you are.',
    defaultSubline: 'SOLEN · DAILY PRACTICE',
    cta: 'Save for Monday',
  },
  promo: {
    label: 'Product Spotlight',
    defaultHeadline: 'The Grounded Tee — 310gsm',
    defaultSubline: 'Interior neck label: "Begin where you stand."',
    cta: '$78 · Capsule 01',
  },
  story: {
    label: 'IG Story (9:16)',
    defaultHeadline: 'Morning Rituals on the Coast',
    defaultSubline: '1% supports SoCal youth mental wellness.',
    cta: 'Tap to Explore',
  },
};

const THEME_STYLES: Record<
  TemplateTheme,
  { bg: string; text: string; muted: string; border: string }
> = {
  ivory: {
    bg: '#F7F5F0',
    text: '#1C1B19',
    muted: '#8C8275',
    border: 'rgba(28, 27, 25, 0.14)',
  },
  sand: {
    bg: '#EDE8DF',
    text: '#1C1B19',
    muted: '#6B645B',
    border: 'rgba(28, 27, 25, 0.14)',
  },
  charcoal: {
    bg: '#1C1B19',
    text: '#F7F5F0',
    muted: '#A69C8D',
    border: 'rgba(247, 245, 240, 0.18)',
  },
};

export function BrandStudioPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab: StudioTab =
    searchParams.get('tab') === 'social' ? 'social' : 'guidelines';

  const [activeTab, setActiveTab] = useState<StudioTab>(initialTab);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [selectedPostId, setSelectedPostId] = useState<string>(
    INSTAGRAM_GRID[0].id
  );

  // Interactive Canva-style template editor state
  const [templateKind, setTemplateKind] = useState<TemplateKind>('launch');
  const [templateTheme, setTemplateTheme] = useState<TemplateTheme>('charcoal');
  const [customHeadline, setCustomHeadline] = useState(
    TEMPLATE_PRESETS.launch.defaultHeadline
  );
  const [customSubline, setCustomSubline] = useState(
    TEMPLATE_PRESETS.launch.defaultSubline
  );

  const handleTabSwitch = (tab: StudioTab) => {
    setActiveTab(tab);
    setSearchParams(tab === 'social' ? { tab: 'social' } : {}, { replace: true });
  };

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1600);
    }
  };

  const handleDownloadSvg = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="27" stroke="#A8844C" stroke-width="1.5"/><path d="M41.5 21C39.2 18.2 35.8 16.8 31.8 16.8C26.1 16.8 22 20.1 22 24.6C22 29.3 26.5 31.1 32.3 32.3C38.5 33.7 42.8 35.6 42.8 40.6C42.8 45.4 38.4 48.6 32.3 48.6C27.5 48.6 23.4 46.7 21 43.2" stroke="#1C1B19" stroke-width="2.2" stroke-linecap="round"/><path d="M17 32.5H47" stroke="#A8844C" stroke-width="1.1" stroke-linecap="round"/></svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${BRAND_CONFIG.name.toLowerCase()}-monogram.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleSelectTemplateKind = (kind: TemplateKind) => {
    setTemplateKind(kind);
    setCustomHeadline(TEMPLATE_PRESETS[kind].defaultHeadline);
    setCustomSubline(TEMPLATE_PRESETS[kind].defaultSubline);
  };

  const selectedPost =
    INSTAGRAM_GRID.find((p) => p.id === selectedPostId) ?? INSTAGRAM_GRID[0];
  const activeStyle = THEME_STYLES[templateTheme];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      {/* Studio Header & Horizontal Tabs */}
      <div className="border-b border-[#1C1B19]/10 pb-6 space-y-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs tracking-[0.18em] uppercase text-[#8C8275]">
            Identity System & Content Direction
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#1C1B19]">
            {BRAND_CONFIG.name} Brand Studio
          </h1>
          <p className="text-sm sm:text-base text-[#575148]">
            A cohesive visual constitution for client presentation—easily customized
            from a single configuration file when finalizing your brand name.
          </p>
        </div>

        {/* Clean Horizontal Side-by-Side Tabs */}
        <div
          role="tablist"
          aria-label="Brand Studio Sections"
          className="inline-flex items-center gap-1 p-1 bg-[#EDE8DF] border border-[#1C1B19]/10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'guidelines'}
            onClick={() => handleTabSwitch('guidelines')}
            className={`px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase whitespace-nowrap transition-colors cursor-pointer min-h-[40px] ${
              activeTab === 'guidelines'
                ? 'bg-[#1C1B19] text-[#F7F5F0]'
                : 'text-[#575148] hover:text-[#1C1B19]'
            }`}
          >
            Brand Guidelines
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'social'}
            onClick={() => handleTabSwitch('social')}
            className={`px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase whitespace-nowrap transition-colors cursor-pointer min-h-[40px] ${
              activeTab === 'social'
                ? 'bg-[#1C1B19] text-[#F7F5F0]'
                : 'text-[#575148] hover:text-[#1C1B19]'
            }`}
          >
            Instagram & Canva Direction
          </button>
        </div>
      </div>

      {/* TAB 1: BRAND GUIDELINES */}
      {activeTab === 'guidelines' && (
        <div className="space-y-16">
          {/* 1. Logo System */}
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#1C1B19]">
                  01. Logo & Monogram System
                </h2>
                <p className="text-sm text-[#575148] mt-1">
                  Primary horizontal lockup, stacked atelier mark, and reversible
                  woven label emblem.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadSvg}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#1C1B19]/25 text-xs font-semibold tracking-[0.12em] uppercase hover:border-[#1C1B19] transition-colors cursor-pointer self-start"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Monogram SVG</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#EDE8DF] border border-[#1C1B19]/10 p-10 flex flex-col items-center justify-center gap-6 min-h-[220px]">
                <BrandWordmark variant="inline" theme="dark" />
                <span className="text-[11px] tracking-[0.14em] uppercase text-[#6B645B]">
                  Primary Navigation Lockup
                </span>
              </div>

              <div className="bg-[#F7F5F0] border border-[#1C1B19]/15 p-10 flex flex-col items-center justify-center gap-5 min-h-[220px]">
                <BrandWordmark variant="stacked" theme="dark" showLocation />
                <span className="text-[11px] tracking-[0.14em] uppercase text-[#6B645B]">
                  Stacked Atelier Seal
                </span>
              </div>

              <div className="bg-[#1C1B19] p-10 flex flex-col items-center justify-center gap-5 min-h-[220px]">
                <BrandMonogram className="w-14 h-14" strokeColor="#F7F5F0" />
                <span className="text-[11px] tracking-[0.14em] uppercase text-[#A69C8D]">
                  Woven Label & Hangtag Mark
                </span>
              </div>
            </div>
          </section>

          {/* 2. Interactive Color Palette */}
          <section className="space-y-6">
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#1C1B19]">
                02. Color Palette (60 / 30 / 10 Discipline)
              </h2>
              <p className="text-sm text-[#575148] mt-1">
                Sunlit warm neutrals anchored by deep charcoal and burnished
                champagne. Click any swatch to copy its HEX code.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {BRAND_COLORS.map((color) => {
                const isCopied = copiedHex === color.hex;
                return (
                  <button
                    key={color.hex}
                    type="button"
                    onClick={() => handleCopyHex(color.hex)}
                    className="text-left bg-[#EDE8DF]/50 border border-[#1C1B19]/10 overflow-hidden hover:border-[#1C1B19]/40 transition-colors cursor-pointer group"
                  >
                    <div
                      className="h-28 p-4 flex items-end justify-between"
                      style={{ backgroundColor: color.hex }}
                    >
                      <span
                        className={`font-mono text-xs px-2 py-1 ${
                          color.textOnColor === 'light'
                            ? 'bg-white/15 text-[#F7F5F0]'
                            : 'bg-black/10 text-[#1C1B19]'
                        }`}
                      >
                        {color.hex}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                          color.textOnColor === 'light'
                            ? 'text-[#F7F5F0]'
                            : 'text-[#1C1B19]'
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100" />{' '}
                            Copy
                          </>
                        )}
                      </span>
                    </div>
                    <div className="p-4 space-y-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#1C1B19]">
                          {color.name}
                        </h3>
                        <span className="text-[11px] text-[#8C8275]">
                          {color.role}
                        </span>
                      </div>
                      <p className="text-xs text-[#575148] leading-relaxed">
                        {color.usage}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 3. Typography & UI Elements */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-[#EDE8DF]/60 border border-[#1C1B19]/10 p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#1C1B19]">
                  03. Typography Hierarchy
                </h2>
                <p className="text-sm text-[#575148] mt-1">
                  Editorial serif contrast paired with clean geometric sans-serif
                  and tabular monospace specifications.
                </p>
              </div>

              <div className="space-y-5 divide-y divide-[#1C1B19]/10">
                <div className="pt-2">
                  <p className="text-[11px] font-mono text-[#8C8275] mb-1">
                    DISPLAY · PLAYFAIR DISPLAY · 400 / 500
                  </p>
                  <p className="font-editorial text-3xl sm:text-4xl text-[#1C1B19]">
                    Dressed for Quiet Confidence.
                  </p>
                </div>
                <div className="pt-4">
                  <p className="text-[11px] font-mono text-[#8C8275] mb-1">
                    BODY & UI · PLUS JAKARTA SANS · 400 / 600
                  </p>
                  <p className="text-base text-[#2B2B2B] leading-relaxed">
                    Substantial 480gsm organic cotton fleece tailored for unhurried
                    daily life along the Southern California coast.
                  </p>
                </div>
                <div className="pt-4">
                  <p className="text-[11px] font-mono text-[#8C8275] mb-1">
                    SPECIFICATIONS & PRICING · JETBRAINS MONO · TABULAR
                  </p>
                  <p className="font-mono text-sm tabular-nums text-[#1C1B19]">
                    $158.00 · 480 GSM · 100% GOTS ORGANIC COTTON · SKU SOL-02
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#EDE8DF]/60 border border-[#1C1B19]/10 p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#1C1B19]">
                  04. Buttons & Controls
                </h2>
                <p className="text-sm text-[#575148] mt-1">
                  Sharp architectural corners, 44px touch minimums, and high
                  contrast states.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="px-6 py-3 bg-[#1C1B19] text-[#F7F5F0] text-xs font-semibold tracking-[0.14em] uppercase"
                  >
                    Primary Action
                  </button>
                  <button
                    type="button"
                    className="px-6 py-3 border border-[#1C1B19] text-[#1C1B19] text-xs font-semibold tracking-[0.14em] uppercase"
                  >
                    Secondary Outline
                  </button>
                </div>

                <div className="space-y-2 pt-2">
                  <label className="text-xs font-medium text-[#575148] block">
                    Email Field Specimen
                  </label>
                  <input
                    type="text"
                    readOnly
                    value="hello@solencalifornia.com"
                    className="w-full bg-[#F7F5F0] border border-[#1C1B19]/20 px-4 py-3 text-sm text-[#1C1B19]"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 4. Photography & Brand Voice */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#1C1B19]">
                05. Photography Direction
              </h2>
              <ul className="space-y-3 text-sm text-[#4A453E] leading-relaxed">
                <li>
                  <strong className="text-[#1C1B19]">Natural Daylight:</strong>{' '}
                  Golden hour coastal sun and warm stucco courtyard shadows over
                  harsh studio flash.
                </li>
                <li>
                  <strong className="text-[#1C1B19]">Authentic Casting:</strong>{' '}
                  Diverse adult subjects in relaxed, unforced posture expressing
                  calm self-assurance.
                </li>
                <li>
                  <strong className="text-[#1C1B19]">Tactile Materials:</strong>{' '}
                  Pair garments with travertine stone, brushed steel racks, oak,
                  and raw linen textures.
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7 overflow-x-auto border border-[#1C1B19]/10">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#EDE8DF] text-xs uppercase tracking-[0.12em] text-[#575148]">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Voice Pillar</th>
                    <th className="py-3 px-4 font-semibold">We Say</th>
                    <th className="py-3 px-4 font-semibold">We Avoid</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1C1B19]/10">
                  {BRAND_VOICE_GUIDELINES.map((row) => (
                    <tr key={row.principle} className="bg-[#F7F5F0]">
                      <td className="py-3.5 px-4 font-semibold text-[#1C1B19] whitespace-nowrap">
                        {row.principle}
                      </td>
                      <td className="py-3.5 px-4 text-[#2B2B2B]">{row.weSay}</td>
                      <td className="py-3.5 px-4 text-[#8C8275] line-through">
                        {row.weAvoid}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: INSTAGRAM & CANVA DIRECTION */}
      {activeTab === 'social' && (
        <div className="space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Instagram Profile Preview + 3x3 Curated Grid */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-editorial text-2xl sm:text-3xl text-[#1C1B19]">
                    Instagram 3×3 Grid Preview
                  </h2>
                  <p className="text-xs text-[#6B645B] mt-1">
                    Tap any post tile to inspect its editorial caption and visual
                    rhythm.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C8275]">
                  <Instagram className="w-4 h-4" />
                  {BRAND_CONFIG.socialHandle}
                </span>
              </div>

              {/* Mobile Instagram Frame */}
              <div className="bg-white border border-[#1C1B19]/15 p-4 sm:p-6 shadow-sm max-w-md mx-auto lg:mx-0">
                {/* Profile Header */}
                <div className="flex items-center gap-4 pb-4">
                  <div className="w-16 h-16 rounded-full bg-[#1C1B19] flex items-center justify-center shrink-0">
                    <BrandMonogram className="w-9 h-9" strokeColor="#F7F5F0" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-[#1C1B19] truncate">
                        {BRAND_CONFIG.socialHandle.replace('@', '')}
                      </p>
                    </div>
                    <p className="text-xs text-[#575148]">
                      Clothing · {BRAND_CONFIG.regionTag}
                    </p>
                    <p className="text-xs text-[#2B2B2B] leading-snug">
                      {BRAND_CONFIG.tagline} Heavyweight organic forms · 1% to
                      SoCal mental wellness.
                    </p>
                  </div>
                </div>

                {/* Story Highlight Circles */}
                <div className="grid grid-cols-4 gap-2 py-3 border-y border-[#1C1B19]/10 text-center">
                  {['Capsule 01', 'Affirmations', 'Fabrics', 'Laguna'].map(
                    (hl) => (
                      <div key={hl} className="flex flex-col items-center gap-1">
                        <div className="w-11 h-11 rounded-full bg-[#EDE8DF] border border-[#A8844C]/60 flex items-center justify-center text-[10px] font-editorial text-[#1C1B19]">
                          {hl.slice(0, 2)}
                        </div>
                        <span className="text-[10px] text-[#575148] truncate w-full">
                          {hl}
                        </span>
                      </div>
                    )
                  )}
                </div>

                {/* 3x3 Grid */}
                <div className="grid grid-cols-3 gap-1 pt-3">
                  {INSTAGRAM_GRID.map((post) => {
                    const isSelected = post.id === selectedPost.id;
                    return (
                      <button
                        key={post.id}
                        type="button"
                        onClick={() => setSelectedPostId(post.id)}
                        className={`relative aspect-square overflow-hidden text-left cursor-pointer transition-opacity ${
                          isSelected
                            ? 'ring-2 ring-[#A8844C] ring-offset-1'
                            : 'hover:opacity-90'
                        }`}
                        style={{
                          backgroundColor: post.bgHex,
                          color: post.textHex,
                        }}
                      >
                        {post.image ? (
                          <SafeImage
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full p-2.5 flex flex-col justify-between">
                            <span className="text-[7px] tracking-[0.14em] uppercase opacity-75">
                              {post.subline}
                            </span>
                            <p className="font-editorial text-[11px] leading-tight line-clamp-4">
                              {post.headline}
                            </p>
                            <span className="text-[7px] tracking-[0.14em] uppercase opacity-60">
                              {BRAND_CONFIG.name}
                            </span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Post Caption Inspector */}
                <div className="mt-4 pt-3 border-t border-[#1C1B19]/10 text-xs space-y-1">
                  <div className="flex items-center justify-between text-[#8C8275]">
                    <span>{selectedPost.title}</span>
                    <span>{selectedPost.type}</span>
                  </div>
                  <p className="text-[#1C1B19] leading-relaxed">
                    <strong className="mr-1.5">
                      {BRAND_CONFIG.socialHandle.replace('@', '')}
                    </strong>
                    {selectedPost.caption}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Interactive Canva-Style Editable Template Studio */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#1C1B19]">
                  Canva-Ready Template System
                </h2>
                <p className="text-sm text-[#575148] mt-1">
                  Edit headlines, swap brand colorways, and preview campaign,
                  quote, promo, and 9:16 story formats live.
                </p>
              </div>

              {/* Template Controls */}
              <div className="bg-[#EDE8DF]/70 border border-[#1C1B19]/10 p-5 space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold tracking-[0.12em] uppercase text-[#575148] block">
                    1. Template Format
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(Object.keys(TEMPLATE_PRESETS) as TemplateKind[]).map(
                      (kind) => (
                        <button
                          key={kind}
                          type="button"
                          onClick={() => handleSelectTemplateKind(kind)}
                          className={`px-3 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                            templateKind === kind
                              ? 'bg-[#1C1B19] text-[#F7F5F0] border-[#1C1B19]'
                              : 'bg-[#F7F5F0] text-[#1C1B19] border-[#1C1B19]/15 hover:border-[#1C1B19]'
                          }`}
                        >
                          {TEMPLATE_PRESETS[kind].label}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold tracking-[0.12em] uppercase text-[#575148] block">
                    2. Brand Colorway
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {(['ivory', 'sand', 'charcoal'] as TemplateTheme[]).map(
                      (themeKey) => (
                        <button
                          key={themeKey}
                          type="button"
                          onClick={() => setTemplateTheme(themeKey)}
                          className={`px-4 py-2 text-xs font-medium capitalize border transition-colors cursor-pointer ${
                            templateTheme === themeKey
                              ? 'bg-[#1C1B19] text-[#F7F5F0] border-[#1C1B19]'
                              : 'bg-[#F7F5F0] text-[#1C1B19] border-[#1C1B19]/15'
                          }`}
                        >
                          {themeKey}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="canva-headline"
                      className="text-xs font-medium text-[#575148] block mb-1"
                    >
                      Editable Headline
                    </label>
                    <input
                      id="canva-headline"
                      type="text"
                      value={customHeadline}
                      onChange={(e) => setCustomHeadline(e.target.value)}
                      className="w-full bg-[#F7F5F0] border border-[#1C1B19]/20 px-3 py-2 text-sm text-[#1C1B19] focus:outline-none focus:border-[#1C1B19]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="canva-subline"
                      className="text-xs font-medium text-[#575148] block mb-1"
                    >
                      Editable Subline
                    </label>
                    <input
                      id="canva-subline"
                      type="text"
                      value={customSubline}
                      onChange={(e) => setCustomSubline(e.target.value)}
                      className="w-full bg-[#F7F5F0] border border-[#1C1B19]/20 px-3 py-2 text-sm text-[#1C1B19] focus:outline-none focus:border-[#1C1B19]"
                    />
                  </div>
                </div>
              </div>

              {/* Live Editable Canvas Preview */}
              <div className="flex justify-center bg-[#DDD5C7]/60 border border-[#1C1B19]/10 p-6 sm:p-8">
                <div
                  className={`w-full transition-all duration-200 flex flex-col justify-between p-7 sm:p-8 shadow-lg border ${
                    templateKind === 'story'
                      ? 'max-w-[280px] aspect-[9/16]'
                      : 'max-w-[380px] aspect-[4/5]'
                  }`}
                  style={{
                    backgroundColor: activeStyle.bg,
                    color: activeStyle.text,
                    borderColor: activeStyle.border,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[10px] tracking-[0.22em] uppercase"
                      style={{ color: activeStyle.muted }}
                    >
                      {BRAND_CONFIG.name} · {BRAND_CONFIG.regionTag}
                    </span>
                    <BrandMonogram
                      className="w-6 h-6"
                      strokeColor={activeStyle.text}
                    />
                  </div>

                  {(templateKind === 'launch' || templateKind === 'promo') && (
                    <div className="my-4 aspect-[4/3] overflow-hidden bg-black/10">
                      <SafeImage
                        src={
                          templateKind === 'launch'
                            ? '/images/collection-courtyard-hoodie.jpg'
                            : '/images/product-tee-sand.png'
                        }
                        alt="Template preview photography"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="space-y-3 my-auto py-2">
                    <h3 className="font-editorial text-2xl sm:text-3xl leading-[1.15]">
                      {customHeadline || 'Headline Preview'}
                    </h3>
                    <p
                      className="text-xs sm:text-sm leading-relaxed"
                      style={{ color: activeStyle.muted }}
                    >
                      {customSubline}
                    </p>
                  </div>

                  <div
                    className="pt-4 border-t flex items-center justify-between text-[10px] tracking-[0.16em] uppercase"
                    style={{ borderColor: activeStyle.border }}
                  >
                    <span>{TEMPLATE_PRESETS[templateKind].cta}</span>
                    <span className="inline-flex items-center gap-1 text-[#A8844C]">
                      <Sparkles className="w-3 h-3" />
                      {BRAND_CONFIG.websiteUrl}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
