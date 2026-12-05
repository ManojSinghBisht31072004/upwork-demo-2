import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ArchitecturalImage } from '@/components/ArchitecturalImage';
import { ProductCard } from '@/components/ProductCard';
import { PROJECTS } from '@/data/projects';
import { PRODUCTS } from '@/data/products';
import { COLLECTIONS } from '@/data/collections';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="pt-36 pb-24 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 text-center">
        <h1 className="font-serif text-4xl text-[#242421] mb-4">Project Not Found</h1>
        <Link to="/projects" className="text-xs uppercase tracking-widest underline">
          Return to Projects Portfolio
        </Link>
      </div>
    );
  }

  const usedProducts = PRODUCTS.filter((p) => project.productSlugs.includes(p.slug));
  const usedCollections = COLLECTIONS.filter((c) =>
    project.collectionSlugs.includes(c.slug)
  );

  return (
    <>
      <SeoHead
        title={`${project.title} — ${project.category} Project`}
        description={project.summary}
      />

      <div className="pt-32 pb-20 lg:pb-28 bg-[#F6F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Breadcrumbs
            items={[
              { label: 'Projects', to: '/projects' },
              { label: project.title },
            ]}
          />

          <div className="max-w-4xl space-y-4 mb-10">
            <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68]">
              {project.category} · {project.year} · {project.areaSqm}
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl text-[#242421] leading-tight">
              {project.title}
            </h1>
            <p className="text-sm text-[#242421]/70">
              {project.location} · Architect: {project.architecturalFirm}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
            <div className="lg:col-span-8 aspect-[16/10] bg-[#E7E0D5] overflow-hidden">
              <ArchitecturalImage
                src={project.heroImage}
                alt={project.title}
                priority
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-4 aspect-[4/3] lg:aspect-auto bg-[#E7E0D5] overflow-hidden">
              <ArchitecturalImage
                src={project.secondaryImage}
                alt={`${project.title} surface detail`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#E7E0D5]">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-serif text-3xl text-[#242421]">
                Architectural Context & Material Specification
              </h2>
              <p className="text-base text-[#242421]/80 leading-relaxed">
                {project.summary}
              </p>
              <p className="text-base text-[#242421]/75 leading-relaxed">
                {project.narrative}
              </p>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#E7E0D5] p-6 sm:p-8 space-y-5">
              <p className="text-xs uppercase tracking-[0.15em] text-[#A58B68]">
                Related Collections Specified
              </p>
              <ul className="divide-y divide-[#E7E0D5]">
                {usedCollections.map((col) => (
                  <li key={col.id} className="py-3 flex items-center justify-between">
                    <Link
                      to={`/collections/${col.slug}`}
                      className="font-serif text-xl text-[#242421] hover:text-[#A58B68]"
                    >
                      {col.name}
                    </Link>
                    <span className="text-xs text-[#AAA69E]">{col.materialCategory}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {usedProducts.length > 0 && (
            <section className="pt-14">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-serif text-3xl text-[#242421]">
                  Surfaces Used in This Project
                </h2>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#242421]/75 hover:text-[#242421]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>All Projects</span>
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {usedProducts.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
