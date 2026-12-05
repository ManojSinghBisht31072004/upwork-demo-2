import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ArchitecturalImage } from '@/components/ArchitecturalImage';
import { Reveal } from '@/components/Reveal';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About AURELIA SURFACES — Craftsmanship, Philosophy & Innovation"
        description="Explore the design philosophy, material engineering, quality standards, sustainability approach, and international architectural vision of AURELIA SURFACES."
      />

      <div className="pt-32 pb-20 lg:pb-28 bg-[#F6F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: 'About' }]} />

          <div className="max-w-4xl space-y-5 mb-14">
            <p className="text-xs uppercase tracking-[0.18em] text-[#A58B68]">
              Fictional Demonstration Brand Monograph
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl text-[#242421] leading-[1.06]">
              Surfaces That Define Spaces.
            </h1>
            <p className="text-lg text-[#242421]/80 leading-relaxed">
              AURELIA SURFACES is a conceptual luxury European architectural surfaces brand created to demonstrate international digital presentation, technical specification architecture, and editorial material storytelling.
            </p>
          </div>

          <div className="aspect-[16/8] overflow-hidden bg-[#E7E0D5] mb-20">
            <ArchitecturalImage
              src="/assets/aistudio/image_977ef0ad.png"
              alt="AURELIA SURFACES architectural atrium showcase"
              priority
              className="w-full h-full object-cover"
            />
          </div>

          {/* Vision, Mission & Design Philosophy */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20 border-b border-[#E7E0D5]">
            <Reveal className="lg:col-span-5 space-y-4">
              <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68]">
                01. Brand Story & Vision
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#242421]">
                Bridging Geological Heritage with Precision Engineering
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-7 space-y-5 text-base text-[#242421]/80 leading-relaxed">
              <p>
                Our design vision begins with how natural stone behaves under architectural daylight. Rather than replicating marble or travertine superficially, AURELIA surfaces are conceived to honor mineral depth, proportional veining, and tactile warmth while eliminating the structural vulnerabilities of porous quarried blocks.
              </p>
              <p>
                Our mission within this demonstration brand model is to empower architects, interior designers, developers, and international distributors with clear technical documentation, cohesive collections, and versatile formats from modular 30×90 cm wall ceramics to monumental 160×320 cm slabs.
              </p>
            </Reveal>
          </div>

          {/* Craftsmanship, Innovation, Quality & Sustainability */}
          <div className="py-20 grid grid-cols-1 md:grid-cols-2 gap-10 border-b border-[#E7E0D5]">
            <div className="bg-white border border-[#E7E0D5] p-8 space-y-3">
              <p className="text-xs uppercase tracking-[0.14em] text-[#A58B68]">
                02. Manufacturing Approach (Concept Overview)
              </p>
              <h3 className="font-serif text-2xl text-[#242421]">
                High-Tonnage Pressing & Vitrification
              </h3>
              <p className="text-sm text-[#242421]/75 leading-relaxed">
                Porcelain and vitrified bodies are conceptualized around dense mineral blends pressed at high compaction and fired above 1,200°C. Precision diamond rectification ensures uniform monocaliber dimensions for narrow 1.5 mm architectural joints.
              </p>
            </div>

            <div className="bg-white border border-[#E7E0D5] p-8 space-y-3">
              <p className="text-xs uppercase tracking-[0.14em] text-[#A58B68]">
                03. Product Innovation
              </p>
              <h3 className="font-serif text-2xl text-[#242421]">
                Synchronized Micro-Relief & Book-Matching
              </h3>
              <p className="text-sm text-[#242421]/75 leading-relaxed">
                Digital mineral glazing aligns subtle surface micro-textures directly with visual stone strata, delivering natural honed touch alongside R10–R11 slip performance across interior and exterior zones.
              </p>
            </div>

            <div className="bg-white border border-[#E7E0D5] p-8 space-y-3">
              <p className="text-xs uppercase tracking-[0.14em] text-[#A58B68]">
                04. Quality Standards
              </p>
              <h3 className="font-serif text-2xl text-[#242421]">
                Consistent Specification Benchmarks
              </h3>
              <p className="text-sm text-[#242421]/75 leading-relaxed">
                Every product datasheet in this prototype outlines clear benchmark targets aligned with ISO 10545 testing parameters (water absorption, flexural strength, chemical resistance, and frost stability) without claiming third-party factory audits.
              </p>
            </div>

            <div className="bg-white border border-[#E7E0D5] p-8 space-y-3">
              <p className="text-xs uppercase tracking-[0.14em] text-[#A58B68]">
                05. Sustainability Commitment
              </p>
              <h3 className="font-serif text-2xl text-[#242421]">
                Longevity & Inert Mineral Composition
              </h3>
              <p className="text-sm text-[#242421]/75 leading-relaxed">
                Ceramic and porcelain surfaces support circular architecture through decades-long service life, inert natural mineral raw materials, zero VOC emissions indoors, and compatibility with dry-laid 20 mm reusable terrace systems.
              </p>
            </div>
          </div>

          {/* International Vision CTA */}
          <div className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 aspect-[4/3] overflow-hidden bg-[#E7E0D5]">
              <ArchitecturalImage
                src="/assets/aistudio/image_8bd79b63.png"
                alt="International architectural surface installation"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68]">
                06. International Architectural Vision
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#242421]">
                Built for Global Specification & Multi-Market Export Readiness
              </h2>
              <p className="text-base text-[#242421]/75 leading-relaxed">
                This demonstration platform is structured with international market selectors, multilingual-ready UI architecture, and dedicated B2B inquiry flows for global architectural studios and regional distributors.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/trade"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#242421] text-[#F6F4EF] text-xs uppercase tracking-[0.14em] hover:bg-[#A58B68] transition-colors"
                >
                  <span>Explore Trade Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/collections"
                  className="px-6 py-3.5 border border-[#242421] text-xs uppercase tracking-[0.14em] text-[#242421] hover:bg-[#242421] hover:text-[#F6F4EF] transition-colors"
                >
                  View Collections
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
