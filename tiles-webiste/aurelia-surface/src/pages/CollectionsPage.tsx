import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ArchitecturalImage } from '@/components/ArchitecturalImage';
import { COLLECTIONS } from '@/data/collections';
import { MaterialType } from '@/types';

const MATERIAL_FILTERS: ('All' | MaterialType)[] = [
  'All',
  'Marble Effect',
  'Large Format Slabs',
  'Natural Stone',
  'Vitrified',
  'Porcelain',
  'Ceramic',
];

export function CollectionsPage() {
  const [selectedMaterial, setSelectedMaterial] = useState<'All' | MaterialType>('All');

  const filteredCollections = useMemo(() => {
    if (selectedMaterial === 'All') return COLLECTIONS;
    return COLLECTIONS.filter((c) => c.materialCategory === selectedMaterial);
  }, [selectedMaterial]);

  return (
    <>
      <SeoHead
        title="Surface Collections — Marble, Travertine, Concrete & Onyx Series"
        description="Explore all 9 architectural tile and slab collections from AURELIA SURFACES across Calacatta, Statuario, Travertine, Pietra, Concrete, Onyx, Terrazzo, Wood Essence, and Minimal Stone."
      />

      <div className="pt-32 pb-20 lg:pb-28 bg-[#F6F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: 'Collections' }]} />

          <div className="max-w-3xl mb-12 space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#A58B68]">
              Architectural Series
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl text-[#242421] leading-[1.06]">
              Collections Crafted for Spatial Continuity
            </h1>
            <p className="text-base sm:text-lg text-[#242421]/75 leading-relaxed">
              Nine distinct surface families engineered across porcelain, vitrified bodies, glazed ceramic walls, and monumental architectural slabs.
            </p>
          </div>

          {/* Interactive Material Category Filter Controls */}
          <div className="flex flex-wrap items-center gap-2 pb-10 border-b border-[#E7E0D5] mb-14">
            {MATERIAL_FILTERS.map((filter) => {
              const active = selectedMaterial === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedMaterial(filter)}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.13em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#242421] text-[#F6F4EF] border-[#242421]'
                      : 'bg-white text-[#242421]/80 border-[#E7E0D5] hover:border-[#A58B68]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
            <span className="ml-auto text-xs font-mono text-[#242421]/60 tabular-nums">
              {filteredCollections.length} Collections
            </span>
          </div>

          {/* Editorial Alternating Image-Led Collection Rows */}
          <div className="space-y-16 lg:space-y-24">
            {filteredCollections.map((col, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <article
                  key={col.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 border-b border-[#E7E0D5] last:border-b-0 last:pb-0"
                >
                  <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
                    <Link
                      to={`/collections/${col.slug}`}
                      className="group block relative aspect-[16/10] overflow-hidden bg-[#E7E0D5]"
                    >
                      <ArchitecturalImage
                        src={col.heroImage}
                        alt={col.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      {col.secondaryImage !== col.heroImage && (
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                          <ArchitecturalImage
                            src={col.secondaryImage}
                            alt={`${col.name} detail view`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                    </Link>
                  </div>

                  <div className={`lg:col-span-5 space-y-5 ${reverse ? 'lg:order-1' : ''}`}>
                    <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68]">
                      0{idx + 1}. {col.materialCategory}
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-[#242421]">
                      <Link
                        to={`/collections/${col.slug}`}
                        className="hover:text-[#A58B68] transition-colors"
                      >
                        {col.name}
                      </Link>
                    </h2>
                    <p className="font-serif italic text-lg text-[#242421]/80">
                      {col.subtitle}
                    </p>
                    <p className="text-sm sm:text-base text-[#242421]/75 leading-relaxed">
                      {col.description}
                    </p>

                    <div className="pt-2 space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] uppercase tracking-wider text-[#AAA69E] mr-2">
                          Tonal Palette
                        </span>
                        {col.paletteSwatches.map((hex) => (
                          <span
                            key={hex}
                            className="w-5 h-5 border border-[#242421]/15"
                            style={{ backgroundColor: hex }}
                            title={hex}
                          />
                        ))}
                      </div>
                      <p className="text-xs font-mono text-[#242421]/70">
                        Key Formats: {col.keyFormats.join(' · ')}
                      </p>
                    </div>

                    <div className="pt-3">
                      <Link
                        to={`/collections/${col.slug}`}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#242421] text-[#F6F4EF] text-xs uppercase tracking-[0.15em] font-medium hover:bg-[#A58B68] transition-colors"
                      >
                        <span>Explore Collection</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
