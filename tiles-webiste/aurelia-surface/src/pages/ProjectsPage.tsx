import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ArchitecturalImage } from '@/components/ArchitecturalImage';
import { PROJECTS } from '@/data/projects';
import { ProjectCategory } from '@/types';

const PROJECT_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Residential',
  'Commercial',
  'Hospitality',
  'Retail',
  'Office',
  'Luxury Villas',
];

export function ProjectsPage() {
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');

  const projects = useMemo(() => {
    if (category === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  return (
    <>
      <SeoHead
        title="Architectural Projects Portfolio — Residential, Hospitality & Commercial"
        description="Explore demonstration architectural projects showcasing AURELIA SURFACES porcelain slabs, travertine pavers, and vitrified stone across villas, hotels, offices, and retail."
      />

      <div className="pt-32 pb-20 lg:pb-28 bg-[#F6F4EF] min-h-screen">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: 'Projects' }]} />

          <div className="max-w-3xl mb-12 space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#A58B68]">
              Demonstration Spatial Monograph
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl text-[#242421] leading-[1.06]">
              Architectural Projects
            </h1>
            <p className="text-base sm:text-lg text-[#242421]/75 leading-relaxed">
              Illustrative case studies demonstrating how large-format slabs, honed travertine, and vitrified stone perform across private villas, hospitality lobbies, and commercial environments.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pb-6 mb-12 border-b border-[#E7E0D5]">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#242421] text-[#F6F4EF] border-[#242421]'
                    : 'bg-white text-[#242421]/80 border-[#E7E0D5] hover:border-[#A58B68]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            {projects.map((proj) => (
              <Link
                key={proj.id}
                to={`/projects/${proj.slug}`}
                className="group block bg-white border border-[#E7E0D5] hover:border-[#A58B68] transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#E7E0D5]">
                  <ArchitecturalImage
                    src={proj.heroImage}
                    alt={`${proj.title} — ${proj.category}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-3">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-[#A58B68]">
                    <span>{proj.category} · {proj.year}</span>
                    <span className="font-mono tabular-nums text-[#242421]/65">{proj.areaSqm}</span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="font-serif text-3xl text-[#242421] group-hover:text-[#A58B68] transition-colors">
                      {proj.title}
                    </h2>
                    <ArrowUpRight className="w-5 h-5 text-[#AAA69E] group-hover:text-[#A58B68] shrink-0 mt-1" />
                  </div>
                  <p className="text-xs text-[#AAA69E]">{proj.location}</p>
                  <p className="text-sm text-[#242421]/75 leading-relaxed">
                    {proj.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
