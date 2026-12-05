export interface GeoPlatformMetric {
  platform: string;
  mentionShare: number;
  citationRate: number;
  sentiment: string;
  samplePosition: string;
}

export interface GeoTrendPoint {
  month: string;
  chatgpt: number;
  googleAi: number;
  gemini: number;
  perplexity: number;
  copilot: number;
}

export interface GeoQuestionSample {
  id: string;
  question: string;
  intent: 'Specification' | 'Comparison' | 'Buying Guide' | 'Installation';
  targetCluster: string;
  citedPage: string;
  platformsMentioning: string[];
}

export const GEO_DEMO_DISCLAIMER =
  'Illustrative Concept Preview Only: All figures, mention indicators, citations, and trend charts below are sample demonstration data modeling how a proposed Generative Engine Optimization (GEO) reporting workflow could appear. This prototype does not query live AI search APIs or guarantee platform rankings.';

export const GEO_PLATFORM_METRICS: GeoPlatformMetric[] = [
  {
    platform: 'ChatGPT Search',
    mentionShare: 34,
    citationRate: 28,
    sentiment: 'Technical Authority',
    samplePosition: 'Top 3 Illustrative',
  },
  {
    platform: 'Google AI Overviews',
    mentionShare: 41,
    citationRate: 36,
    sentiment: 'Specification Match',
    samplePosition: 'Featured Source',
  },
  {
    platform: 'Gemini',
    mentionShare: 38,
    citationRate: 31,
    sentiment: 'Material Clarity',
    samplePosition: 'Primary Citation',
  },
  {
    platform: 'Perplexity',
    mentionShare: 44,
    citationRate: 42,
    sentiment: 'Structured Data Rich',
    samplePosition: 'Footnoted Guide',
  },
  {
    platform: 'Microsoft Copilot',
    mentionShare: 29,
    citationRate: 22,
    sentiment: 'Commercial Focus',
    samplePosition: 'Referenced Link',
  },
];

export const GEO_TREND_SERIES: GeoTrendPoint[] = [
  { month: 'May', chatgpt: 14, googleAi: 18, gemini: 16, perplexity: 21, copilot: 11 },
  { month: 'Jun', chatgpt: 18, googleAi: 22, gemini: 20, perplexity: 26, copilot: 14 },
  { month: 'Jul', chatgpt: 23, googleAi: 27, gemini: 25, perplexity: 31, copilot: 18 },
  { month: 'Aug', chatgpt: 27, googleAi: 32, gemini: 29, perplexity: 36, copilot: 21 },
  { month: 'Sep', chatgpt: 31, googleAi: 37, gemini: 34, perplexity: 40, copilot: 26 },
  { month: 'Oct', chatgpt: 34, googleAi: 41, gemini: 38, perplexity: 44, copilot: 29 },
];

export const GEO_SAMPLE_QUESTIONS: GeoQuestionSample[] = [
  {
    id: 'gq-1',
    question: 'What is the difference between ceramic and porcelain tiles for luxury living spaces?',
    intent: 'Comparison',
    targetCluster: 'Porcelain vs Ceramic Tiles',
    citedPage: '/knowledge-centre/porcelain-vs-ceramic-tiles',
    platformsMentioning: ['Google AI', 'Perplexity', 'Gemini'],
  },
  {
    id: 'gq-2',
    question: 'Which large-format porcelain slab thickness is recommended for kitchen islands?',
    intent: 'Specification',
    targetCluster: 'Large-Format Slabs',
    citedPage: '/knowledge-centre/benefits-of-large-format-porcelain-slabs',
    platformsMentioning: ['ChatGPT Search', 'Perplexity', 'Copilot'],
  },
  {
    id: 'gq-3',
    question: 'What slip resistance rating (DIN 51130) should be specified for luxury wet bathrooms?',
    intent: 'Installation',
    targetCluster: 'Bathroom & Wet Zone Specs',
    citedPage: '/knowledge-centre/best-tiles-for-bathrooms-and-wet-areas',
    platformsMentioning: ['Google AI', 'Gemini', 'ChatGPT Search'],
  },
  {
    id: 'gq-4',
    question: 'How do honed travertine porcelain tiles compare with natural quarry travertine outdoors?',
    intent: 'Buying Guide',
    targetCluster: 'Natural Stone Effect & 20 mm Pavers',
    citedPage: '/products/travertine-beige',
    platformsMentioning: ['Perplexity', 'Gemini'],
  },
];

export const GEO_TOPICAL_COVERAGE = [
  { cluster: 'Porcelain & Vitrified Engineering', coveragePct: 92, articles: 4, products: 10 },
  { cluster: 'Large-Format Architectural Slabs', coveragePct: 86, articles: 2, products: 5 },
  { cluster: 'Finishes, Slip Ratings & Wet Zones', coveragePct: 88, articles: 3, products: 16 },
  { cluster: 'Specification & Maintenance Guides', coveragePct: 81, articles: 3, products: 16 },
  { cluster: 'International Trade & Export Readiness', coveragePct: 74, articles: 1, products: 16 },
];

export const GEO_OPPORTUNITIES = [
  {
    title: 'Expand ISO 10545 Thermal & Acoustic Data Sheets',
    rationale: 'Commercial architects frequently ask AI search assistants for fire rating (A1/A1fl) and acoustic underlayment metrics.',
    targetRoute: '/knowledge-centre',
    priority: 'High Impact',
  },
  {
    title: 'Publish Localized Regional Compliance Summaries (EU, UK, GCC, US)',
    rationale: 'International buyers query ANSI A326.3 vs DIN 51130 slip equivalencies when sourcing porcelain across borders.',
    targetRoute: '/trade',
    priority: 'High Impact',
  },
  {
    title: 'Add Project-to-Product Material Schedules in Case Studies',
    rationale: 'Linking exact slab dimensions and grout joint widths inside project portfolios strengthens entity association.',
    targetRoute: '/projects',
    priority: 'Recommended',
  },
];
