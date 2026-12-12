import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Bot,
  ChevronDown,
  Cpu,
  Globe,
  Play,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import {useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import CandlestickChart from '@/components/CandlestickChart';
import CourseCard from '@/components/CourseCard';
import MarketAreaChart from '@/components/MarketAreaChart';
import {useAppState} from '@/context/AppContext';
import {AI_STARTER_PROMPTS, HOME_FAQS} from '@/data/assistantData';
import {COURSES} from '@/data/coursesData';
import {SIMULATED_INDICES} from '@/data/marketData';
import type {CourseLevel} from '@/types';
import {formatCurrency} from '@/utils/formatters';

export default function HomePage() {
  const {stocks, virtualCash} = useAppState();
  const navigate = useNavigate();
  const [selectedLevel, setSelectedLevel] = useState<'All' | CourseLevel>('All');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [quickPrompt, setQuickPrompt] = useState(AI_STARTER_PROMPTS[0]);

  const featuredCourses =
    selectedLevel === 'All'
      ? COURSES.slice(0, 3)
      : COURSES.filter((c) => c.level === selectedLevel).slice(0, 3);

  const previewStock = stocks[0];
  const spIndex = SIMULATED_INDICES[0];

  const handleQuickAsk = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/ai-assistant?q=${encodeURIComponent(quickPrompt)}`);
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#070D14]">
        <div className="absolute inset-0">
          <img
            src="/img/hero-ai-trading.jpg"
            alt="AI trading analytics visualization"
            className="h-full w-full object-cover object-center opacity-55"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070D14] via-[#070D14]/88 to-[#070D14]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070D14] via-transparent to-[#070D14]/40" />
        </div>

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#39F05A]">
              AI-Powered Trading Education
            </p>
            <h1 className="mt-3 text-balance font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Smarter Trading with AI
            </h1>
            <p className="mt-2 font-display text-2xl font-bold text-[#39F05A] sm:text-3xl">
              Learn. Analyse. Trade.
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Master stock market mechanics with structured lessons, interactive candlestick
              charts, an educational AI study assistant, and a risk-free paper trading
              simulator.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-lg bg-[#39F05A] px-6 py-3 text-sm font-semibold text-[#041008] hover:bg-[#2CD84C] transition-colors whitespace-nowrap"
              >
                <Play className="h-4 w-4" fill="currentColor" />
                <span>Start Learning</span>
              </Link>
              <Link
                to="/simulator"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-[#0D1722]/75 px-6 py-3 text-sm font-semibold text-white hover:border-[#39F05A]/60 hover:text-[#39F05A] transition-colors whitespace-nowrap"
              >
                <span>Explore Courses &amp; Simulator</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="glass-panel w-full max-w-sm rounded-2xl p-6 shadow-2xl">
              <div className="text-xs font-medium text-slate-400">
                Educational Concept Preview
              </div>
              <h2 className="mt-1.5 font-display text-xl font-bold text-white">
                Smarter Decisions. Better Results.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Combine structured price-action study with 1% position-risk calculations
                before entering any simulated trade.
              </p>

              <div className="mt-5 flex items-end justify-between gap-2 h-24 pt-2 border-t border-white/10">
                {[36, 48, 42, 60, 56, 72, 68, 86, 94].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-sm"
                    style={{
                      height: `${h}%`,
                      background:
                        i >= 6
                          ? 'linear-gradient(180deg, #39F05A 0%, #16C8F5 100%)'
                          : 'rgba(57, 240, 90, 0.35)',
                    }}
                  />
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-400 font-mono tabular-nums">
                <span>Sim Virtual Equity</span>
                <span className="text-[#39F05A] font-semibold">
                  {formatCurrency(virtualCash)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-Item Feature Strip */}
      <section className="border-b border-white/10 bg-[#0D1722]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-4 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 py-6 sm:px-6 first:pl-0">
            <Cpu className="h-7 w-7 shrink-0 text-[#39F05A]" />
            <div>
              <h2 className="text-sm font-semibold text-white">AI-Powered Learning</h2>
              <p className="text-xs text-slate-400">Guided concept breakdowns</p>
            </div>
          </div>
          <div className="flex items-center gap-4 py-6 sm:px-6">
            <BookOpen className="h-7 w-7 shrink-0 text-[#16C8F5]" />
            <div>
              <h2 className="text-sm font-semibold text-white">Expert-Led Courses</h2>
              <p className="text-xs text-slate-400">Beginner to quantitative tracks</p>
            </div>
          </div>
          <div className="flex items-center gap-4 py-6 sm:px-6">
            <BarChart3 className="h-7 w-7 shrink-0 text-[#39F05A]" />
            <div>
              <h2 className="text-sm font-semibold text-white">Market Education</h2>
              <p className="text-xs text-slate-400">Candlesticks &amp; indicators</p>
            </div>
          </div>
          <div className="flex items-center gap-4 py-6 sm:px-6 last:pr-0">
            <ShieldCheck className="h-7 w-7 shrink-0 text-[#16C8F5]" />
            <div>
              <h2 className="text-sm font-semibold text-white">Secure &amp; Risk-Free</h2>
              <p className="text-xs text-slate-400">100% simulated paper funds</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Course Categories & Featured Courses */}
      <section className="border-b border-white/10 bg-[#070D14] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold text-[#39F05A]">
                Upgrade Your Trading Skills
              </p>
              <h2 className="mt-2 text-balance font-display text-3xl font-bold text-white">
                From Basics to Advanced Strategies
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Progress step by step through equities fundamentals, technical chart
                reading, and quantitative risk frameworks—complete with quizzes and reading
                modules.
              </p>

              {/* Category Filter Buttons */}
              <div className="mt-6">
                <span className="block text-xs font-medium text-slate-400 mb-2">
                  Filter Featured Track
                </span>
                <div className="inline-flex flex-wrap gap-1.5 rounded-lg border border-white/10 bg-[#0D1722] p-1">
                  {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map(
                    (lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setSelectedLevel(lvl)}
                        className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                          selectedLevel === lvl
                            ? 'bg-[#39F05A] text-[#041008] font-semibold'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {lvl}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="mt-7">
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#39F05A] px-5 py-2.5 text-sm font-semibold text-[#041008] hover:bg-[#2CD84C] transition-colors whitespace-nowrap"
                >
                  <span>Browse All Courses</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {featuredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Market Education Dashboard Preview & Real-Time Insights Split */}
      <section className="border-b border-white/10 bg-[#0D1722]/60 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            {/* Simulated Market Overview Panel */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-white/10 bg-[#070D14] p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-xl font-bold text-white">
                      Simulated Market Overview
                    </h2>
                    <p className="mt-1 text-xs text-slate-400">
                      Educational benchmark indices for chart &amp; breadth study (Simulated
                      Data)
                    </p>
                  </div>
                  <Link
                    to="/insights"
                    className="text-xs font-semibold text-[#16C8F5] hover:underline whitespace-nowrap"
                  >
                    Open Market Education →
                  </Link>
                </div>

                <div className="mt-6">
                  <MarketAreaChart points={spIndex.points} height={150} positive />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 sm:grid-cols-4">
                {SIMULATED_INDICES.map((item) => (
                  <div key={item.name}>
                    <div className="text-xs text-slate-400">{item.name}</div>
                    <div className="mt-1 font-mono text-base font-bold text-white tabular-nums">
                      {item.value.toLocaleString('en-US', {minimumFractionDigits: 2})}
                    </div>
                    <div className="mt-0.5 font-mono text-xs font-medium text-[#39F05A] tabular-nums">
                      ▲ {item.change}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Market Education Insights Card */}
            <div className="lg:col-span-5 relative overflow-hidden rounded-2xl border border-white/10 bg-[#070D14] flex flex-col justify-between">
              <img
                src="/img/insights-mobile-terminal.jpg"
                alt="Mobile chart terminal visual"
                className="absolute inset-0 h-full w-full object-cover opacity-50"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070D14] via-[#070D14]/80 to-[#070D14]/45" />

              <div className="relative p-6 sm:p-8 flex flex-col h-full justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#39F05A]">
                    Pattern &amp; Indicator Guides
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-white">
                    Learn Market Mechanics Clearly
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Study interactive candlestick formations, RSI and MACD momentum
                    mechanics, and risk-reward math inside our Market Education hub.
                  </p>
                </div>

                <div className="mt-8">
                  <Link
                    to="/insights"
                    className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#070D14] hover:bg-slate-200 transition-colors whitespace-nowrap"
                  >
                    <span>Explore Market Insights</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. AI Learning Assistant & Trading Simulator Previews */}
      <section className="border-b border-white/10 bg-[#070D14] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* AI Assistant Preview */}
          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-[#0D1722] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#16C8F5]">
                <Bot className="h-4 w-4" />
                <span>Educational AI Study Companion</span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold text-white">
                Ask Trading Concepts in Plain English
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Stuck on how bid-ask spreads, exponential moving averages, or the 1%
                position-sizing formula work? Ask our educational assistant for structured
                breakdowns without financial hype.
              </p>

              <form onSubmit={handleQuickAsk} className="mt-6 flex flex-col gap-3 sm:flex-row">
                <label htmlFor="home-ai-prompt" className="sr-only">
                  Ask an educational trading question
                </label>
                <input
                  id="home-ai-prompt"
                  type="text"
                  value={quickPrompt}
                  onChange={(e) => setQuickPrompt(e.target.value)}
                  placeholder="Ask about RSI, candlesticks, or risk sizing..."
                  className="flex-1 rounded-lg border border-white/15 bg-[#070D14] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#39F05A] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#39F05A] px-5 py-2.5 text-sm font-semibold text-[#041008] hover:bg-[#2CD84C] transition-colors whitespace-nowrap"
                >
                  Ask Assistant
                </button>
              </form>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#070D14] p-5">
              <div className="text-xs font-medium text-slate-400">
                Sample Educational Topics
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {AI_STARTER_PROMPTS.slice(0, 4).map((prompt) => (
                  <Link
                    key={prompt}
                    to={`/ai-assistant?q=${encodeURIComponent(prompt)}`}
                    className="rounded-lg border border-white/10 bg-[#0D1722] p-3 text-left text-xs font-medium text-slate-200 hover:border-[#16C8F5]/50 hover:text-[#16C8F5] transition-colors"
                  >
                    {prompt}
                  </Link>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Clearly labelled demo educational system · Never provides personalized buy/sell
                advice.
              </p>
            </div>
          </div>

          {/* Trading Simulator Preview */}
          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-[#0D1722] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <CandlestickChart candles={previewStock.candles.slice(-18)} height={260} />
            </div>

            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#39F05A]">
                <TrendingUp className="h-4 w-4" />
                <span>Risk-Free Paper Trading</span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold text-white">
                Practice Execution with $100,000 Virtual Funds
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Apply course concepts in a simulated equities sandbox. Place buy and sell
                orders, track unrealized profit/loss, inspect OHLC candlesticks, and step
                market bars forward on demand.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/10 py-4 font-mono tabular-nums">
                <div>
                  <div className="text-xs text-slate-400">Sample Ticker</div>
                  <div className="mt-1 text-base font-bold text-white">
                    {previewStock.symbol}{' '}
                    <span className="text-xs font-normal text-[#39F05A]">
                      {formatCurrency(previewStock.basePrice)}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Virtual Cash</div>
                  <div className="mt-1 text-base font-bold text-[#39F05A]">
                    {formatCurrency(virtualCash)}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/simulator"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#39F05A] px-5 py-2.5 text-sm font-semibold text-[#041008] hover:bg-[#2CD84C] transition-colors"
                >
                  <span>Launch Simulator</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Learning Statistics Section */}
      <section className="border-b border-white/10 bg-[#0D1722]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="flex items-center gap-4">
            <Users className="h-8 w-8 shrink-0 text-[#39F05A]" />
            <div>
              <div className="font-display text-2xl font-bold text-white tabular-nums">
                500K+
              </div>
              <div className="text-xs text-slate-400">Active Global Learners</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <TrendingUp className="h-8 w-8 shrink-0 text-[#16C8F5]" />
            <div>
              <div className="font-display text-2xl font-bold text-white tabular-nums">
                95%
              </div>
              <div className="text-xs text-slate-400">Module Completion Rate</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Play className="h-8 w-8 shrink-0 text-[#39F05A]" />
            <div>
              <div className="font-display text-2xl font-bold text-white tabular-nums">
                1,000+
              </div>
              <div className="text-xs text-slate-400">Interactive Lessons &amp; Quizzes</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Globe className="h-8 w-8 shrink-0 text-[#16C8F5]" />
            <div>
              <div className="font-display text-2xl font-bold text-white tabular-nums">
                24/7
              </div>
              <div className="text-xs text-slate-400">Self-Paced Study Access</div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Non-Testimonial Feature Section: Curriculum & Mentorship Architecture */}
      <section className="border-b border-white/10 bg-[#070D14] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-white/10 bg-[#0D1722]">
              <img
                src="/img/trader-mentorship.png"
                alt="Trading educator reviewing candlestick charts"
                className="aspect-[4/3] w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#39F05A]">
                Structured Learning Methodology
              </p>
              <h2 className="mt-2 text-balance font-display text-3xl font-bold text-white">
                Built for Clarity, Not Market Noise
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Instead of overwhelming beginners with dozens of conflicting indicators,
                TradeMind AI pairs concise lessons with immediate concept checks and paper
                simulation.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#0D1722] p-5">
                  <h3 className="font-display text-base font-semibold text-white">
                    01. Concept Before Execution
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    Every module breaks down order mechanics, risk sizing, and chart context
                    before inviting you to test setups in the simulator.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#0D1722] p-5">
                  <h3 className="font-display text-base font-semibold text-white">
                    02. Instant Quiz Verification
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    Verify your understanding after every lesson with graded questions and
                    clear explanations for every answer choice.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#0D1722] p-5">
                  <h3 className="font-display text-base font-semibold text-white">
                    03. Transparent AI Assistance
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    The AI assistant teaches formulas and definitions objectively while
                    refusing to generate risky personalized stock picks.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#0D1722] p-5">
                  <h3 className="font-display text-base font-semibold text-white">
                    04. Student Progress Workspace
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    Track completed courses, saved lessons, and virtual portfolio metrics in
                    one organized dashboard.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ Section */}
      <section className="border-b border-white/10 bg-[#0D1722]/45 py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold text-[#39F05A]">Common Questions</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#070D14]">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="p-5 sm:px-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-base font-semibold text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? 'rotate-180 text-[#39F05A]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Final CTA Banner */}
      <section className="relative overflow-hidden bg-[#070D14] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-[#39F05A]/30 bg-gradient-to-r from-[#0D1722] via-[#10242A] to-[#0D1722] p-8 sm:p-12">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Ready to Start Your Trading Journey?
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-300">
                  Explore our curriculum, ask the AI assistant about chart concepts, and
                  practice risk-free with $100,000 in virtual funds.
                </p>
              </div>
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-lg bg-[#39F05A] px-6 py-3 text-sm font-semibold text-[#041008] hover:bg-[#2CD84C] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Get Started Free</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
