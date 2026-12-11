import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Handshake,
  Laptop,
  Lightbulb,
  Mail,
  Settings,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useDocumentTitle } from '@/src/utils/seo';
import { INSIGHTS_ARTICLES } from '@/src/data/insights';
import { WORKING_APPROACH_STEPS } from '@/src/data/company';
import ImageWithFallback from '@/src/components/ImageWithFallback';

const PILLAR_CARDS = [
  {
    title: 'People',
    description: 'Build capability, strengthen culture and unlock potential.',
    cta: 'Discover People',
    path: '/people',
    icon: Users,
  },
  {
    title: 'Process',
    description: 'Improve efficiency, ensure compliance and drive performance.',
    cta: 'Discover Process',
    path: '/process',
    icon: Settings,
  },
  {
    title: 'Technology',
    description: 'Adopt and optimise the right solutions for your business.',
    cta: 'Discover Technology',
    path: '/technology',
    icon: Laptop,
  },
];

const TRUST_STRENGTHS = [
  { label: 'Trusted Partner', icon: Handshake },
  { label: 'Proven Impact', icon: TrendingUp },
  { label: 'Industry Experience', icon: Users },
  { label: 'Innovative Solutions', icon: Lightbulb },
];

export default function HomePage() {
  useDocumentTitle(
    'Telligent Solutions | Workforce Transformation. Made Simple.',
    'A consultancy-led partner in Ireland helping organisations develop their people, streamline processes and embrace the right technology.'
  );

  const latestInsights = INSIGHTS_ARTICLES.slice(0, 3);

  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <section className="relative bg-[#092B50] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-y-0 right-0 w-full lg:w-[68%]">
            <ImageWithFallback
              src="/images/construction-team.png"
              alt="Engineering and construction team wearing high-visibility vests and hardhats on site"
              loading="eager"
              className="w-full h-full object-cover object-top lg:object-center"
            />
          </div>
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#092B50] via-[#092B50]/92 lg:via-[#092B50]/78 to-[#092B50]/35"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#092B50]/85 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-28 lg:pt-24 lg:pb-36">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.06] text-white mb-5">
              Workforce
              <br />
              Transformation.
              <br />
              <span className="text-[#D92662]">Made Simple.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-100 leading-relaxed mb-8 max-w-lg">
              A consultancy-led partner helping organisations develop their people, streamline
              processes and embrace the right technology.
            </p>

            <a
              href="#service-pillars"
              className="inline-flex items-center gap-2.5 bg-[#A30D45] hover:bg-[#870A38] text-white text-sm sm:text-base font-semibold px-7 py-3.5 rounded-full shadow-lg transition-colors whitespace-nowrap"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Overlapping Three Service Pillar Cards */}
      <section id="service-pillars" className="relative z-10 -mt-14 lg:-mt-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
              {PILLAR_CARDS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <Link
                    key={pillar.title}
                    to={pillar.path}
                    className="group p-6 sm:p-8 flex items-start gap-5 hover:bg-[#F4F6F9]/70 transition-colors"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#A30D45] group-hover:bg-[#870A38] text-white flex items-center justify-center shrink-0 transition-colors shadow-xs">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-xl font-bold text-[#092B50] mb-1.5">
                        {pillar.title}
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed mb-3">
                        {pillar.description}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A30D45] group-hover:text-[#870A38]">
                        <span>{pillar.cta}</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Case Study + About Telligent Solutions */}
      <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Featured Manufacturing Case Study */}
          <Link
            to="/insights/operational-excellence-in-irish-manufacturing"
            className="lg:col-span-6 group relative rounded-2xl overflow-hidden min-h-[290px] sm:min-h-[320px] shadow-md flex items-end"
          >
            <ImageWithFallback
              src="/images/manufacturing-engineer.png"
              alt="Manufacturing engineer checking assembly line tolerances on a tablet"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#092B50]/95 via-[#092B50]/75 to-[#092B50]/20"
              aria-hidden="true"
            />
            <div className="relative p-7 sm:p-9 max-w-md text-white">
              <div className="text-xs font-semibold tracking-wide text-slate-200 mb-2">
                Featured Project · Sample Case Study
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight mb-3">
                Driving Operational Excellence in Manufacturing
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed mb-5">
                Process improvement and workforce development for a Midlands precision manufacturer.
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-white border-b border-white/60 pb-0.5 group-hover:border-white">
                <span>Read the Case Study</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>

          {/* About Telligent Solutions Block */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-7 sm:p-9 flex flex-col justify-center">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
              <div className="sm:col-span-7">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#092B50] tracking-tight mb-3">
                  About Telligent Solutions
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                  We partner with organisations across Ireland and beyond to create lasting change —
                  through expert advice, practical solutions and ongoing support.
                </p>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-[#A30D45] hover:bg-[#870A38] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors whitespace-nowrap"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="sm:col-span-5 grid grid-cols-2 border border-slate-200/80 rounded-xl overflow-hidden bg-[#F4F6F9]/50">
                {TRUST_STRENGTHS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`p-4 flex flex-col items-center justify-center text-center ${
                        idx % 2 === 0 ? 'border-r border-slate-200/80' : ''
                      } ${idx < 2 ? 'border-b border-slate-200/80' : ''}`}
                    >
                      <Icon className="w-6 h-6 text-[#092B50] mb-2" aria-hidden="true" />
                      <span className="text-xs font-semibold text-[#092B50] leading-snug">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200/70 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-9">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#092B50] tracking-tight mb-2">
                How we work with your organisation
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Built for Managing Directors, Operations Leaders, HR Teams, Learning Teams and
                Health &amp; Safety Managers who need practical progress rather than slide decks.
              </p>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A30D45] hover:text-[#870A38] whitespace-nowrap"
            >
              <span>Explore our working approach</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKING_APPROACH_STEPS.map((step) => (
              <div
                key={step.number}
                className="p-6 rounded-xl bg-[#F4F6F9] border border-slate-200/80"
              >
                <div className="text-xs font-bold text-[#A30D45] tabular-nums mb-2">
                  {step.number}.
                </div>
                <h3 className="text-base font-bold text-[#092B50] mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Insights + Let's Start the Conversation */}
      <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8 bg-[#F4F6F9] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Intro Column */}
          <div className="lg:col-span-2 flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-[#092B50] tracking-tight mb-2">
              Latest Insights
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              Practical advice, real-world examples and fresh perspectives.
            </p>
            <Link
              to="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A30D45] hover:text-[#870A38] whitespace-nowrap"
            >
              <span>Explore Insights</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 3 Latest Insight Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {latestInsights.map((article) => (
              <Link
                key={article.id}
                to={`/insights/${article.slug}`}
                className="group bg-white rounded-xl overflow-hidden border border-slate-200/90 hover:border-[#A30D45]/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                    <ImageWithFallback
                      src={article.image}
                      alt={article.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-[#092B50] group-hover:text-[#A30D45] transition-colors leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                  </div>
                </div>
                <div className="px-4 pb-4 text-xs text-slate-500">
                  {article.dateLabel} · {article.category}
                </div>
              </Link>
            ))}
          </div>

          {/* Dark Navy Contact CTA Card */}
          <div className="lg:col-span-3 relative rounded-2xl bg-[#092B50] text-white p-6 overflow-hidden flex flex-col justify-between shadow-md">
            {/* Subtle Burgundy Arc Motif */}
            <div
              className="pointer-events-none absolute -bottom-10 -right-10 w-36 h-36 rounded-full border-[14px] border-[#A30D45]/80"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-20 -right-20 w-52 h-52 rounded-full border-[14px] border-[#A30D45]/35"
              aria-hidden="true"
            />

            <div className="relative">
              <div className="w-10 h-10 rounded-lg bg-[#A30D45] flex items-center justify-center mb-4">
                <Mail className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-white leading-snug mb-2">
                Let&rsquo;s Start the Conversation
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed mb-6">
                Tell us about your goals, and we&rsquo;ll be in touch.
              </p>
            </div>

            <div className="relative">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#092B50] text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4 text-[#A30D45]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
