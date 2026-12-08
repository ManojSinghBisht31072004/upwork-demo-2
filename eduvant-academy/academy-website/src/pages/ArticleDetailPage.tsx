import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { usePageMeta } from '@/src/hooks/usePageMeta';
import { BLOG_ARTICLES } from '@/src/data/blog';
import { useCounselling } from '@/src/components/Layout';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openCounselling } = useCounselling();
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  usePageMeta({
    title: article
      ? `${article.title} – Eduvant Academy`
      : 'Article Not Found – Eduvant Academy',
    description: article
      ? article.excerpt
      : 'Educational preparation guides and resources at Eduvant Academy.',
  });

  if (!article) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-3xl font-semibold text-[#0F2342]">
          Article Not Found
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          The requested resource could not be located.
        </p>
        <Link
          to="/blog"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#0F2342] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#18335E]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Resources</span>
        </Link>
      </section>
    );
  }

  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <article className="bg-[#FAF9F6] py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2342] hover:text-[#9A742B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All Educational Resources</span>
        </Link>

        <header className="mt-6 border-b border-[#E4E0D8] pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-[#9A742B]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#0F2342] [text-wrap:balance] sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {article.excerpt}
          </p>

          <p className="mt-4 text-xs text-slate-500">
            By <span className="font-semibold text-[#0F2342]">{article.author}</span> · {article.authorRole}
          </p>
        </header>

        {/* Key Takeaways Box */}
        <div className="mt-8 rounded-lg border border-[#E4E0D8] bg-white p-6">
          <p className="text-xs font-semibold tracking-widest text-[#9A742B] uppercase">
            Key Takeaways
          </p>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {article.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9A742B]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Body Sections (65-75ch reading measure) */}
        <div className="mt-10 space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-2xl font-semibold text-[#0F2342]">
                {section.heading}
              </h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="text-base leading-[1.75] text-slate-700">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        {/* Counselling Callout */}
        <div className="mt-12 rounded-lg border border-[#E4E0D8] bg-[#0F2342] p-8 text-white">
          <h3 className="font-display text-2xl font-semibold">
            Need a Personalised Study Plan?
          </h3>
          <p className="mt-2 text-sm text-slate-300">
            Speak with an Eduvant Academy mentor to build a structured preparation timeline around your school or college schedule.
          </p>
          <button
            type="button"
            onClick={() => openCounselling()}
            className="mt-5 rounded-md bg-[#C59B43] px-5 py-2.5 text-sm font-semibold text-[#09162B] hover:bg-[#D5AE5A]"
          >
            Book Counselling Session
          </button>
        </div>

        {/* Related Articles */}
        <div className="mt-12 border-t border-[#E4E0D8] pt-10">
          <h3 className="font-display text-xl font-semibold text-[#0F2342]">
            Continue Reading
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="group rounded-lg border border-[#E4E0D8] bg-white p-5 transition-colors hover:border-[#B68D40]"
              >
                <p className="text-xs font-semibold text-[#9A742B]">{item.category}</p>
                <p className="mt-1.5 font-display text-lg font-semibold text-[#0F2342] group-hover:underline">
                  {item.title}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2342]">
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
