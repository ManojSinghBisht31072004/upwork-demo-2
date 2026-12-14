import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MEDIA } from '../data/media';
import { SafeEditorialImage } from '../components/ProductVesselVisual';
import { SayanMountainsMapSvg } from '../components/BotanicalArtwork';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

const ORIGIN_TIMELINE = [
  {
    phase: 'Years 01–15',
    title: 'Symbiotic Formation in Silver Birch',
    body: 'Microscopic spores enter tiny weather wounds on mature Betula pendula trees. Over many cold Siberian winters, the sterile sclerotium matures into dense woody tissue.',
  },
  {
    phase: 'Late Autumn – Winter',
    title: 'Dormant Season Gathering',
    body: 'Local gatherers travel through snow-covered Sayan taiga when tree sap retreats and temperatures drop below freezing, gathering mature outer portions while leaving roots intact.',
  },
  {
    phase: 'Post-Harvest',
    title: 'Hand Trimming & Gentle Air Curing',
    body: 'Loose bark is carefully brushed away by hand. Chunks are broken into uniform sizes and cured gently to prevent moisture buildup without chemical preservatives.',
  },
  {
    phase: 'Refinement',
    title: 'Aqueous Extraction & Freeze-Drying',
    body: 'Selected harvest lots undergo controlled water and dual extraction, then freeze-drying at low temperatures to preserve pure chaga compounds without starch carriers.',
  },
];

export const OriginPage: React.FC = () => {
  return (
    <main className="bg-[#101B17] text-[#F3EFE5]">
      <SeoHead
        title="Our Origin — The Sayan Mountains of Siberia | Sayan Chaga"
        description="Explore the remote Sayan Mountains birch forests where Sayan Chaga wild-harvests Siberian Inonotus obliquus during dormant winter months."
        canonicalPath="/origin"
      />

      {/* Full-bleed Origin Hero */}
      <section className="relative min-h-[72vh] flex items-end pb-16 pt-24 overflow-hidden">
        <SafeEditorialImage
          src={MEDIA.sayanTaiga}
          alt="Sayan Mountains glacial river and dense silver birch taiga at dawn"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101B17] via-[#101B17]/50 to-[#101B17]/30" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 w-full">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Our Origin' }]} />
          <p className="text-xs tracking-[0.22em] uppercase text-[#A58B5E] mb-4">
            52°45′N 93°12′E · Southern Siberia
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl max-w-3xl leading-[1.05]">
            Wild birch forests of the Sayan Mountains.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#D8CBB6]/90 max-w-2xl leading-relaxed">
            Remote elevation, sub-zero winters, and vast stretches of untouched Betula stands define the character of every batch we harvest.
          </p>
        </div>
      </section>

      {/* Geography & Cartography */}
      <section className="bg-[#F3EFE5] text-[#292722] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs tracking-[0.2em] uppercase text-[#7B8063]">
              Sense of Place
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#172820] leading-tight">
              Cold air, granite valleys, and living birch.
            </h2>
            <p className="text-[#292722]/85 leading-relaxed">
              The Sayan mountain system forms a dramatic natural frontier across southern Siberia, feeding the upper Yenisei River basin. Away from agricultural runoff and dense highways, silver birch groves endure winter temperatures plunging well below -30°C.
            </p>
            <p className="text-[#292722]/85 leading-relaxed">
              Because chaga absorbs and transforms compounds from its host birch tree over years of slow growth, clean forest geography is never an afterthought—it is the foundation of the botanical itself.
            </p>
          </div>

          <div className="lg:col-span-7 border border-[#292722]/15 overflow-hidden">
            <SayanMountainsMapSvg />
          </div>
        </div>
      </section>

      {/* Winter Forest & Stewardship */}
      <section className="bg-[#172820] py-20 sm:py-24 border-y border-[#A58B5E]/20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 min-h-[360px] border border-[#A58B5E]/25 overflow-hidden">
            <SafeEditorialImage
              src={MEDIA.winterBirch}
              alt="Misty snow-blanketed Siberian birch grove in deep winter"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A58B5E]">
              Ethical Wild-Harvesting
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl leading-tight">
              Gathered with restraint so the forest endures.
            </h2>
            <p className="text-[#D8CBB6]/85 leading-relaxed">
              Chaga cannot be rushed. Sayan harvesters work exclusively during colder seasons when snowpack opens trails through the taiga and trees rest in winter dormancy.
            </p>
            <p className="text-[#D8CBB6]/85 leading-relaxed">
              Rather than stripping an entire growth down to bare wood, a portion of each sclerotium remains anchored to the living birch trunk, allowing natural regeneration across future years.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Timeline */}
      <section className="bg-[#101B17] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A58B5E] mb-3">
              From Spore to Apothecary
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl">The Harvest Timeline</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ORIGIN_TIMELINE.map((step) => (
              <div
                key={step.phase}
                className="bg-[#172820]/55 border border-[#A58B5E]/20 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs text-[#A58B5E] block mb-3">
                    {step.phase}
                  </span>
                  <h3 className="font-serif text-2xl text-[#F3EFE5] mb-3">{step.title}</h3>
                  <p className="text-sm text-[#D8CBB6]/80 leading-relaxed">{step.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-[#F3EFE5]/10 flex flex-wrap items-center justify-between gap-6">
            <p className="font-serif text-2xl text-[#D8CBB6]">
              Explore formulations crafted from Sayan birch chaga.
            </p>
            <Link
              to="/shop"
              className="px-7 py-3.5 bg-[#A58B5E] text-[#101B17] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#D8CBB6] transition-colors inline-flex items-center gap-2"
            >
              Browse the Collection <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};
