import {BookOpen, Cpu, ShieldCheck, TrendingUp} from 'lucide-react';
import {Link} from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="text-sm font-semibold text-[#39F05A]">About TradeMind AI</p>
          <h1 className="mt-2 text-balance font-display text-4xl font-bold text-white sm:text-5xl">
            Making Market Education Analytical, Clear, and Risk-First
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            TradeMind AI was designed around a straightforward principle: aspiring traders
            deserve structured education on market mechanics, chart reading, and position
            sizing before risking a dollar in live markets.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/courses"
              className="rounded-lg bg-[#39F05A] px-5 py-2.5 text-sm font-semibold text-[#041008] hover:bg-[#2CD84C]"
            >
              Explore Curriculum
            </Link>
            <Link
              to="/contact"
              className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-white/30"
            >
              Contact Our Team
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0D1722]">
          <img
            src="/img/course-technical-analysis.png"
            alt="Multi-screen trading analytics workspace"
            className="aspect-[16/10] w-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-6">
          <BookOpen className="h-7 w-7 text-[#39F05A]" />
          <h2 className="mt-4 font-display text-lg font-bold text-white">
            Structured Tracks
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Progressive modules bridge foundational exchange mechanics with technical
            structure and quantitative risk validation.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-6">
          <Cpu className="h-7 w-7 text-[#16C8F5]" />
          <h2 className="mt-4 font-display text-lg font-bold text-white">
            AI Concept Coaching
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Our AI assistant translates complex indicators and formulas into plain,
            verifiable study notes—without selling signal hype.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-6">
          <TrendingUp className="h-7 w-7 text-[#39F05A]" />
          <h2 className="mt-4 font-display text-lg font-bold text-white">
            Simulated Practice
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Learners test execution habits in a transparent $100,000 simulated sandbox with
            candlestick bars and P&amp;L tracking.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-6">
          <ShieldCheck className="h-7 w-7 text-[#16C8F5]" />
          <h2 className="mt-4 font-display text-lg font-bold text-white">
            Security Transparency
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Built with strict input validation, zero hardcoded keys, and documented
            server-side requirements for full-scale deployment.
          </p>
        </div>
      </section>
    </div>
  );
}
