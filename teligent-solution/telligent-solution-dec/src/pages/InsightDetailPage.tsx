import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { getArticleBySlug, INSIGHTS_ARTICLES } from '@/src/data/insights';
import { SERVICES } from '@/src/data/services';
import { useDocumentTitle } from '@/src/utils/seo';
import ImageWithFallback from '@/src/components/ImageWithFallback';
import NotFoundPage from './NotFoundPage';

export default function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  useDocumentTitle(
    article ? article.title : 'Insight Not Found',
    article ? article.excerpt : 'Telligent Solutions Insights'
  );

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedServices = SERVICES.filter((service) =>
    article.relatedServicePaths.includes(service.path)
  );
  const moreArticles = INSIGHTS_ARTICLES.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#092B50] text-white py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-300 mb-6">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <Link to="/insights" className="hover:text-white transition-colors">
              Insights
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-white font-medium truncate">{article.category}</span>
          </nav>

          <div className="text-sm text-slate-200 mb-3">
            <span className="font-semibold text-[#F4729B]">{article.category}</span>
            <span aria-hidden="true"> · </span>
            <span>{article.dateLabel}</span>
            <span aria-hidden="true"> · </span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-white mb-5">
            {article.title}
          </h1>

          <div className="text-sm text-slate-200">
            By <strong className="text-white font-semibold">{article.author.name}</strong> ·{' '}
            <span>{article.author.role}</span>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 mb-10 shadow-sm">
            <ImageWithFallback
              src={article.image}
              alt={article.imageAlt}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-6 text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl">
            <p className="text-lg sm:text-xl font-medium text-[#092B50] leading-relaxed">
              {article.excerpt}
            </p>

            {article.content.map((block, index) => {
              if (block.type === 'heading' && block.text) {
                return (
                  <h2
                    key={index}
                    className="text-2xl font-bold text-[#092B50] pt-4 tracking-tight"
                  >
                    {block.text}
                  </h2>
                );
              }
              if (block.type === 'list' && block.items) {
                return (
                  <ul key={index} className="space-y-3 pl-5 list-disc marker:text-[#A30D45]">
                    {block.items.map((item, idx) => (
                      <li key={idx} className="text-base text-slate-700 leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={index} className="text-base sm:text-lg text-slate-700 leading-relaxed">
                  {block.text}
                </p>
              );
            })}
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#092B50] hover:text-[#A30D45]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to all Insights</span>
            </Link>
          </div>
        </div>
      </article>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-12 lg:py-16 bg-[#F4F6F9] border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#092B50] mb-6">Related services</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((service) => (
                <Link
                  key={service.id}
                  to={service.path}
                  className="group bg-white rounded-xl p-6 border border-slate-200 hover:border-[#A30D45]/50 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#A30D45] mb-1.5">
                      {service.pillarLabel}
                    </div>
                    <h3 className="text-lg font-bold text-[#092B50] group-hover:text-[#A30D45] transition-colors mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {service.heroSummary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A30D45]">
                    <span>Explore Service</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* More Insights */}
      <section className="py-12 lg:py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-[#092B50]">More from Insights</h2>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A30D45] hover:text-[#870A38]"
            >
              <span>Discuss this topic with us</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {moreArticles.map((item) => (
              <Link
                key={item.id}
                to={`/insights/${item.slug}`}
                className="group flex flex-col sm:flex-row gap-5 p-4 rounded-xl border border-slate-200 hover:border-[#A30D45]/50 transition-colors"
              >
                <div className="sm:w-44 aspect-[16/10] sm:aspect-auto rounded-lg overflow-hidden shrink-0 bg-slate-100">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <div className="text-xs text-slate-500 mb-1">
                    {item.category} · {item.dateLabel}
                  </div>
                  <h3 className="text-base font-bold text-[#092B50] group-hover:text-[#A30D45] transition-colors mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2">{item.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
