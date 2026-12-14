import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { getArticleBySlug, JOURNAL_ARTICLES } from '../data/journal';
import { PRODUCTS } from '../data/products';
import { SafeEditorialImage } from '../components/ProductVesselVisual';
import { ProductCard } from '../components/ProductCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

export const JournalArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!article) {
    return (
      <main className="bg-[#F3EFE5] text-[#292722] min-h-[70vh] flex items-center justify-center px-6 py-24">
        <div className="text-center max-w-md">
          <h1 className="font-serif text-4xl text-[#172820] mb-3">Essay Not Found</h1>
          <Link
            to="/journal"
            className="inline-block px-6 py-3 bg-[#172820] text-[#F3EFE5] text-xs tracking-[0.16em] uppercase"
          >
            Back to Journal
          </Link>
        </div>
      </main>
    );
  }

  const relatedProducts = PRODUCTS.filter((p) => article.relatedProductSlugs.includes(p.slug));
  const relatedArticles = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    author: {
      '@type': 'Organization',
      name: article.authorPlaceholder,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Sayan Chaga',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Journal', item: `${window.location.origin}/journal` },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: `${window.location.origin}/journal/${article.slug}`,
      },
    ],
  };

  return (
    <main className="bg-[#F3EFE5] text-[#292722] pb-20">
      <SeoHead
        title={`${article.title} | Sayan Chaga Journal`}
        description={article.excerpt}
        canonicalPath={`/journal/${article.slug}`}
        schemas={[articleSchema, breadcrumbSchema]}
      />

      {/* Article Hero */}
      <header className="bg-[#101B17] text-[#F3EFE5] pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="max-w-5xl mx-auto px-6 sm:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Journal', to: '/journal' },
              { label: article.title },
            ]}
          />
          <p className="text-xs tracking-[0.16em] uppercase text-[#A58B5E]">
            {article.category} · {article.readingTime}
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl leading-[1.06] mt-3">
            {article.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#D8CBB6]/85 leading-relaxed max-w-3xl">
            {article.excerpt}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[#D8CBB6]/65">
            <span>Author Placeholder: {article.authorPlaceholder}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedPlaceholder}</span>
          </div>

          <div className="mt-10 aspect-[16/9] border border-[#A58B5E]/25 overflow-hidden">
            <SafeEditorialImage
              src={article.heroImage}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Body + TOC */}
      <div className="max-w-5xl mx-auto px-6 sm:px-8 pt-14 grid lg:grid-cols-12 gap-12">
        {/* Sticky Table of Contents */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24 border border-[#292722]/15 bg-white/60 p-6 space-y-5">
            <p className="text-xs tracking-[0.16em] uppercase text-[#7B8063]">
              Table of Contents
            </p>
            <nav aria-label="Article sections">
              <ol className="space-y-2.5 text-sm text-[#172820]">
                {article.sections.map((sec, idx) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="hover:text-[#A58B5E] transition-colors flex gap-2"
                    >
                      <span className="font-mono text-xs text-[#7B8063] mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{sec.heading}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#article-faq" className="hover:text-[#A58B5E] transition-colors flex gap-2">
                    <span className="font-mono text-xs text-[#7B8063] mt-0.5">0{article.sections.length + 1}</span>
                    <span>Helpful Questions</span>
                  </a>
                </li>
                <li>
                  <a href="#article-sources" className="hover:text-[#A58B5E] transition-colors flex gap-2">
                    <span className="font-mono text-xs text-[#7B8063] mt-0.5">0{article.sections.length + 2}</span>
                    <span>Sources &amp; References</span>
                  </a>
                </li>
              </ol>
            </nav>
          </div>
        </aside>

        {/* Article Content */}
        <article className="lg:col-span-8 space-y-10">
          {/* Key Takeaways */}
          <section className="border border-[#292722]/15 bg-white/75 p-7">
            <h2 className="font-serif text-2xl text-[#172820] mb-4">Key Takeaways</h2>
            <ul className="space-y-2.5 text-sm text-[#292722]/85 leading-relaxed list-disc pl-5">
              {article.keyTakeaways.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>

          {/* Sections */}
          {article.sections.map((section) => (
            <section key={section.id} id={section.id} className="space-y-4 scroll-mt-24">
              <h2 className="font-serif text-3xl text-[#172820]">{section.heading}</h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-[15px] sm:text-base text-[#292722]/85 leading-relaxed">
                  {p}
                </p>
              ))}
              {section.subheadings && (
                <div className="grid sm:grid-cols-2 gap-5 pt-3">
                  {section.subheadings.map((sub) => (
                    <div key={sub.title} className="border border-[#292722]/15 bg-white/60 p-5">
                      <h3 className="font-serif text-xl text-[#172820] mb-2">{sub.title}</h3>
                      <p className="text-sm text-[#292722]/80 leading-relaxed">{sub.body}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}

          {/* Article FAQs */}
          <section id="article-faq" className="pt-4 scroll-mt-24">
            <h2 className="font-serif text-3xl text-[#172820] mb-5">Helpful FAQs</h2>
            <div className="divide-y divide-[#292722]/15 border-y border-[#292722]/15">
              {article.faqs.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      aria-expanded={open}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="font-serif text-xl text-[#172820]">{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#7B8063] shrink-0 transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <p className="pb-4 text-sm text-[#292722]/80 leading-relaxed">{faq.answer}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Sources */}
          <section id="article-sources" className="pt-4 border-t border-[#292722]/15 scroll-mt-24">
            <h2 className="font-serif text-2xl text-[#172820] mb-3">Sources &amp; References</h2>
            <ol className="space-y-2 text-xs text-[#292722]/70 list-decimal pl-5 leading-relaxed">
              {article.sources.map((src) => (
                <li key={src}>{src}</li>
              ))}
            </ol>
          </section>
        </article>
      </div>

      {/* Relevant Products & Related Essays */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mt-20 pt-14 border-t border-[#292722]/15 space-y-14">
        {relatedProducts.length > 0 && (
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#7B8063] mb-2">
              Referenced Formulations
            </p>
            <h2 className="font-serif text-3xl text-[#172820] mb-8">Related Sayan Products</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} surface="light" />
              ))}
            </div>
          </div>
        )}

        <div>
          <h2 className="font-serif text-3xl text-[#172820] mb-6">Continue Reading</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                to={`/journal/${rel.slug}`}
                className="border border-[#292722]/15 bg-white/65 p-6 flex items-center justify-between gap-4 group hover:border-[#172820]"
              >
                <div>
                  <p className="text-xs text-[#7B8063] uppercase tracking-[0.12em]">
                    {rel.category} · {rel.readingTime}
                  </p>
                  <h3 className="font-serif text-2xl text-[#172820] mt-1 group-hover:text-[#A58B5E] transition-colors">
                    {rel.title}
                  </h3>
                </div>
                <ArrowRight className="w-4 h-4 text-[#172820] shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
