import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ArchitecturalImage } from '@/components/ArchitecturalImage';
import { INSPIRATION_STORIES } from '@/data/brand';

const STORY_CATEGORIES = ['All', 'Architecture', 'Materiality', 'Kitchen & Bath', 'Hospitality', 'Trends'] as const;

export function InspirationPage() {
  const [category, setCategory] = useState<(typeof STORY_CATEGORIES)[number]>('All');

  const stories = useMemo(() => {
    if (category === 'All') return INSPIRATION_STORIES;
    return INSPIRATION_STORIES.filter((s) => s.category === category);
  }, [category]);

  return (
    <>
      <SeoHead
        title="Architectural Inspiration — Design Stories & Material Trends"
        description="A curated editorial publication exploring architectural spaces, book-matched porcelain volumes, travertine courtyards, and luxury bathroom materiality."
      />

      <div className="pt-32 pb-20 lg:pb-28 bg-[#F6F4EF] min-h-screen">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: 'Inspiration' }]} />

          <div className="max-w-3xl mb-12 space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#A58B68]">
              AURELIA Journal
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl text-[#242421] leading-[1.06]">
              Spaces Shaped by Stone, Light & Proportion
            </h1>
            <p className="text-base sm:text-lg text-[#242421]/75 leading-relaxed">
              Architectural essays and material studies examining how surface scale, mineral veining, and tactile finishes define contemporary interiors.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-2 pb-6 mb-12 border-b border-[#E7E0D5]">
            {STORY_CATEGORIES.map((cat) => (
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

          <div className="space-y-16">
            {stories.map((story, idx) => (
              <article
                key={story.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-[#E7E0D5] last:border-b-0"
              >
                <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[16/10] overflow-hidden bg-[#E7E0D5]">
                    <ArchitecturalImage
                      src={story.image}
                      alt={story.title}
                      priority={idx === 0}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className={`lg:col-span-5 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <p className="text-xs uppercase tracking-[0.15em] text-[#A58B68]">
                    {story.category} · {story.readTime}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#242421] leading-tight">
                    {story.title}
                  </h2>
                  <p className="font-serif italic text-lg text-[#242421]/80">
                    {story.subtitle}
                  </p>
                  <p className="text-sm sm:text-base text-[#242421]/75 leading-relaxed">
                    {story.excerpt}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-5">
                    <Link
                      to={`/collections/${story.linkedCollectionSlug}`}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-medium text-[#242421] border-b border-[#242421] pb-1 hover:text-[#A58B68] hover:border-[#A58B68] transition-colors"
                    >
                      <span>View Featured Collection</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to="/knowledge-centre"
                      className="text-xs uppercase tracking-[0.14em] text-[#242421]/65 hover:text-[#242421]"
                    >
                      Read Technical Guides
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
