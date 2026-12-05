import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ArchitecturalImage } from '@/components/ArchitecturalImage';
import { FaqAccordion } from '@/components/FaqAccordion';
import { ARTICLES } from '@/data/articles';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="pt-36 pb-24 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 text-center">
        <h1 className="font-serif text-4xl text-[#242421] mb-4">Article Not Found</h1>
        <Link to="/knowledge-centre" className="text-xs uppercase tracking-widest underline">
          Return to Knowledge Centre
        </Link>
      </div>
    );
  }

  const relatedArticles = ARTICLES.filter((a) =>
    article.relatedSlugs.includes(a.slug)
  );

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.excerpt,
      datePublished: article.publishedAt,
      author: {
        '@type': 'Organization',
        name: article.author,
      },
      publisher: {
        '@type': 'Organization',
        name: 'AURELIA SURFACES',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` },
        { '@type': 'ListItem', position: 2, name: 'Knowledge Centre', item: `${window.location.origin}/knowledge-centre` },
        { '@type': 'ListItem', position: 3, name: article.title, item: `${window.location.origin}/knowledge-centre/${article.slug}` },
      ],
    },
    ...(article.faqs.length > 0
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: article.faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
        ]
      : []),
  ];

  return (
    <>
      <SeoHead
        title={article.title}
        description={article.excerpt}
        ogType="article"
        structuredData={structuredData}
      />

      <article className="pt-32 pb-20 lg:pb-28 bg-[#F6F4EF]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12">
          <Breadcrumbs
            items={[
              { label: 'Knowledge Centre', to: '/knowledge-centre' },
              { label: article.category },
            ]}
          />

          <header className="max-w-3xl space-y-5 mb-10">
            <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68]">
              {article.category} · {article.readTime} · {article.publishedAt}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#242421] leading-[1.08]">
              {article.title}
            </h1>
            <p className="text-lg text-[#242421]/80 leading-relaxed">
              {article.excerpt}
            </p>
            <p className="text-xs text-[#AAA69E]">
              By {article.author}
            </p>
          </header>

          <div className="aspect-[16/9] overflow-hidden bg-[#E7E0D5] mb-12">
            <ArchitecturalImage
              src={article.featuredImage}
              alt={article.title}
              priority
              className="w-full h-full object-cover"
            />
          </div>

          {/* Editorial Body & Structured Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-10">
              {article.sections.map((sec, sIdx) => (
                <section key={sec.heading} className="space-y-4">
                  <h2 className="font-serif text-3xl text-[#242421]">
                    {sec.heading}
                  </h2>
                  {sec.subheading && (
                    <h3 className="text-sm uppercase tracking-[0.14em] text-[#A58B68] font-medium">
                      {sec.subheading}
                    </h3>
                  )}
                  {sec.paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className={`text-base text-[#242421]/85 leading-[1.8] ${
                        sIdx === 0 && pIdx === 0
                          ? 'first-letter:text-5xl first-letter:font-serif first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none'
                          : ''
                      }`}
                    >
                      {para}
                    </p>
                  ))}

                  {sec.bulletPoints && (
                    <ul className="space-y-2.5 pt-2 border-t border-[#E7E0D5]">
                      {sec.bulletPoints.map((bp) => (
                        <li
                          key={bp}
                          className="text-sm sm:text-base text-[#242421]/85 leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-[#A58B68]"
                        >
                          {bp}
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.comparisonRows && (
                    <div className="overflow-x-auto bg-white border border-[#E7E0D5] mt-4">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="border-b border-[#E7E0D5] bg-[#E7E0D5]/40 text-xs uppercase tracking-wider text-[#242421]/75">
                            <th className="py-3 px-4 font-medium">Criterion</th>
                            <th className="py-3 px-4 font-medium">Porcelain / Technical</th>
                            <th className="py-3 px-4 font-medium">Alternative / Context</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E7E0D5]">
                          {sec.comparisonRows.map((row) => (
                            <tr key={row.criterion}>
                              <td className="py-3.5 px-4 font-medium text-[#242421]">
                                {row.criterion}
                              </td>
                              <td className="py-3.5 px-4 text-[#242421]/80">
                                {row.primary}
                              </td>
                              <td className="py-3.5 px-4 text-[#242421]/75">
                                {row.secondary}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              ))}

              {/* Article FAQ Section */}
              {article.faqs.length > 0 && (
                <section className="pt-8 border-t border-[#E7E0D5]">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68] mb-2">
                    Quick Answers
                  </p>
                  <h2 className="font-serif text-3xl text-[#242421] mb-6">
                    Common Questions on This Topic
                  </h2>
                  <FaqAccordion items={article.faqs} />
                </section>
              )}
            </div>

            {/* Sidebar Margin Notes & Internal Links */}
            <aside className="lg:col-span-4 space-y-8">
              <div className="bg-white border border-[#E7E0D5] p-6 space-y-4">
                <p className="text-xs uppercase tracking-[0.15em] text-[#A58B68]">
                  Related Surface Collections
                </p>
                <p className="text-sm text-[#242421]/75 leading-relaxed">
                  Explore specified porcelain, ceramic, and slab finishes discussed in this technical brief.
                </p>
                <div className="flex flex-col gap-2 pt-1">
                  <Link
                    to="/products"
                    className="px-4 py-3 bg-[#242421] text-[#F6F4EF] text-center text-xs uppercase tracking-[0.14em] hover:bg-[#A58B68] transition-colors"
                  >
                    Browse Product Catalogue
                  </Link>
                  <Link
                    to="/trade"
                    className="px-4 py-3 border border-[#242421]/25 text-[#242421] text-center text-xs uppercase tracking-[0.14em] hover:border-[#242421] transition-colors"
                  >
                    Ask Technical Desk
                  </Link>
                </div>
              </div>

              {relatedArticles.length > 0 && (
                <div className="bg-[#E7E0D5]/45 border border-[#E7E0D5] p-6 space-y-4">
                  <p className="text-xs uppercase tracking-[0.15em] text-[#A58B68]">
                    Further Reading
                  </p>
                  <ul className="divide-y divide-[#E7E0D5]">
                    {relatedArticles.map((ra) => (
                      <li key={ra.id} className="py-3 first:pt-0 last:pb-0">
                        <Link
                          to={`/knowledge-centre/${ra.slug}`}
                          className="group block space-y-1"
                        >
                          <span className="text-[11px] uppercase tracking-wider text-[#242421]/60 block">
                            {ra.category}
                          </span>
                          <span className="font-serif text-lg text-[#242421] group-hover:text-[#A58B68] transition-colors block">
                            {ra.title}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>

          <div className="mt-14 pt-8 border-t border-[#E7E0D5] flex items-center justify-between">
            <Link
              to="/knowledge-centre"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#242421] hover:text-[#A58B68]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Knowledge Centre Guides</span>
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#242421] hover:text-[#A58B68]"
            >
              <span>Explore Surfaces</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
