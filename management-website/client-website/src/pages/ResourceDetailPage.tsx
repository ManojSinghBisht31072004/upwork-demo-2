import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { LightConsultationCta } from '../components/ConsultationCtaBand';
import { RESOURCE_ARTICLES } from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ResourceDetailPage() {
  const { slug } = useParams();
  const article = RESOURCE_ARTICLES.find((a) => a.slug === slug);

  useDocumentTitle(article ? article.title : 'Resource Not Found');

  if (!article) {
    return (
      <section className="max-w-[820px] mx-auto px-5 sm:px-8 py-24 text-center">
        <h1 className="font-display text-[32px] font-extrabold text-[#141C30]">
          Article not found
        </h1>
        <p className="mt-3 text-[15px] text-[#4E5970]">
          The resource you requested may have moved or been archived.
        </p>
        <Link
          to="/resources"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#1D2742] text-white text-[14px] font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to all resources
        </Link>
      </section>
    );
  }

  const related = RESOURCE_ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    3
  );

  return (
    <div>
      {/* Header */}
      <section className="bg-[#1D2742] text-white">
        <div className="max-w-[860px] mx-auto px-5 sm:px-8 py-14 lg:py-18">
          <Link
            to="/resources"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#A8C2AE] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            All resources
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2 text-[12px] font-semibold text-[#C8DACB]">
            <span className="uppercase tracking-[0.12em]">
              {article.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#C5CEE0] font-normal">
              {article.publishedDate}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#C5CEE0] font-normal">
              {article.readTime}
            </span>
          </div>

          <h1 className="mt-3 font-display text-[34px] sm:text-[42px] font-extrabold tracking-[-0.025em] leading-[1.12] text-white">
            {article.title}
          </h1>
          <p className="mt-4 text-[17px] text-[#C5CEE0] leading-relaxed">
            {article.excerpt}
          </p>
          <div className="mt-5 text-[13.5px] text-[#9AA8C7]">
            Written by <span className="text-white font-medium">{article.author}</span>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <article className="bg-white py-14 sm:py-18">
        <div className="max-w-[860px] mx-auto px-5 sm:px-8">
          <div className="rounded-xl overflow-hidden border border-[#E3E6EC] mb-10 bg-[#E9ECEF]">
            <img
              src={article.image}
              alt={article.title}
              className="w-full max-h-[340px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-[24px] font-extrabold text-[#141C30] tracking-[-0.015em]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[16px] leading-[1.75] text-[#323D54]"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 pl-1">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-[15px] leading-[1.65] text-[#323D54]"
                      >
                        <span
                          className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#4C6753] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-xl border border-[#556F5B]/60 bg-[#F4F7F5] p-6 sm:p-7">
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#4C6753]">
              Owner takeaway
            </div>
            <p className="mt-2 text-[15.5px] font-medium text-[#141C30] leading-relaxed">
              {article.takeaway}
            </p>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="bg-[#F4F5F7] py-16 border-t border-[#E3E6EC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-[24px] font-extrabold text-[#141C30]">
              More for hotel owners
            </h2>
            <Link
              to="/resources"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1D2742] hover:text-[#4B5CC4]"
            >
              All resources
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/resources/${item.slug}`}
                className="group rounded-xl bg-white border border-[#E3E6EC] hover:border-[#1D2742]/45 p-6 transition-all"
              >
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#4C6753]">
                  {item.categoryLabel}
                </div>
                <h3 className="mt-2 font-display text-[17px] font-bold text-[#141C30] group-hover:text-[#4B5CC4]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] text-[#4E5970]">
                  {item.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <LightConsultationCta
        title="Want to apply this to your hotel?"
        description="Start with a complimentary risk and benefits assessment with benchmarking. No cost and no obligation."
      />
    </div>
  );
}
