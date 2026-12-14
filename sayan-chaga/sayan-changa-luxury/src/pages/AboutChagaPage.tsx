import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MEDIA } from '../data/media';
import { SafeEditorialImage } from '../components/ProductVesselVisual';
import { ChagaAnatomyDiagramSvg, ExtractionProcessDiagramSvg } from '../components/BotanicalArtwork';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

export const AboutChagaPage: React.FC = () => {
  return (
    <main className="bg-[#F3EFE5] text-[#292722]">
      <SeoHead
        title="About Chaga (Inonotus obliquus) — Tradition, Botany & Preparation | Sayan Chaga"
        description="Learn what Siberian chaga is, where it grows on birch trees, how traditional use differs from modern laboratory research, and how to prepare chaga tea and extracts."
        canonicalPath="/about-chaga"
      />

      {/* Editorial Header */}
      <section className="bg-[#101B17] text-[#F3EFE5] py-16 sm:py-24 border-b border-[#A58B5E]/20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Chaga' }]} />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs tracking-[0.2em] uppercase text-[#A58B5E] mb-4">
                Botanical Monograph · Inonotus obliquus
              </p>
              <h1 className="font-serif text-4xl sm:text-6xl leading-[1.06]">
                Understanding Wild Siberian Chaga.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#D8CBB6]/85 leading-relaxed max-w-2xl">
                An evidence-aware guide to birch chaga biology, centuries-old northern decoction traditions, responsible harvesting, and everyday preparation.
              </p>
            </div>
            <div className="lg:col-span-5 aspect-[4/3] border border-[#A58B5E]/25 overflow-hidden">
              <SafeEditorialImage
                src={MEDIA.macroBark}
                alt="Wild chaga sclerotium split open on white birch bark"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What Chaga Is & Anatomy */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 bg-white/75 border border-[#292722]/12 p-6">
            <SafeEditorialImage
              src={MEDIA.botanicalIllustration}
              alt="Botanical plate of chaga sclerotium attached to birch bark"
              className="w-full max-w-sm mx-auto h-auto object-contain"
            />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#172820]">
              What Chaga Is &amp; Where It Grows
            </h2>
            <p className="text-[#292722]/85 leading-relaxed">
              Often called a mushroom in everyday wellness language, wild chaga is botanically a dense sterile sclerotium—a woody mass of fungal mycelium intertwined with birch fibres—produced by <em>Inonotus obliquus</em> on mature living birch trees across cold boreal forests in Siberia, northern Europe, and Canada.
            </p>
            <p className="text-[#292722]/85 leading-relaxed">
              Its exterior develops a hard, cracked charcoal-black surface rich in natural melanin pigments, while the interior remains warm golden-ochre. Because the organism draws precursors directly from living <em>Betula</em> bark, true birch-grown chaga cannot be faithfully replicated on indoor grain bags.
            </p>
            <ChagaAnatomyDiagramSvg className="w-full h-auto border border-[#292722]/15" />
          </div>
        </div>
      </section>

      {/* Tradition vs Scientific Evidence */}
      <section className="bg-[#172820] text-[#F3EFE5] py-16 sm:py-24 border-y border-[#A58B5E]/20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A58B5E] mb-3">
              Clarity &amp; Responsibility
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl">
              Traditional Folklore vs. Modern Evidence
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#D8CBB6]/80 leading-relaxed">
              Sayan Chaga draws a clear boundary between documented ethnobotanical history and ongoing laboratory science.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#101B17] border border-[#A58B5E]/25 p-8 space-y-4">
              <p className="text-xs tracking-[0.16em] uppercase text-[#A58B5E]">
                01 · Historical &amp; Traditional Use
              </p>
              <h3 className="font-serif text-3xl">Siberian Folk Decoctions</h3>
              <p className="text-sm text-[#D8CBB6]/85 leading-relaxed">
                Across Siberia and northern Eurasia, forest communities historically shaved wild chaga chunks into simmering kettles to brew an affordable, comforting winter beverage—often used in place of imported black tea.
              </p>
              <p className="text-sm text-[#D8CBB6]/85 leading-relaxed">
                Traditional use reflects cultural foodways, warming rituals, and long familiarity with local birch ecology rather than controlled clinical trials.
              </p>
            </div>

            <div className="bg-[#101B17] border border-[#A58B5E]/25 p-8 space-y-4">
              <p className="text-xs tracking-[0.16em] uppercase text-[#A58B5E]">
                02 · Established Scientific Evidence
              </p>
              <h3 className="font-serif text-3xl">Preclinical &amp; Analytical Study</h3>
              <p className="text-sm text-[#D8CBB6]/85 leading-relaxed">
                Laboratory analyses confirm that wild birch chaga contains complex fungal polysaccharides (including beta-glucans), polyphenolic melanin complexes, and triterpenoids such as betulin, betulinic acid, and inotodiol.
              </p>
              <p className="text-sm text-[#D8CBB6]/85 leading-relaxed">
                While cellular and animal investigations explore antioxidant activity and immune-signaling pathways, human clinical evidence remains limited. Chaga is offered strictly as a botanical wellness food and infusion—never to diagnose, treat, cure, or prevent disease.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Preparation Methods */}
      <section id="preparation" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#7B8063] mb-3">
              Preparation Methods
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#172820]">
              Three Ways to Prepare Chaga
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/70 border border-[#292722]/15 p-7 space-y-4">
              <span className="font-mono text-xs text-[#7B8063]">01 · INSTANT</span>
              <h3 className="font-serif text-2xl text-[#172820]">Freeze-Dried Extract</h3>
              <p className="text-sm text-[#292722]/80 leading-relaxed">
                Dissolve 1/4–1/2 tsp into 200 ml of hot water (~80°C), oat latte, or coffee. Because the tough chitin walls are already extracted, no straining is required.
              </p>
              <Link
                to="/product/siberian-chaga-extract-powder"
                className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-[#172820] font-semibold hover:text-[#A58B5E]"
              >
                Explore Extract Powder <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="bg-white/70 border border-[#292722]/15 p-7 space-y-4">
              <span className="font-mono text-xs text-[#7B8063]">02 · STEEPED</span>
              <h3 className="font-serif text-2xl text-[#172820]">Loose Chaga Tea</h3>
              <p className="text-sm text-[#292722]/80 leading-relaxed">
                Steep 1–2 tsp of milled wild chaga in freshly boiled water for 10–15 minutes inside a covered teapot or French press, then strain for a clean woody brew.
              </p>
              <Link
                to="/product/wild-siberian-chaga-tea"
                className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-[#172820] font-semibold hover:text-[#A58B5E]"
              >
                Explore Wild Chaga Tea <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="bg-white/70 border border-[#292722]/15 p-7 space-y-4">
              <span className="font-mono text-xs text-[#7B8063]">03 · TRADITIONAL</span>
              <h3 className="font-serif text-2xl text-[#172820]">Whole Chunk Decoction</h3>
              <p className="text-sm text-[#292722]/80 leading-relaxed">
                Simmer 2–3 dried chunks in 1 litre of water below a hard boil for 45–90 minutes until deep mahogany. Store unused chunks refrigerated in water to re-simmer 2–3 times.
              </p>
              <Link
                to="/product/raw-wild-siberian-chaga-chunks"
                className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-[#172820] font-semibold hover:text-[#A58B5E]"
              >
                Explore Raw Chunks <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="pt-4">
            <ExtractionProcessDiagramSvg className="w-full h-auto border border-[#292722]/15" />
          </div>
        </div>
      </section>
    </main>
  );
};
