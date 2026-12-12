import {BookOpen, ChevronRight} from 'lucide-react';
import {useState} from 'react';
import {Link} from 'react-router-dom';
import MarketAreaChart from '@/components/MarketAreaChart';
import {
  MARKET_ARTICLES,
  PATTERN_GUIDES,
  SIMULATED_INDICES,
  TECHNICAL_INDICATORS,
} from '@/data/marketData';

function MiniPatternSvg({
  candles,
}: {
  candles: Array<{open: number; high: number; low: number; close: number}>;
}) {
  const width = 220;
  const height = 110;
  const min = Math.min(...candles.map((c) => c.low)) - 4;
  const max = Math.max(...candles.map((c) => c.high)) + 4;
  const range = Math.max(1, max - min);
  const scaleY = (v: number) => height - 12 - ((v - min) / range) * (height - 24);
  const step = width / candles.length;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-28 rounded-lg border border-white/10 bg-[#070D14]"
      aria-hidden="true"
    >
      {candles.map((c, idx) => {
        const cx = idx * step + step / 2;
        const bull = c.close >= c.open;
        const color = bull ? '#39F05A' : '#F43F5E';
        const top = Math.min(scaleY(c.open), scaleY(c.close));
        const h = Math.max(3, Math.abs(scaleY(c.close) - scaleY(c.open)));
        return (
          <g key={idx}>
            <line
              x1={cx}
              y1={scaleY(c.high)}
              x2={cx}
              y2={scaleY(c.low)}
              stroke={color}
              strokeWidth="1.5"
            />
            <rect x={cx - 7} y={top} width={14} height={h} rx="1.5" fill={color} />
          </g>
        );
      })}
    </svg>
  );
}

export default function InsightsPage() {
  const [activeTab, setActiveTab] = useState<'patterns' | 'indicators' | 'articles'>(
    'patterns'
  );
  const [expandedArticleId, setExpandedArticleId] = useState<string>(MARKET_ARTICLES[0].id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#39F05A]">
            Market Education &amp; Insights
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            Visual Market Mechanics Library
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Explore simulated index snapshots, core candlestick formations, technical
            indicator mechanics, and quantitative research guides.
          </p>
        </div>
        <Link
          to="/simulator"
          className="inline-flex items-center gap-2 self-start rounded-lg bg-[#39F05A] px-4 py-2.5 text-sm font-semibold text-[#041008] hover:bg-[#2CD84C] transition-colors whitespace-nowrap"
        >
          <span>Practice in Simulator</span>
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Simulated Index Snapshots */}
      <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SIMULATED_INDICES.map((index) => (
          <div
            key={index.name}
            className="rounded-xl border border-white/10 bg-[#0D1722] p-5"
          >
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>{index.name}</span>
              <span className="font-mono text-[#39F05A] tabular-nums">
                ▲ {index.change}
              </span>
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-white tabular-nums">
              {index.value.toLocaleString('en-US', {minimumFractionDigits: 2})}
            </div>
            <div className="mt-3">
              <MarketAreaChart points={index.points} height={58} positive={index.positive} />
            </div>
          </div>
        ))}
      </section>

      {/* Horizontal Section Tabs */}
      <div className="mt-10 flex flex-wrap gap-2 border-b border-white/10 pb-3">
        {(
          [
            {id: 'patterns', label: 'Candlestick Patterns'},
            {id: 'indicators', label: 'Technical Indicators'},
            {id: 'articles', label: 'Educational Guides'},
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-[#39F05A] text-[#041008] font-semibold'
                : 'text-slate-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Candlestick Patterns */}
      {activeTab === 'patterns' && (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PATTERN_GUIDES.map((pattern) => (
            <article
              key={pattern.id}
              className="rounded-2xl border border-white/10 bg-[#0D1722] p-6"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span
                  className={
                    pattern.bias === 'Bullish'
                      ? 'font-semibold text-[#39F05A]'
                      : pattern.bias === 'Bearish'
                      ? 'font-semibold text-rose-400'
                      : 'font-semibold text-[#16C8F5]'
                  }
                >
                  {pattern.bias} Setup
                </span>
                <span className="text-slate-400">{pattern.reliability}</span>
              </div>

              <h2 className="mt-2 font-display text-xl font-bold text-white">
                {pattern.name}
              </h2>

              <div className="mt-4">
                <MiniPatternSvg candles={pattern.candles} />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {pattern.description}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-xs text-slate-400">
                {pattern.howToIdentify.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#39F05A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}

      {/* Tab 2: Technical Indicators */}
      {activeTab === 'indicators' && (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TECHNICAL_INDICATORS.map((ind) => (
            <article
              key={ind.name}
              className="rounded-2xl border border-white/10 bg-[#0D1722] p-6"
            >
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="font-semibold text-[#16C8F5]">{ind.category}</span>
                <span aria-hidden="true">·</span>
                <span>{ind.range}</span>
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-white">{ind.name}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {ind.description}
              </p>
              <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3.5 text-xs leading-relaxed text-amber-200/90">
                <span className="font-semibold text-amber-300">Study Caution: </span>
                {ind.caution}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Tab 3: Educational Guides */}
      {activeTab === 'articles' && (
        <div className="mt-8 space-y-5">
          {MARKET_ARTICLES.map((article) => {
            const isExpanded = expandedArticleId === article.id;
            return (
              <article
                key={article.id}
                className="rounded-2xl border border-white/10 bg-[#0D1722] p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <BookOpen className="h-3.5 w-3.5 text-[#39F05A]" />
                    <span className="text-[#39F05A] font-medium">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedAt}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedArticleId(isExpanded ? '' : article.id)
                    }
                    className="text-xs font-semibold text-[#16C8F5] hover:underline"
                  >
                    {isExpanded ? 'Collapse Guide' : 'Read Full Guide'}
                  </button>
                </div>

                <h2 className="mt-2 font-display text-xl font-bold text-white">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm text-slate-300">{article.summary}</p>

                {isExpanded && (
                  <div className="mt-5 space-y-3 border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-300">
                    {article.body.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
