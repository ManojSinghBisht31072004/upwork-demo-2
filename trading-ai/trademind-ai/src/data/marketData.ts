import type {Candle, MarketArticle, PatternGuide, SimulatedStock} from '@/types';

function createDeterministicCandles(
  startPrice: number,
  seed: number,
  count = 28,
  volatility = 0.016
): Candle[] {
  const candles: Candle[] = [];
  let price = startPrice;
  const baseDay = 1;

  for (let i = 0; i < count; i++) {
    const wave = Math.sin((i + seed) * 0.65) * volatility;
    const micro = Math.cos((i * 1.7 + seed) * 1.3) * (volatility * 0.55);
    const drift = 0.0022;
    const open = Number(price.toFixed(2));
    const changeFactor = 1 + wave + micro + drift;
    const close = Number(Math.max(5, open * changeFactor).toFixed(2));
    const wickUp = Math.abs(Math.sin(i + seed * 2)) * open * (volatility * 0.65);
    const wickDown = Math.abs(Math.cos(i + seed * 3)) * open * (volatility * 0.6);
    const high = Number((Math.max(open, close) + wickUp).toFixed(2));
    const low = Number(Math.max(1, Math.min(open, close) - wickDown).toFixed(2));
    const volume = Math.round(1400000 + Math.abs(Math.sin(i + seed)) * 2600000);

    const dayNum = baseDay + i;
    const label = `D${String(dayNum).padStart(2, '0')}`;

    candles.push({
      time: label,
      open,
      high,
      low,
      close,
      volume,
    });
    price = close;
  }

  return candles;
}

export const SIMULATED_INDICES = [
  {
    name: 'S&P 500 (Sim)',
    value: 5432.21,
    change: '+1.25%',
    positive: true,
    points: [5310, 5328, 5319, 5352, 5370, 5365, 5392, 5408, 5416, 5432],
  },
  {
    name: 'NASDAQ (Sim)',
    value: 16735.02,
    change: '+1.48%',
    positive: true,
    points: [16340, 16395, 16420, 16405, 16510, 16565, 16610, 16645, 16695, 16735],
  },
  {
    name: 'DOW JONES (Sim)',
    value: 39387.76,
    change: '+1.12%',
    positive: true,
    points: [38910, 38960, 39020, 38990, 39115, 39180, 39240, 39295, 39340, 39388],
  },
  {
    name: 'FTSE 100 (Sim)',
    value: 8248.12,
    change: '+0.87%',
    positive: true,
    points: [8165, 8172, 8185, 8179, 8198, 8210, 8218, 8229, 8240, 8248],
  },
];

export const INITIAL_SIMULATED_STOCKS: SimulatedStock[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc. (Simulated)',
    sector: 'Consumer Technology',
    basePrice: 214.6,
    changePercent: 1.84,
    dayHigh: 216.1,
    dayLow: 210.9,
    volumeLabel: '42.8M',
    candles: createDeterministicCandles(198, 1.2, 28, 0.015),
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corp. (Simulated)',
    sector: 'Semiconductors & AI',
    basePrice: 128.4,
    changePercent: 3.12,
    dayHigh: 130.05,
    dayLow: 124.2,
    volumeLabel: '64.1M',
    candles: createDeterministicCandles(112, 2.7, 28, 0.022),
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corp. (Simulated)',
    sector: 'Enterprise Cloud',
    basePrice: 438.9,
    changePercent: 0.96,
    dayHigh: 441.2,
    dayLow: 433.8,
    volumeLabel: '21.4M',
    candles: createDeterministicCandles(418, 3.8, 28, 0.012),
  },
  {
    symbol: 'AMZN',
    name: 'Amazon.com Inc. (Simulated)',
    sector: 'Cloud & Commerce',
    basePrice: 196.25,
    changePercent: -0.64,
    dayHigh: 199.1,
    dayLow: 194.8,
    volumeLabel: '35.6M',
    candles: createDeterministicCandles(199, 4.9, 28, 0.017),
  },
  {
    symbol: 'TSLA',
    name: 'Tesla Inc. (Simulated)',
    sector: 'Mobility & Energy',
    basePrice: 242.15,
    changePercent: 2.45,
    dayHigh: 245.7,
    dayLow: 235.4,
    volumeLabel: '58.9M',
    candles: createDeterministicCandles(224, 5.4, 28, 0.026),
  },
  {
    symbol: 'SPY',
    name: 'S&P 500 ETF (Simulated)',
    sector: 'Broad Market Index',
    basePrice: 543.2,
    changePercent: 1.25,
    dayHigh: 544.5,
    dayLow: 538.9,
    volumeLabel: '51.2M',
    candles: createDeterministicCandles(526, 6.1, 28, 0.009),
  },
];

export const PATTERN_GUIDES: PatternGuide[] = [
  {
    id: 'bullish-engulfing',
    name: 'Bullish Engulfing',
    bias: 'Bullish',
    reliability: 'Strong near major support',
    description:
      'A two-candle reversal structure where a larger green candle completely engulfs the prior red candle’s real body after a pullback.',
    howToIdentify: [
      'Occurs following a clear short-term pullback or support test',
      'First candle has a small red body; second opens near/below prior close and closes above prior open',
      'Confirm with rising session volume to verify buyer conviction',
    ],
    candles: [
      {open: 68, high: 71, low: 61, close: 62},
      {open: 60, high: 62, low: 55, close: 56},
      {open: 55, high: 57, low: 50, close: 51},
      {open: 49, high: 64, low: 48, close: 62},
      {open: 62, high: 72, low: 60, close: 70},
    ],
  },
  {
    id: 'hammer-reversal',
    name: 'Hammer Candlestick',
    bias: 'Bullish',
    reliability: 'Moderate to High with follow-through',
    description:
      'A single-candle rejection signal with a compact upper body and a lower shadow at least twice the body height.',
    howToIdentify: [
      'Small body near the upper end of the session range',
      'Lower wick at least 2x the body length showing rejected lows',
      'Wait for the next candle to trade above the Hammer high for confirmation',
    ],
    candles: [
      {open: 74, high: 76, low: 66, close: 67},
      {open: 67, high: 68, low: 58, close: 60},
      {open: 60, high: 62, low: 45, close: 59},
      {open: 60, high: 69, low: 58, close: 67},
      {open: 67, high: 74, low: 65, close: 73},
    ],
  },
  {
    id: 'shooting-star',
    name: 'Shooting Star',
    bias: 'Bearish',
    reliability: 'Strong near overhead resistance',
    description:
      'Appears after an extended rally when buyers push to new highs intraday but sellers force the close back near the open.',
    howToIdentify: [
      'Forms after a sustained upward advance into resistance',
      'Long upper wick (>= 2x body) with minimal lower shadow',
      'Next session closing below the Shooting Star body confirms supply',
    ],
    candles: [
      {open: 48, high: 56, low: 46, close: 55},
      {open: 55, high: 65, low: 54, close: 64},
      {open: 65, high: 80, low: 63, close: 66},
      {open: 65, high: 67, low: 56, close: 57},
      {open: 57, high: 59, low: 50, close: 51},
    ],
  },
  {
    id: 'doji-indecision',
    name: 'Long-Legged Doji',
    bias: 'Neutral / Reversal',
    reliability: 'Context-dependent pause signal',
    description:
      'Open and close settle at virtually the same level after wide swings in both directions, signaling equilibrium between buyers and sellers.',
    howToIdentify: [
      'Thin or flat body where Open ≈ Close',
      'Balanced upper and lower shadows reflecting two-way battle',
      'Most informative at major multi-week support or resistance boundaries',
    ],
    candles: [
      {open: 50, high: 57, low: 49, close: 56},
      {open: 56, high: 63, low: 55, close: 62},
      {open: 62, high: 73, low: 51, close: 62.5},
      {open: 62, high: 66, low: 57, close: 58},
      {open: 58, high: 61, low: 53, close: 54},
    ],
  },
];

export const TECHNICAL_INDICATORS = [
  {
    name: 'EMA 20 / 50 Crossover',
    category: 'Trend Following',
    range: 'Price Overlay',
    description:
      'Exponential Moving Averages weight recent closing prices more heavily. When the faster 20-EMA holds above the 50-EMA with upward slope, trend momentum favors buyers.',
    caution: 'Lags during sideways choppy ranges, creating whipsaws without range filters.',
  },
  {
    name: 'RSI (14-Period)',
    category: 'Momentum Oscillator',
    range: '0 – 100 Scale',
    description:
      'Measures the speed and magnitude of recent gains vs. losses. Values above 70 indicate stretched upside momentum; values below 30 indicate oversold pressure.',
    caution: 'Strong trends can keep RSI above 70 for weeks—never short solely because RSI is high.',
  },
  {
    name: 'MACD (12, 26, 9)',
    category: 'Trend & Momentum',
    range: 'Histogram & Signal Line',
    description:
      'Tracks the spread between two exponential moving averages alongside a 9-period signal line to visualize momentum acceleration and divergence.',
    caution: 'Best paired with horizontal price structure rather than used in isolation.',
  },
  {
    name: 'Average True Range (ATR)',
    category: 'Volatility Gauge',
    range: 'Dollar / Point Range',
    description:
      'Measures average daily high-to-low expansion including overnight gaps, helping learners place stops outside routine market noise.',
    caution: 'ATR measures volatility magnitude, not price direction.',
  },
];

export const MARKET_ARTICLES: MarketArticle[] = [
  {
    id: 'why-risk-reward-beats-win-rate',
    title: 'Why Risk-to-Reward Ratios Matter More Than Win Rate',
    category: 'Risk Management',
    readTime: '5 min read',
    publishedAt: 'Educational Guide',
    summary:
      'How a 40% win rate with 1:2.5 payoff outperforms an 80% win rate paired with oversized losses.',
    body: [
      'Many new market learners chase high win rates by taking small profits quickly and holding losing trades indefinitely hoping they recover. While this produces frequent small green days, one unhedged drawdown can erase months of progress.',
      'By defining a stop-loss invalidation level before entry and targeting at least twice that distance, you align your account math with asymmetric outcomes. Over 100 simulated trades, controlling average loss size dominates short-term accuracy.',
      'Practice computing your R-multiple (profit or loss divided by initial risk) in the TradeMind AI Simulator after every closed paper trade.',
    ],
  },
  {
    id: 'reading-volume-at-breakouts',
    title: 'Using Volume to Separate Real Breakouts from Traps',
    category: 'Technical Analysis',
    readTime: '6 min read',
    publishedAt: 'Educational Guide',
    summary:
      'Learn how institutional participation shows up in volume bars when price tests multi-week resistance.',
    body: [
      'Price breaking above a resistance line on sluggish, below-average volume often lacks broad buyer conviction and slips back into the range.',
      'Conversely, clean range breakouts accompanied by 1.5x or higher average daily volume indicate fresh capital entering the stock. Studying volume alongside candle closes reduces false breakout entries.',
    ],
  },
  {
    id: 'ai-feature-engineering-pitfalls',
    title: 'Three Data Traps Every Quantitative Learner Must Avoid',
    category: 'AI & Quant Education',
    readTime: '7 min read',
    publishedAt: 'Educational Guide',
    summary:
      'Survivorship bias, look-ahead leakage, and excessive parameter tuning explained in plain language.',
    body: [
      'Survivorship bias occurs when historical backtests include only companies that exist today while ignoring delisted or failed firms, artificially inflating historical averages.',
      'Look-ahead bias leaks future session data into past decisions. Always ensure indicators at bar T use strictly information available up to bar T.',
      'Finally, tuning dozens of moving average thresholds until a backtest looks smooth creates curve-fitting—keep rules grounded in clear market logic.',
    ],
  },
];
