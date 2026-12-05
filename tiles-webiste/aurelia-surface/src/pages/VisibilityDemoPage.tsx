import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Info, ArrowUpRight, FileText, Download } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import {
  GEO_DEMO_DISCLAIMER,
  GEO_OPPORTUNITIES,
  GEO_PLATFORM_METRICS,
  GEO_SAMPLE_QUESTIONS,
  GEO_TOPICAL_COVERAGE,
  GEO_TREND_SERIES,
} from '@/data/geoDemo';

const PLATFORM_LINES = [
  { key: 'perplexity', label: 'Perplexity', color: '#242421' },
  { key: 'googleAi', label: 'Google AI Overviews', color: '#A58B68' },
  { key: 'gemini', label: 'Gemini', color: '#6E7F72' },
  { key: 'chatgpt', label: 'ChatGPT Search', color: '#8C6D46' },
  { key: 'copilot', label: 'Microsoft Copilot', color: '#AAA69E' },
] as const;

export function VisibilityDemoPage() {
  const [selectedIntent, setSelectedIntent] = useState<string>('All');
  const [reportNote, setReportNote] = useState(false);

  const filteredQuestions =
    selectedIntent === 'All'
      ? GEO_SAMPLE_QUESTIONS
      : GEO_SAMPLE_QUESTIONS.filter((q) => q.intent === selectedIntent);

  // SVG Trend Chart Geometry (600x220 viewBox)
  const chartW = 600;
  const chartH = 220;
  const padX = 44;
  const padY = 24;
  const plotW = chartW - padX * 2;
  const plotH = chartH - padY * 2;

  const toPoints = (key: (typeof PLATFORM_LINES)[number]['key']) =>
    GEO_TREND_SERIES.map((pt, i) => {
      const x = padX + (i / (GEO_TREND_SERIES.length - 1)) * plotW;
      const y = padY + plotH - (pt[key] / 55) * plotH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');

  return (
    <>
      <SeoHead
        title="GEO Visibility Concept Dashboard — Illustrative Demo"
        description="Frontend-only illustrative concept demonstrating how Generative Engine Optimization (GEO) brand mention and citation reporting can be structured across AI search platforms."
      />

      <div className="pt-32 pb-20 lg:pb-28 bg-[#F6F4EF] min-h-screen">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <div>
            <Breadcrumbs items={[{ label: 'GEO Visibility Demo' }]} />
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl space-y-3">
                <p className="text-xs uppercase tracking-[0.18em] text-[#A58B68]">
                  Frontend Concept Preview · Illustrative Sample Data
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl text-[#242421]">
                  AI Search & GEO Visibility Reporting Concept
                </h1>
                <p className="text-sm sm:text-base text-[#242421]/75 leading-relaxed">
                  A conceptual analytics layout illustrating how an architectural surface brand could track topical authority, structured citations, and buyer questions across generative search surfaces.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReportNote((prev) => !prev)}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#242421] text-[#F6F4EF] text-xs uppercase tracking-[0.14em] hover:bg-[#A58B68] transition-colors shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Preview Monthly Executive Summary</span>
              </button>
            </div>
          </div>

          {/* Mandatory Illustrative Disclaimer */}
          <div className="bg-[#E7E0D5]/70 border border-[#A58B68]/40 p-5 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#A58B68] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#242421]/85 leading-relaxed">
              {GEO_DEMO_DISCLAIMER}
            </p>
          </div>

          {reportNote && (
            <div className="bg-white border border-[#E7E0D5] p-6 sm:p-8 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.15em] text-[#A58B68]">
                  Monthly GEO Concept Report · October 2026 (Sample)
                </p>
                <button
                  type="button"
                  onClick={() => setReportNote(false)}
                  className="text-xs underline text-[#242421]/70 cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
              <p className="text-sm text-[#242421]/80 leading-relaxed max-w-3xl">
                In a live deployment connected to external monitoring workflows, monthly executive reporting would summarize brand entity consistency, JSON-LD Product & FAQPage schema coverage, Knowledge Centre citation gains, and priority architectural specification questions.
              </p>
            </div>
          )}

          {/* Platform Mention & Citation Overview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {GEO_PLATFORM_METRICS.map((m) => (
              <div key={m.platform} className="bg-white border border-[#E7E0D5] p-5 space-y-3">
                <p className="text-xs uppercase tracking-[0.12em] text-[#A58B68] truncate">
                  {m.platform}
                </p>
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="font-serif text-3xl text-[#242421] tabular-nums block">
                      {m.mentionShare}%
                    </span>
                    <span className="text-[11px] text-[#242421]/60">
                      Sample Mention Share
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-sm text-[#242421] tabular-nums block">
                      {m.citationRate}%
                    </span>
                    <span className="text-[11px] text-[#242421]/60">
                      Citation Rate
                    </span>
                  </div>
                </div>
                <div className="pt-2 border-t border-[#E7E0D5] text-[11px] text-[#242421]/70 flex justify-between">
                  <span>{m.sentiment}</span>
                  <span>{m.samplePosition}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Trend Chart & Topical Coverage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white border border-[#E7E0D5] p-6 sm:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#A58B68]">
                    Illustrative 6-Month Trajectory
                  </p>
                  <h2 className="font-serif text-2xl text-[#242421]">
                    Sample Brand Mention Trend by AI Platform
                  </h2>
                </div>
                <span className="font-mono text-xs text-[#AAA69E]">May – Oct (Sample %)</span>
              </div>

              <div className="w-full overflow-x-auto">
                <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full min-w-[440px] h-auto">
                  {[10, 25, 40, 55].map((tick) => {
                    const y = padY + plotH - (tick / 55) * plotH;
                    return (
                      <g key={tick}>
                        <line
                          x1={padX}
                          y1={y}
                          x2={chartW - padX}
                          y2={y}
                          stroke="#E7E0D5"
                          strokeDasharray="3 3"
                        />
                        <text
                          x={padX - 8}
                          y={y + 4}
                          textAnchor="end"
                          className="fill-[#AAA69E] text-[10px] font-mono"
                        >
                          {tick}%
                        </text>
                      </g>
                    );
                  })}

                  {GEO_TREND_SERIES.map((pt, i) => {
                    const x = padX + (i / (GEO_TREND_SERIES.length - 1)) * plotW;
                    return (
                      <text
                        key={pt.month}
                        x={x}
                        y={chartH - 4}
                        textAnchor="middle"
                        className="fill-[#242421]/70 text-[11px] font-mono"
                      >
                        {pt.month}
                      </text>
                    );
                  })}

                  {PLATFORM_LINES.map((line) => (
                    <polyline
                      key={line.key}
                      fill="none"
                      stroke={line.color}
                      strokeWidth="2.2"
                      points={toPoints(line.key)}
                    />
                  ))}
                </svg>
              </div>

              <div className="flex flex-wrap gap-4 pt-2 border-t border-[#E7E0D5]">
                {PLATFORM_LINES.map((line) => (
                  <div key={line.key} className="flex items-center gap-2 text-xs text-[#242421]/80">
                    <span
                      className="w-3 h-1.5 inline-block"
                      style={{ backgroundColor: line.color }}
                    />
                    <span>{line.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#E7E0D5] p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#A58B68]">
                  Entity & Content Architecture
                </p>
                <h2 className="font-serif text-2xl text-[#242421]">
                  Topical Authority Coverage
                </h2>
              </div>

              <div className="space-y-4">
                {GEO_TOPICAL_COVERAGE.map((tc) => (
                  <div key={tc.cluster} className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-[#242421]">{tc.cluster}</span>
                      <span className="font-mono tabular-nums text-[#242421]/70">
                        {tc.coveragePct}% · {tc.articles} guides
                      </span>
                    </div>
                    <div className="h-2 bg-[#F6F4EF] border border-[#E7E0D5] overflow-hidden">
                      <div
                        className="h-full bg-[#A58B68]"
                        style={{ width: `${tc.coveragePct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sample Industry Questions & Citation Mapping */}
          <div className="bg-white border border-[#E7E0D5] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#A58B68]">
                  AEO / GEO Query Mapping (Illustrative)
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#242421]">
                  Example Industry Questions & Cited Routes
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {['All', 'Comparison', 'Specification', 'Installation', 'Buying Guide'].map((intent) => (
                  <button
                    key={intent}
                    type="button"
                    onClick={() => setSelectedIntent(intent)}
                    className={`px-3 py-1.5 text-xs border cursor-pointer ${
                      selectedIntent === intent
                        ? 'bg-[#242421] text-[#F6F4EF] border-[#242421]'
                        : 'bg-[#F6F4EF] text-[#242421]/80 border-[#E7E0D5]'
                    }`}
                  >
                    {intent}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-[#E7E0D5] border-t border-b border-[#E7E0D5]">
              {filteredQuestions.map((q) => (
                <div
                  key={q.id}
                  className="py-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
                >
                  <div className="lg:col-span-6 space-y-1">
                    <span className="text-[11px] uppercase tracking-wider text-[#A58B68]">
                      {q.intent} · {q.targetCluster}
                    </span>
                    <p className="font-serif text-xl text-[#242421]">{q.question}</p>
                  </div>
                  <div className="lg:col-span-3 text-xs text-[#242421]/75">
                    Sample Platforms: {q.platformsMentioning.join(', ')}
                  </div>
                  <div className="lg:col-span-3 lg:text-right">
                    <Link
                      to={q.citedPage}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#242421] hover:text-[#A58B68] underline underline-offset-4"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>{q.citedPage}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Content Opportunities */}
          <div className="space-y-5">
            <h2 className="font-serif text-3xl text-[#242421]">
              Recommended Content & Schema Opportunities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {GEO_OPPORTUNITIES.map((op) => (
                <div key={op.title} className="bg-white border border-[#E7E0D5] p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[#A58B68]">
                      {op.priority}
                    </span>
                    <h3 className="font-serif text-2xl text-[#242421]">{op.title}</h3>
                    <p className="text-sm text-[#242421]/75 leading-relaxed">{op.rationale}</p>
                  </div>
                  <Link
                    to={op.targetRoute}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#242421] hover:text-[#A58B68]"
                  >
                    <span>Inspect Target Section</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
