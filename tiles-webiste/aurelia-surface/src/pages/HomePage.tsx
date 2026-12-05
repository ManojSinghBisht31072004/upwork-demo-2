import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Compass, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SeoHead } from '@/components/SeoHead';
import { ArchitecturalImage } from '@/components/ArchitecturalImage';
import { ProductCard } from '@/components/ProductCard';
import { FaqAccordion } from '@/components/FaqAccordion';
import { Reveal } from '@/components/Reveal';
import { useLocale } from '@/context/LocaleContext';
import { COLLECTIONS } from '@/data/collections';
import { PRODUCTS } from '@/data/products';
import { PROJECTS } from '@/data/projects';
import { INSPIRATION_STORIES, MATERIAL_EXPLORATION } from '@/data/brand';
import { GLOBAL_FAQS } from '@/data/faqs';

const HERO_SLIDES = [
  {
    src: '/assets/aistudio/image_0f6788d2.png',
    alt: 'Grand contemporary living salon clad in large-format Calacatta Oro marble-effect porcelain flooring and feature walls',
    caption: 'Calacatta Oro · 120 × 278 cm Architectural Slabs',
  },
  {
    src: '/assets/aistudio/image_977ef0ad.png',
    alt: 'Double-height architectural reception lobby featuring Statuario White book-matched porcelain flooring and vertical cladding',
    caption: 'Statuario White · 160 × 320 cm Monumental Atrium',
  },
  {
    src: '/assets/aistudio/image_d627d5e3.png',
    alt: 'Sunlit architectural villa living room wrapped in warm honed travertine porcelain walls and continuous terrace flooring',
    caption: 'Travertine Beige · Vein-Cut Honed Architectural Stone',
  },
];

export function HomePage() {
  const { t, openInquiryModal, openCatalogueModal } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const featuredCollections = COLLECTIONS.slice(0, 4);
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);
  const featuredProjects = PROJECTS.slice(0, 3);
  const featuredStories = INSPIRATION_STORIES.slice(0, 3);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: GLOBAL_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <SeoHead
        title="AURELIA SURFACES — Surfaces That Define Spaces"
        description="Discover thoughtfully crafted porcelain tiles, ceramic surfaces, vitrified slabs, and architectural stone finishes engineered by AURELIA SURFACES."
        structuredData={faqSchema}
      />

      {/* 1. IMMERSIVE ARCHITECTURAL HERO */}
      <section className="relative min-h-[92vh] lg:min-h-screen flex items-end bg-[#242421] text-[#F6F4EF] overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              idx === slideIndex ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden={idx !== slideIndex}
          >
            <ArchitecturalImage
              src={slide.src}
              alt={slide.alt}
              priority={idx === 0}
              className={`w-full h-full object-cover ${
                !shouldReduceMotion && idx === slideIndex
                  ? 'scale-[1.03] transition-transform duration-[6500ms] ease-linear'
                  : ''
              }`}
            />
          </div>
        ))}

        {/* Measured Gradient Scrim for Guaranteed WCAG AA Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#242421]/85 via-[#242421]/35 to-[#242421]/35" />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24 pt-36">
          <div className="max-w-3xl space-y-6">
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs uppercase tracking-[0.2em] text-[#E7E0D5]"
            >
              AURELIA SURFACES · Surfaces That Define Spaces
            </motion.p>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-4xl sm:text-6xl lg:text-[4.5rem] leading-[1.04] tracking-tight text-[#F6F4EF]"
            >
              {t.heroTitle}
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-[#F6F4EF]/85 max-w-2xl leading-relaxed"
            >
              {t.heroSubtitle}
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                to="/collections"
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#F6F4EF] text-[#242421] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#A58B68] hover:text-[#F6F4EF] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.exploreCollections}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#materials-exploration"
                className="inline-flex items-center gap-2.5 px-7 py-4 border border-[#F6F4EF]/50 text-[#F6F4EF] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#F6F4EF]/10 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.discoverMaterials}</span>
              </a>
            </motion.div>
          </div>

          {/* Subtle Slide Indicator & Architectural Caption */}
          <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#E7E0D5]/85">
            <span className="tracking-wide">{HERO_SLIDES[slideIndex].caption}</span>
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`View hero architectural scene ${idx + 1}`}
                  className={`h-1 transition-all cursor-pointer ${
                    idx === slideIndex ? 'w-10 bg-[#A58B68]' : 'w-4 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED COLLECTIONS */}
      <section className="py-20 lg:py-28 bg-[#F6F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68] mb-3">
                  Curated Surface Series
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl text-[#242421] leading-tight">
                  Architectural Collections
                </h2>
              </div>
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-medium text-[#242421] hover:text-[#A58B68] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View All 9 Collections</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {featuredCollections.map((col, idx) => {
              const isWide = idx === 0 || idx === 3;
              return (
                <Reveal
                  key={col.id}
                  delay={idx * 0.06}
                  className={isWide ? 'lg:col-span-7' : 'lg:col-span-5'}
                >
                  <Link
                    to={`/collections/${col.slug}`}
                    className="group block relative overflow-hidden bg-[#E7E0D5]"
                  >
                    <div className="aspect-[16/10] lg:aspect-[16/11] overflow-hidden">
                      <ArchitecturalImage
                        src={col.heroImage}
                        alt={`${col.name} interior architectural presentation`}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#242421]/80 via-[#242421]/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-[#F6F4EF]">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#E7E0D5] mb-1.5">
                        {col.materialCategory} · {col.keyFormats[0]}
                      </p>
                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <h3 className="font-serif text-2xl sm:text-3xl mb-1">
                            {col.name}
                          </h3>
                          <p className="text-sm text-[#F6F4EF]/80 max-w-md line-clamp-2">
                            {col.subtitle}
                          </p>
                        </div>
                        <span className="w-10 h-10 border border-white/30 flex items-center justify-center shrink-0 group-hover:bg-[#A58B68] group-hover:border-[#A58B68] transition-colors">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. BRAND INTRODUCTION & DESIGN PHILOSOPHY */}
      <section className="py-20 lg:py-28 bg-[#E7E0D5]/55 border-y border-[#E7E0D5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden bg-[#E7E0D5]">
                <ArchitecturalImage
                  src="/assets/aistudio/image_43b99048.png"
                  alt="Warm architectural salon featuring book-matched bronze-veined marble-effect fireplace slabs"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 lg:pl-8 space-y-6">
              <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68]">
                Design Philosophy
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#242421] leading-[1.12]">
                Proportion, Mineral Depth, and Quiet Permanence.
              </h2>
              <p className="text-base text-[#242421]/80 leading-relaxed">
                AURELIA SURFACES was conceived as a material partner for architects and interior designers who treat flooring and cladding as structural architecture rather than decorative afterthought.
              </p>
              <p className="text-sm sm:text-base text-[#242421]/75 leading-relaxed">
                By uniting high-resolution European mineral design with high-tonnage vitrified porcelain firing, our collections deliver warm stone tactility, book-matched large-format scale, and effortless longevity across private villas, flagship retail, and hospitality landmarks.
              </p>

              <div className="pt-4 grid grid-cols-3 gap-6 border-t border-[#242421]/15">
                <div>
                  <span className="font-serif text-3xl text-[#242421] tabular-nums block">
                    160×320
                  </span>
                  <span className="text-xs text-[#242421]/65 uppercase tracking-wider">
                    Max Slab Format (cm)
                  </span>
                </div>
                <div>
                  <span className="font-serif text-3xl text-[#242421] tabular-nums block">
                    &lt;0.1%
                  </span>
                  <span className="text-xs text-[#242421]/65 uppercase tracking-wider">
                    Porcelain Absorption
                  </span>
                </div>
                <div>
                  <span className="font-serif text-3xl text-[#242421] tabular-nums block">
                    9 Series
                  </span>
                  <span className="text-xs text-[#242421]/65 uppercase tracking-wider">
                    Architectural Lines
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-medium text-[#242421] border-b border-[#242421] pb-1 hover:text-[#A58B68] hover:border-[#A58B68] transition-colors"
                >
                  <span>Read Our Material Manifesto</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS */}
      <section className="py-20 lg:py-28 bg-[#F6F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68] mb-3">
                  Signature Specifications
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl text-[#242421] leading-tight">
                  Featured Architectural Surfaces
                </h2>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-medium text-[#242421] hover:text-[#A58B68] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Full Catalogue (16 Surfaces)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 0.05}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MATERIAL EXPLORATION */}
      <section
        id="materials-exploration"
        className="py-20 lg:py-28 bg-[#242421] text-[#F6F4EF]"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68] mb-3">
                Material Engineering
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#F6F4EF] leading-tight">
                Explore by Surface & Body Technology
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MATERIAL_EXPLORATION.map((mat, idx) => (
              <Reveal key={mat.id} delay={idx * 0.04}>
                <Link
                  to={`/products?material=${encodeURIComponent(mat.filterMaterial)}`}
                  className="group block border border-white/15 bg-white/[0.03] hover:border-[#A58B68] transition-colors overflow-hidden"
                >
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <ArchitecturalImage
                      src={mat.image}
                      alt={`${mat.title} architectural surface application`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#242421]/70 to-transparent" />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-serif text-2xl text-[#F6F4EF] group-hover:text-[#A58B68] transition-colors">
                        {mat.title}
                      </h3>
                      <span className="font-mono text-[11px] text-[#E7E0D5]/80 tabular-nums">
                        {mat.keySpec}
                      </span>
                    </div>
                    <p className="text-sm text-[#AAA69E] leading-relaxed">
                      {mat.subtitle}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#A58B68] pt-1">
                      <span>Filter {mat.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FEATURED ARCHITECTURAL PROJECTS */}
      <section className="py-20 lg:py-28 bg-[#F6F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68] mb-3">
                  Spatial Portfolio
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl text-[#242421] leading-tight">
                  Featured Architectural Projects
                </h2>
              </div>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-medium text-[#242421] hover:text-[#A58B68] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Project Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredProjects.map((proj, idx) => (
              <Reveal key={proj.id} delay={idx * 0.06}>
                <Link to={`/projects/${proj.slug}`} className="group block">
                  <div className="aspect-[4/3] overflow-hidden bg-[#E7E0D5] mb-5">
                    <ArchitecturalImage
                      src={proj.heroImage}
                      alt={`${proj.title} — ${proj.category}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#A58B68] mb-1.5">
                    {proj.category} · {proj.areaSqm}
                  </p>
                  <h3 className="font-serif text-2xl text-[#242421] group-hover:text-[#A58B68] transition-colors mb-2">
                    {proj.title}
                  </h3>
                  <p className="text-sm text-[#242421]/75 leading-relaxed line-clamp-2">
                    {proj.summary}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PRODUCT QUALITY & INNOVATION */}
      <section className="py-20 lg:py-24 bg-[#E7E0D5]/45 border-y border-[#E7E0D5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68] mb-3">
                Performance Benchmarks
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#242421] leading-tight">
                Engineered for Architectural Longevity
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="border-t border-[#242421]/20 pt-6 space-y-3">
              <Layers className="w-6 h-6 text-[#A58B68]" strokeWidth={1.5} />
              <h3 className="font-serif text-2xl text-[#242421]">
                High-Definition Mineral Graphics
              </h3>
              <p className="text-sm text-[#242421]/75 leading-relaxed">
                Multi-pass digital glazing synchronizes subtle surface micro-relief directly with stone and marble veining patterns.
              </p>
            </div>
            <div className="border-t border-[#242421]/20 pt-6 space-y-3">
              <ShieldCheck className="w-6 h-6 text-[#A58B68]" strokeWidth={1.5} />
              <h3 className="font-serif text-2xl text-[#242421]">
                ISO 10545 Structural Rigor
              </h3>
              <p className="text-sm text-[#242421]/75 leading-relaxed">
                Demo technical benchmarks verify low water absorption (&lt;0.5%), frost stability, and PEI Class IV–V commercial abrasion resilience.
              </p>
            </div>
            <div className="border-t border-[#242421]/20 pt-6 space-y-3">
              <Compass className="w-6 h-6 text-[#A58B68]" strokeWidth={1.5} />
              <h3 className="font-serif text-2xl text-[#242421]">
                Precision Rectified Geometry
              </h3>
              <p className="text-sm text-[#242421]/75 leading-relaxed">
                Diamond-ground monocaliber edges allow tight 1.5 mm architectural joints across modular tiles and 160×320 cm slabs.
              </p>
            </div>
            <div className="border-t border-[#242421]/20 pt-6 space-y-3">
              <Sparkles className="w-6 h-6 text-[#A58B68]" strokeWidth={1.5} />
              <h3 className="font-serif text-2xl text-[#242421]">
                Zero-Sealing Hygienic Surface
              </h3>
              <p className="text-sm text-[#242421]/75 leading-relaxed">
                Non-porous vitrified bodies resist citrus acids, oils, and thermal shock without periodic chemical resealing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. INSPIRATION & EDITORIAL STORIES */}
      <section className="py-20 lg:py-28 bg-[#F6F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68] mb-3">
                  Editorial Journal & Technical Guides
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl text-[#242421] leading-tight">
                  Inspiration & Knowledge Centre
                </h2>
              </div>
              <div className="flex items-center gap-6">
                <Link
                  to="/inspiration"
                  className="text-xs uppercase tracking-[0.15em] font-medium text-[#242421] hover:text-[#A58B68] transition-colors whitespace-nowrap"
                >
                  Inspiration
                </Link>
                <Link
                  to="/knowledge-centre"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-medium text-[#242421] hover:text-[#A58B68] transition-colors whitespace-nowrap"
                >
                  <span>Knowledge Centre</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredStories.map((story, idx) => (
              <Reveal key={story.id} delay={idx * 0.06}>
                <Link to="/inspiration" className="group block border-b border-[#E7E0D5] pb-6">
                  <div className="aspect-[4/3] overflow-hidden bg-[#E7E0D5] mb-5">
                    <ArchitecturalImage
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#A58B68] mb-2">
                    {story.category} · {story.readTime}
                  </p>
                  <h3 className="font-serif text-2xl text-[#242421] group-hover:text-[#A58B68] transition-colors mb-2 leading-snug">
                    {story.title}
                  </h3>
                  <p className="text-sm text-[#242421]/75 leading-relaxed">
                    {story.excerpt}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TRADE & PROFESSIONAL AUDIENCE */}
      <section className="py-20 lg:py-24 bg-[#242421] text-[#F6F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68]">
                Trade & Specification Partner
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#F6F4EF] leading-tight">
                Dedicated Support for Architects, Designers, Builders & Distributors.
              </h2>
              <p className="text-base text-[#E7E0D5]/80 leading-relaxed">
                From architectural sample libraries and technical slip-resistance dossiers to container-scale project schedules and international distribution partnerships, our trade desk supports every project milestone.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/trade"
                  className="inline-flex items-center gap-2 px-7 py-4 bg-[#A58B68] text-[#242421] text-xs uppercase tracking-[0.15em] font-semibold hover:bg-[#E7E0D5] transition-colors"
                >
                  <span>Visit Trade Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={openCatalogueModal}
                  className="inline-flex items-center gap-2 px-7 py-4 border border-white/30 text-[#F6F4EF] text-xs uppercase tracking-[0.15em] hover:border-[#A58B68] transition-colors cursor-pointer"
                >
                  <span>Request General Catalogue</span>
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Architects & Interior Designers',
                    desc: 'Curated sample boxes, CAD/BIM texture readiness, and custom format consultation.',
                    to: '/trade?audience=architects',
                  },
                  {
                    title: 'Builders & Contractors',
                    desc: 'Pallet quantity planning, adhesive pairing, and substrate flatness technical briefs.',
                    to: '/trade?audience=builders',
                  },
                  {
                    title: 'Real Estate Developers',
                    desc: 'Multi-unit residential & hospitality specification schedules with batch consistency.',
                    to: '/trade?audience=developers',
                  },
                  {
                    title: 'Dealers & Distributors',
                    desc: 'International showroom display systems and regional export partnership inquiries.',
                    to: '/trade?audience=dealers',
                  },
                ].map((item) => (
                  <Link
                    key={item.title}
                    to={item.to}
                    className="p-6 border border-white/15 bg-white/[0.03] hover:border-[#A58B68] transition-colors flex flex-col justify-between gap-4"
                  >
                    <div>
                      <h3 className="font-serif text-xl text-[#F6F4EF] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#AAA69E] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[#A58B68]">
                      Inquire →
                    </span>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10. AEO FAQ SECTION */}
      <section className="py-20 lg:py-28 bg-[#F6F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-4 space-y-4">
              <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68]">
                Specification Guidance
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#242421] leading-tight">
                Frequently Asked Material Questions
              </h2>
              <p className="text-sm text-[#242421]/75 leading-relaxed">
                Clear, technical answers on porcelain vs. ceramic engineering, wet-area slip ratings, large-format slabs, and long-term care.
              </p>
              <Link
                to="/knowledge-centre"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-medium text-[#242421] border-b border-[#242421] pb-1 hover:text-[#A58B68] hover:border-[#A58B68] transition-colors pt-2"
              >
                <span>Browse All Technical Guides</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-8">
              <FaqAccordion items={GLOBAL_FAQS} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 11. PREMIUM CONTACT CTA */}
      <section className="py-20 lg:py-24 bg-[#E7E0D5] border-t border-[#E7E0D5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 text-center max-w-3xl">
          <p className="text-xs uppercase tracking-[0.18em] text-[#A58B68] mb-3">
            Begin a Specification
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#242421] mb-5 leading-tight">
            Request Physical Samples or Project Quotations
          </h2>
          <p className="text-base text-[#242421]/80 mb-8 leading-relaxed">
            Connect with our architectural surface desk for curated sample kits, technical datasheets, or trade distribution inquiries.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openInquiryModal('Sample Request')}
              className="px-7 py-4 bg-[#242421] text-[#F6F4EF] text-xs uppercase tracking-[0.15em] font-semibold hover:bg-[#A58B68] transition-colors cursor-pointer"
            >
              Request Sample Kit
            </button>
            <Link
              to="/contact"
              className="px-7 py-4 border border-[#242421] text-[#242421] text-xs uppercase tracking-[0.15em] font-medium hover:bg-[#242421] hover:text-[#F6F4EF] transition-colors"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
