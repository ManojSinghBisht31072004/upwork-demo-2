import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, Clock, X } from 'lucide-react';
import { PROJECTS_DATA, PROJECT_CATEGORIES } from '@/data/projects';
import type { ProjectCaseStudy } from '@/types';
import { useSEO } from '@/hooks/useSEO';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { SampleNotice } from '@/components/SampleNotice';
import { CTABanner } from '@/components/CTABanner';

export function ProjectsPage() {
  useSEO({
    title: 'Projects & Case Studies',
    description:
      'Review sample commercial project case studies from NEXORA GROUP illustrating project management, technical services, consulting, and turnkey delivery.',
    path: '/projects',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<string>('All Projects');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  useEffect(() => {
    const projectId = searchParams.get('project');
    if (projectId) {
      const found = PROJECTS_DATA.find((item) => item.id === projectId);
      if (found) {
        setSelectedProject(found);
      }
    }
  }, [searchParams]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && selectedProject) {
        closeModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const openProject = (project: ProjectCaseStudy) => {
    setSelectedProject(project);
    setSearchParams({ project: project.id }, { replace: true });
  };

  const closeModal = () => {
    setSelectedProject(null);
    if (searchParams.has('project')) {
      searchParams.delete('project');
      setSearchParams(searchParams, { replace: true });
    }
  };

  const filteredProjects =
    activeCategory === 'All Projects'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === activeCategory);

  return (
    <div className="pt-16 lg:pt-20">
      {/* Header */}
      <section className="bg-navy-950 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'Projects & Case Studies' }]}
            variant="light"
          />
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-steel-300 mb-3">
              Projects &amp; Case Studies
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              Turning Ideas Into Landmark Commercial Projects
            </h1>
            <p className="mt-5 text-lg text-slate-300 leading-relaxed">
              Structured sample case studies demonstrating scope management, technical problem
              solving, and measurable handover outcomes across multiple sectors.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Filter & Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SampleNotice
            className="mb-8"
            text="Demonstration Portfolio: All projects listed on this page are clearly marked sample case studies. Customize titles, client types, scopes, and outcomes in src/data/projects.ts with real, client-approved project records."
          />

          {/* Interactive Category Filter Control */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-slate-200">
            <div
              role="tablist"
              aria-label="Filter case studies by service category"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                      isSelected
                        ? 'bg-white text-navy-900 shadow-xs'
                        : 'text-slate-600 hover:text-navy-900'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <p className="text-sm text-slate-500 tabular-nums">
              Showing {filteredProjects.length} of {PROJECTS_DATA.length} sample case studies
            </p>
          </div>

          {/* Case Study Cards */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-navy-700/40 hover:shadow-md transition-all"
              >
                <div>
                  <div className="h-64 overflow-hidden bg-slate-100">
                    <ResponsiveImage
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-medium text-slate-500">
                      <span className="text-steel-600 font-semibold">Demonstration Sample</span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{project.category}</span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{project.sector}</span>
                    </p>

                    <h2 className="mt-2.5 font-display text-2xl font-bold text-navy-900">
                      {project.title}
                    </h2>

                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                        {project.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                        {project.duration}
                      </span>
                    </div>

                    <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {project.overview}
                    </p>

                    <div className="mt-5 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                      <div>
                        <p className="font-semibold text-navy-900 mb-1">Client Type</p>
                        <p className="text-slate-600">{project.clientType}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-navy-900 mb-1">Key Outcome</p>
                        <p className="text-slate-600">{project.outcomes[0]}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-7 pb-7 pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => openProject(project)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors whitespace-nowrap"
                  >
                    <span>Inspect Full Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <Link
                    to={`/services/${project.serviceSlug}`}
                    className="text-xs font-semibold text-slate-600 hover:text-navy-900 transition-colors"
                  >
                    Related Service: {project.category}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 bg-navy-950/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={closeModal}
        >
          <div
            className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
              <p className="text-xs font-semibold text-steel-600">
                Sample Case Study · {selectedProject.category} · {selectedProject.sector}
              </p>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close case study details"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-navy-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              <div className="rounded-xl overflow-hidden h-64 sm:h-72 border border-slate-200">
                <ResponsiveImage
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h2
                  id="case-study-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-navy-900"
                >
                  {selectedProject.title}
                </h2>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600">
                  <span>
                    <strong className="text-navy-900">Client:</strong> {selectedProject.clientType}
                  </span>
                  <span>
                    <strong className="text-navy-900">Location:</strong> {selectedProject.location}
                  </span>
                  <span>
                    <strong className="text-navy-900">Duration:</strong> {selectedProject.duration}
                  </span>
                </div>
                <p className="mt-4 text-base text-slate-600 leading-relaxed">
                  {selectedProject.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-xl bg-surface-50 border border-slate-200">
                  <h3 className="font-display text-base font-bold text-navy-900 mb-2">
                    Project Challenge
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-surface-50 border border-slate-200">
                  <h3 className="font-display text-base font-bold text-navy-900 mb-2">
                    NEXORA Solution
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-display text-base font-bold text-navy-900 mb-3">
                    Scope of Work
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {selectedProject.scopeOfWork.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-steel-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-base font-bold text-navy-900 mb-3">
                    Sample Outcomes
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {selectedProject.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  Demonstration case study — replace with client-verified portfolio metrics before
                  publication.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={`/contact?type=project&service=${encodeURIComponent(selectedProject.category)}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors whitespace-nowrap"
                  >
                    <span>Discuss a Similar Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2.5 rounded-full border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <CTABanner
        title="Planning a Commercial or Infrastructure Initiative?"
        description="Speak with our team to review delivery structures, scoping requirements, and commercial timelines."
        primaryLabel="Discuss Your Project"
        primaryTo="/contact?type=project"
        secondaryLabel="Tender & Procurement"
        secondaryTo="/tender-procurement"
      />
    </div>
  );
}
