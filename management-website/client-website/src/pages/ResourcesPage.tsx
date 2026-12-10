import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { RESOURCE_ARTICLES } from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const CATEGORIES = [
  'All',
  'Guides',
  'Revenue',
  'Asset',
  'Risk',
  'Operations',
  'Technology',
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

export function ResourcesPage() {
  useDocumentTitle('Resources');
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeError, setSubscribeError] = useState('');

  const filteredArticles =
    selectedCategory === 'All'
      ? RESOURCE_ARTICLES
      : RESOURCE_ARTICLES.filter(
          (article) => article.category === selectedCategory
        );

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setSubscribeError('Please enter a valid email address.');
      return;
    }
    setSubscribeError('');
    setSubscribed(true);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1D2742] text-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
            Resources
          </div>
          <h1 className="mt-3 font-display text-[36px] sm:text-[46px] lg:text-[50px] font-extrabold tracking-[-0.025em] leading-[1.09] text-white max-w-3xl">
            Practical thinking for hotel owners.
          </h1>
          <p className="mt-5 text-[16px] leading-[1.65] text-[#C5CEE0] max-w-2xl">
            Guides and articles on costs, revenue, risk and capital decisions,
            written by the people who run our hotels.
          </p>
        </div>
      </section>

      {/* Filter Bar & Articles Grid */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div
            role="tablist"
            aria-label="Filter resources by topic"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-[13.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#1D2742] text-white'
                      : 'bg-white border border-[#D8DDE6] text-[#4E5970] hover:border-[#1D2742] hover:text-[#141C30]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <Link
                key={article.slug}
                to={`/resources/${article.slug}`}
                className="group rounded-xl border border-[#E3E6EC] hover:border-[#1D2742]/45 bg-white overflow-hidden flex flex-col transition-all"
              >
                <div className="aspect-[16/10] bg-[#E9ECEF] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#4C6753]">
                      <span>{article.categoryLabel}</span>
                      <span aria-hidden="true" className="text-[#B8C1D1]">
                        ·
                      </span>
                      <span className="font-medium text-[#6C778E] normal-case tracking-normal">
                        {article.readTime}
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-[19px] font-bold text-[#141C30] group-hover:text-[#4B5CC4] transition-colors leading-snug">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#4E5970]">
                      {article.excerpt}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Band */}
      <section className="bg-[#2A365A] text-white py-16">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-lg">
            <h2 className="font-display text-[28px] sm:text-[32px] font-extrabold tracking-[-0.02em] text-white">
              Get owner updates by email.
            </h2>
            <p className="mt-2 text-[15px] text-[#CBD4E6]">
              One short email a month on costs, revenue and risk. No spam.
            </p>
          </div>

          <div className="w-full lg:w-auto lg:min-w-[440px]">
            {subscribed ? (
              <div className="flex items-center gap-2.5 rounded-lg bg-[#1D2742] border border-[#A8C2AE]/45 px-5 py-3.5 text-[14px] text-[#C8DACB]">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>
                  Subscribed. Monthly owner notes will be sent to{' '}
                  <strong className="text-white">{email}</strong>.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                noValidate
                className="flex flex-col sm:flex-row gap-3"
              >
                <div className="flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Your email
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    className="w-full rounded-md bg-[#1F2A47] border border-white/18 px-4 py-3 text-[14.5px] text-white placeholder:text-[#8E9BB8] focus:outline-none focus:border-[#A8C2AE]"
                  />
                  {subscribeError && (
                    <p className="mt-1.5 text-[12.5px] text-amber-300" role="alert">
                      {subscribeError}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-md bg-[#4B5CC4] hover:bg-[#3D4DB0] text-white text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
