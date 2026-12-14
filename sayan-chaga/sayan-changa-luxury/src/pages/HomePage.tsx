import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, Droplets, Leaf, Mountain, Snowflake, Sparkles } from 'lucide-react';
import { MEDIA } from '../data/media';
import { PRODUCTS } from '../data/products';
import { JOURNAL_ARTICLES } from '../data/journal';
import { ProductCard } from '../components/ProductCard';
import { SafeEditorialImage } from '../components/ProductVesselVisual';
import {
  ExtractionProcessDiagramSvg,
  SayanMountainsMapSvg,
  WildHarvestedSeal,
} from '../components/BotanicalArtwork';
import {
  BotanicalBirchBranchLeft,
  BotanicalBirchBranchRight,
  CurvedWaveDivider,
} from '../components/BotanicalDecor';
import { ORGANIZATION_SCHEMA, SeoHead } from '../components/SeoHead';

const RITUALS = [
  {
    id: 'extract',
    label: 'Extract Stir',
    timing: '1 minute · 80°C water',
    vessel: 'Stoneware cup or morning espresso',
    dose: '1/4 – 1/2 tsp freeze-dried extract',
    notes:
      'Stir directly into freshly heated water or morning coffee. Dissolves completely with a velvety, dark earthy finish.',
    productSlug: 'siberian-chaga-extract-powder',
  },
  {
    id: 'tea',
    label: 'Birch Tea Steep',
    timing: '12–15 minutes · Covered teapot',
    vessel: 'French press or ceramic kyusu',
    dose: '1–2 tsp milled wild chaga tea',
    notes:
      'Steep covered until the infusion turns rich mahogany. Naturally caffeine-free and gentle enough for evening quiet.',
    productSlug: 'wild-siberian-chaga-tea',
  },
  {
    id: 'decoction',
    label: 'Chunk Decoction',
    timing: '45–90 minutes · Low simmer',
    vessel: 'Heavy pot & glass carafe',
    dose: '2–3 whole raw chunks per litre',
    notes:
      'Simmer slowly below a rolling boil. Chunks may be chilled and re-simmered two to three times in traditional Siberian style.',
    productSlug: 'raw-wild-siberian-chaga-chunks',
  },
] as const;

export const HomePage: React.FC = () => {
  const [activeRitual, setActiveRitual] = useState<(typeof RITUALS)[number]['id']>('extract');
  const currentRitual = RITUALS.find((r) => r.id === activeRitual) ?? RITUALS[0];
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);

  return (
    <main className="bg-[#FAF7F0] text-[#292722]">
      <SeoHead
        title="Sayan Chaga — Wild Siberian Botanical Wellness"
        description="Discover wild-harvested Siberian chaga from the remote forests of the Sayan region. Explore freeze-dried extracts, loose chaga tea, capsules, and raw chunks."
        canonicalPath="/"
        schemas={[ORGANIZATION_SCHEMA]}
      />

      {/* 1. SUNLIT CINEMATIC HERO */}
      <section className="relative min-h-[88vh] sm:min-h-[92vh] flex items-center pt-32 pb-28 overflow-hidden bg-[#FAF7F0]">
        <SafeEditorialImage
          src={MEDIA.heroForest}
          alt="Sunlit Siberian Sayan Mountains with wild chaga mushroom growing on mossy birch bark beside an amber apothecary jar"
          className="absolute inset-0 w-full h-full object-cover object-center brightness-[1.24] contrast-[1.03] saturate-[1.08]"
        />
        {/* Luminous warm-ivory morning mist gradient on left for crisp forest-green typography */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F0]/95 via-[#FAF7F0]/75 sm:via-[#FAF7F0]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7F0]/50 via-transparent to-transparent" />

        <BotanicalBirchBranchLeft className="hidden xl:block absolute -left-8 top-16 w-44 h-64 opacity-80 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 w-full flex flex-col lg:flex-row lg:items-center justify-between gap-12">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-7 h-px bg-[#A58B5E]" />
              <p className="text-xs tracking-[0.24em] uppercase text-[#7B8063] font-medium">
                Wild Harvested · Siberian Origin
              </p>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[66px] leading-[1.03] tracking-tight text-[#172820] font-normal">
              Born in the silence of Siberian forests.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#292722]/85 leading-relaxed max-w-lg">
              Discover the remarkable world of wild Siberian chaga, carefully sourced from the remote forests of the Sayan region.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                className="px-7 py-3.5 bg-[#172820] text-[#F3EFE5] text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#A58B5E] hover:text-[#101B17] transition-colors inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 shadow-sm"
              >
                Explore Chaga
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/origin"
                className="px-7 py-3.5 border border-[#172820]/35 bg-[#FAF7F0]/75 text-[#172820] text-xs tracking-[0.18em] uppercase hover:border-[#172820] transition-colors whitespace-nowrap shrink-0"
              >
                Our Origin
              </Link>
            </div>

            {/* 4 Factual Craft Pillars */}
            <div className="mt-10 pt-7 border-t border-[#292722]/15 grid grid-cols-2 sm:grid-cols-4 gap-5">
              {[
                { icon: Leaf, label: 'Wild Birch Origin' },
                { icon: Snowflake, label: 'Winter Harvest' },
                { icon: Droplets, label: 'Freeze-Dried' },
                { icon: Sparkles, label: 'Zero Fillers' },
              ].map((pillar) => (
                <div key={pillar.label} className="flex flex-col items-start gap-1.5">
                  <pillar.icon className="w-4 h-4 text-[#7B8063]" />
                  <span className="text-xs font-medium text-[#172820] leading-snug">
                    {pillar.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden md:flex flex-col items-center gap-2 self-start lg:self-center lg:mr-6">
            <WildHarvestedSeal className="w-28 h-28" />
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#F3EFE5] bg-[#101B17]/60 px-2.5 py-1">
              52°45′N · Sayan Region
            </span>
          </div>
        </div>

        {/* Organic Birch-Ivory Curved Edge */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
          <CurvedWaveDivider fillColor="#FAF7F0" />
        </div>
      </section>

      {/* D. FEATURED COLLECTION — LUMINOUS BIRCH PARCHMENT GALLERY */}
      <section className="relative bg-[#FAF7F0] text-[#292722] pt-6 pb-20 sm:pb-24 overflow-hidden">
        <BotanicalBirchBranchLeft className="hidden 2xl:block absolute -left-10 bottom-8 w-44 h-64 opacity-75 pointer-events-none" />
        <BotanicalBirchBranchRight className="hidden 2xl:block absolute -right-10 top-6 w-44 h-64 opacity-75 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-3 mb-2">
              <span className="w-8 h-px bg-[#A58B5E]/60" />
              <p className="text-xs tracking-[0.22em] uppercase text-[#7B8063]">
                Our Collection
              </p>
              <span className="w-8 h-px bg-[#A58B5E]/60" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#172820]">
              Wild. Pure. Unadulterated.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#292722]/75">
              Four foundational expressions of wild Siberian chaga—from instant freeze-dried extract to whole chunks for slow decoction.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-y-10 lg:gap-y-0 lg:divide-x lg:divide-[#292722]/10">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} surface="editorial" />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#172820] border-b border-[#172820]/35 pb-1 hover:text-[#A58B5E] hover:border-[#A58B5E] transition-colors"
            >
              Browse All Formulations
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* A & B. DIAGONAL / CURVED SCENIC ORIGIN & BRAND STORY */}
      <section className="relative bg-[#EFE9DB] border-y border-[#292722]/10 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-[520px] overflow-hidden">
              <SafeEditorialImage
                src={MEDIA.sayanTaiga}
                alt="Sunlit glacial river winding through Sayan Mountains silver birch and pine forest"
                className="w-full h-full object-cover brightness-110"
              />
              <div className="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#EFE9DB] to-transparent" />
            </div>

            <div className="lg:col-span-6 px-6 sm:px-12 py-14 sm:py-20 flex flex-col justify-center space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-7 h-px bg-[#A58B5E]" />
                  <p className="text-xs tracking-[0.2em] uppercase text-[#7B8063]">
                    From the Heart of Siberia
                  </p>
                </div>
                <h2 className="font-serif text-4xl sm:text-5xl text-[#172820] leading-[1.08]">
                  Not all chaga is created equal.
                </h2>
                <p className="mt-5 text-[#292722]/85 leading-relaxed text-[15px] sm:text-base">
                  True chaga (<em>Inonotus obliquus</em>) forms slowly over years on living silver birch trees enduring severe Siberian winters across the Sayan Mountains. Isolated from industrial corridors, these birch stands shape a dense sclerotium rich in melanin and birch-derived compounds.
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-5 pt-2">
                {[
                  { icon: Mountain, title: 'Sayan Origin', desc: 'Remote southern Siberia' },
                  { icon: Snowflake, title: 'Seasonal Gather', desc: 'Cold dormant harvest' },
                  { icon: Leaf, title: 'Pure Botanical', desc: 'No fillers or starches' },
                ].map((item) => (
                  <div key={item.title} className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#FAF7F0] border border-[#A58B5E]/40 flex items-center justify-center shrink-0">
                      <item.icon className="w-4 h-4 text-[#172820]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#172820]">{item.title}</p>
                      <p className="text-[11px] text-[#292722]/65">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/origin"
                  className="px-7 py-3.5 bg-[#172820] text-[#F3EFE5] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#A58B5E] hover:text-[#101B17] transition-colors inline-flex items-center gap-2"
                >
                  <Compass className="w-4 h-4" />
                  Explore Our Origin
                </Link>
                <Link
                  to="/about-chaga"
                  className="text-xs tracking-[0.16em] uppercase text-[#172820] border-b border-[#172820]/35 pb-1 hover:text-[#A58B5E]"
                >
                  Read Botanical Guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. THE SCIENCE & TRADITION + MACRO BARK PLATE */}
      <section className="bg-[#FAF7F0] text-[#292722] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-14">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="aspect-[4/3] overflow-hidden border border-[#292722]/15">
                <SafeEditorialImage
                  src={MEDIA.macroBark}
                  alt="Macro view of cracked charcoal-black chaga revealing golden-cinnamon interior on silver birch bark"
                  className="w-full h-full object-cover brightness-105 saturate-[1.28] contrast-[1.06]"
                />
              </div>
              <div className="bg-white/85 border border-[#C8923E]/30 p-6 flex flex-col items-center">
                <SafeEditorialImage
                  src={MEDIA.botanicalIllustration}
                  alt="Botanical watercolor illustration of dark chaga sclerotium growing on silver birch bark"
                  className="w-full max-w-xs h-auto object-contain saturate-[1.18]"
                />
                <p className="text-[10px] font-mono text-[#3E6E3B] mt-3 text-center">
                  PLATE I · INONOTUS OBLIQUUS ON BETULA PENDULA
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#3E6E3B] font-semibold mb-3">
                  Science &amp; Tradition
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl text-[#152B20] leading-tight">
                  Where Siberian folklore meets careful botanical study.
                </h2>
              </div>

              <figure className="border border-[#C8923E]/40 overflow-hidden bg-white/80">
                <div className="aspect-[16/9] overflow-hidden">
                  <SafeEditorialImage
                    src={MEDIA.chagaCrossSection}
                    alt="Freshly split wild Siberian chaga sclerotium revealing golden-amber interior and charcoal-black crust on mossy silver birch bark"
                    className="w-full h-full object-cover brightness-105 saturate-[1.2] contrast-[1.04]"
                  />
                </div>
                <figcaption className="px-5 py-3.5 border-t border-[#292722]/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px] text-[#292722]/80">
                  <div>
                    <span className="font-semibold text-[#152B20] block">Melanin Crust</span>
                    <span>Charcoal-black exterior</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#8A5A19] block">Golden Core</span>
                    <span>Dense polysaccharide matrix</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#3E6E3B] block">Betula Bark</span>
                    <span>Living silver birch host</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#152B20] block">Forest Moss</span>
                    <span>Wild Sayan microclimate</span>
                  </div>
                </figcaption>
              </figure>

              <div className="grid sm:grid-cols-2 gap-8 pt-2">
                <div className="border-t border-[#C8923E]/50 pt-5">
                  <p className="text-xs tracking-[0.16em] uppercase text-[#3E6E3B] font-semibold mb-2">
                    Historical Tradition
                  </p>
                  <h3 className="font-serif text-2xl text-[#152B20] mb-2">
                    Ethnobotanical Heritage
                  </h3>
                  <p className="text-sm text-[#292722]/80 leading-relaxed">
                    Recorded across Siberia and northern Eurasia as a traditional dark decoction brewed during winter months as a soothing, caffeine-free daily drink.
                  </p>
                </div>

                <div className="border-t border-[#C8923E]/50 pt-5">
                  <p className="text-xs tracking-[0.16em] uppercase text-[#8A5A19] font-semibold mb-2">
                    Scientific Context
                  </p>
                  <h3 className="font-serif text-2xl text-[#152B20] mb-2">
                    Measured Compound Interest
                  </h3>
                  <p className="text-sm text-[#292722]/80 leading-relaxed">
                    Analytical and preclinical studies examine fungal beta-glucans, melanin, and birch-derived betulinic acid. These studies are exploratory; chaga is not a medical treatment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C & F. THE CHAGA EXPERIENCE + DAILY RITUAL (DEEP FOREST CONTRAST BAND) */}
      <CurvedWaveDivider fillColor="#173225" />
      <section className="bg-[#173225] text-[#F3EFE5] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-20">
          {/* Interactive Daily Ritual */}
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 aspect-[4/3] overflow-hidden border border-[#C8923E]/40">
              <SafeEditorialImage
                src={MEDIA.ritualTea}
                alt="Pouring warm Siberian chaga tea from a matte black stoneware teapot beside brass measuring scoop"
                className="w-full h-full object-cover brightness-108 saturate-[1.25] contrast-[1.05]"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs tracking-[0.2em] uppercase text-[#D6AA5B]">
                A Daily Ritual
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl leading-tight">
                Unhurried warmth for modern mornings.
              </h2>

              <div className="flex flex-wrap gap-2 pt-1" role="tablist" aria-label="Preparation methods">
                {RITUALS.map((ritual) => (
                  <button
                    key={ritual.id}
                    type="button"
                    role="tab"
                    aria-selected={activeRitual === ritual.id}
                    onClick={() => setActiveRitual(ritual.id)}
                    className={`px-4 py-2 text-xs tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0 border ${
                      activeRitual === ritual.id
                        ? 'bg-[#C8923E] text-[#101B17] border-[#C8923E] font-semibold'
                        : 'border-[#C8923E]/40 text-[#D8CBB6] hover:border-[#C8923E]'
                    }`}
                  >
                    {ritual.label}
                  </button>
                ))}
              </div>

              <div className="bg-[#102219] border border-[#C8923E]/30 p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-4 border-b border-[#F3EFE5]/10 text-xs">
                  <div>
                    <span className="text-[#D6AA5B] uppercase tracking-[0.12em] block">Timing</span>
                    <span className="text-[#F3EFE5] mt-1 block">{currentRitual.timing}</span>
                  </div>
                  <div>
                    <span className="text-[#D6AA5B] uppercase tracking-[0.12em] block">Measure</span>
                    <span className="text-[#F3EFE5] mt-1 block">{currentRitual.dose}</span>
                  </div>
                  <div>
                    <span className="text-[#D6AA5B] uppercase tracking-[0.12em] block">Vessel</span>
                    <span className="text-[#F3EFE5] mt-1 block">{currentRitual.vessel}</span>
                  </div>
                </div>
                <p className="text-sm text-[#D8CBB6]/90 leading-relaxed">{currentRitual.notes}</p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/about-chaga#preparation"
                  className="px-6 py-3.5 bg-[#C8923E] text-[#101B17] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#E6D7BA] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  Find Your Chaga Ritual
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={`/product/${currentRitual.productSlug}`}
                  className="text-xs tracking-[0.14em] uppercase text-[#D8CBB6] hover:text-[#D6AA5B] border-b border-[#D8CBB6]/35 pb-1"
                >
                  View Corresponding Product
                </Link>
              </div>
            </div>
          </div>

          {/* 3 Disciplines & Extraction + Origin Cartography */}
          <div className="grid lg:grid-cols-12 gap-10 pt-8 border-t border-[#F3EFE5]/10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs tracking-[0.2em] uppercase text-[#D6AA5B]">
                The Chaga Experience
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl">
                Wild Harvesting, Traditional Wisdom &amp; Modern Craft
              </h2>
              <div className="aspect-[4/3] overflow-hidden border border-[#C8923E]/35">
                <SafeEditorialImage
                  src={MEDIA.colorfulForestHarvest}
                  alt="Sunlit Siberian silver birch forest with golden foliage, emerald moss, and freshly gathered wild chaga chunks"
                  className="w-full h-full object-cover brightness-105 saturate-[1.18]"
                />
              </div>
              <ExtractionProcessDiagramSvg className="w-full h-auto border border-[#C8923E]/25" />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="border border-[#C8923E]/35 overflow-hidden">
                <SayanMountainsMapSvg />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <blockquote className="bg-[#102219] border border-[#C8923E]/25 p-5 space-y-2">
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#D6AA5B] block">
                    Sample Testimonial Placeholder
                  </span>
                  <p className="font-serif text-lg italic text-[#F3EFE5]/90 leading-relaxed">
                    “Sample placeholder: Replacing my afternoon espresso with warm Siberian chaga extract brought calm woody depth without caffeine.”
                  </p>
                  <footer className="text-[11px] text-[#D8CBB6]/65 uppercase tracking-[0.1em]">
                    Sample Buyer A · Extract Powder
                  </footer>
                </blockquote>
                <blockquote className="bg-[#102219] border border-[#C8923E]/25 p-5 space-y-2">
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#D6AA5B] block">
                    Sample Testimonial Placeholder
                  </span>
                  <p className="font-serif text-lg italic text-[#F3EFE5]/90 leading-relaxed">
                    “Sample placeholder: Simmering whole raw chaga chunks fills our kitchen with a quiet birch aroma across multiple brews.”
                  </p>
                  <footer className="text-[11px] text-[#D8CBB6]/65 uppercase tracking-[0.1em]">
                    Sample Buyer B · Raw Chunks
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CurvedWaveDivider fillColor="#173225" flip />

      {/* I. JOURNAL PREVIEW — CLEAN IMAGE-BACKED EDITORIAL CARDS */}
      <section className="bg-[#FAF7F0] text-[#292722] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-7 h-0.5 bg-[#C8923E]" />
                <p className="text-xs tracking-[0.2em] uppercase text-[#3E6E3B] font-semibold">
                  From Our Journal
                </p>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#152B20]">
                Explore the World of Chaga
              </h2>
            </div>
            <Link
              to="/journal"
              className="text-xs tracking-[0.16em] uppercase text-[#1B3B2B] font-semibold hover:text-[#C8923E] inline-flex items-center gap-2 border-b border-[#C8923E] pb-1 whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Visit Journal
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {JOURNAL_ARTICLES.map((article) => (
              <Link
                key={article.slug}
                to={`/journal/${article.slug}`}
                className="group relative aspect-[16/10] rounded-md overflow-hidden border border-[#292722]/15 block shadow-sm"
              >
                <SafeEditorialImage
                  src={article.heroImage}
                  alt={article.title}
                  className="w-full h-full object-cover brightness-105 saturate-[1.28] transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101B17]/88 via-[#101B17]/28 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-[#F3EFE5]">
                  <p className="text-[11px] tracking-[0.12em] uppercase text-[#D6AA5B]">
                    {article.category} · {article.readingTime}
                  </p>
                  <h3 className="font-serif text-2xl leading-snug mt-1 group-hover:text-[#D6AA5B] transition-colors">
                    {article.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
