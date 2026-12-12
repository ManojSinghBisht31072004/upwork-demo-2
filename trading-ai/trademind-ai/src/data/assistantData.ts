export interface KnowledgeTopic {
  id: string;
  keywords: string[];
  topicTag: string;
  title: string;
  explanation: string;
  keyPoints: string[];
  formula?: string;
}

export const AI_STARTER_PROMPTS = [
  'Explain bullish engulfing candlestick patterns',
  'How do I calculate position size with the 1% risk rule?',
  'What is the difference between RSI and MACD?',
  'Explain market orders vs. limit orders',
  'What does market capitalization tell an investor?',
  'How does AI help with trading education without predicting the future?',
];

export const AI_KNOWLEDGE_BASE: KnowledgeTopic[] = [
  {
    id: 'candlestick-patterns',
    keywords: ['candle', 'candlestick', 'engulfing', 'hammer', 'doji', 'wick', 'pattern'],
    topicTag: 'Candlestick Patterns',
    title: 'Reading Candlestick Patterns in Market Context',
    explanation:
      'Candlesticks display four key prices for a session: Open, High, Low, and Close (OHLC). A Bullish Engulfing pattern forms when a larger green candle completely wraps the body of a prior red candle near support, showing buyers overcame recent selling pressure. A Hammer shows a long lower wick where intraday sellers were rejected.',
    keyPoints: [
      'Never trade a candlestick pattern in isolation—check if it forms at support, resistance, or a moving average.',
      'Long wicks reflect price rejection; large solid bodies reflect directional conviction.',
      'Higher session volume adds confirmation to reversal candles.',
    ],
  },
  {
    id: 'risk-management',
    keywords: ['risk', 'position size', 'stop', 'stop-loss', 'drawdown', '1%', 'money management', 'capital'],
    topicTag: 'Risk Management',
    title: 'Position Sizing & Protecting Capital',
    explanation:
      'The 1% risk rule caps your maximum planned loss on any single trade at 1% of total portfolio equity. Instead of picking arbitrary share counts, you divide your allowed dollar risk by the distance between your entry price and stop-loss level.',
    keyPoints: [
      'Define your stop-loss invalidation price before clicking Buy.',
      'Wider stop distances require smaller share quantities so dollar risk stays constant.',
      'Limiting drawdowns protects emotional clarity—a 50% loss requires a +100% gain just to break even.',
    ],
    formula: 'Shares = (Account Equity × Risk %) ÷ (Entry Price − Stop-Loss Price)',
  },
  {
    id: 'technical-indicators',
    keywords: ['rsi', 'macd', 'ema', 'sma', 'moving average', 'indicator', 'momentum', 'bollinger', 'atr'],
    topicTag: 'Technical Analysis',
    title: 'How RSI, MACD, and Moving Averages Work Together',
    explanation:
      'Technical indicators summarize historical price and volume mathematically. Exponential Moving Averages (EMA) smooth trend direction while giving higher weight to recent closes. RSI (0–100) measures momentum speed, while MACD tracks the convergence/divergence between two EMAs.',
    keyPoints: [
      'Indicators are lagging confirmations—price structure and support/resistance always come first.',
      'RSI > 70 signals strong upside momentum (not an automatic sell trigger in a strong uptrend).',
      'ATR helps set stops outside typical daily volatility noise.',
    ],
    formula: 'RSI = 100 − [100 ÷ (1 + Average Gain / Average Loss)]',
  },
  {
    id: 'orders-terminology',
    keywords: ['market order', 'limit order', 'bid', 'ask', 'spread', 'liquidity', 'volume', 'slippage'],
    topicTag: 'Trading Terminology',
    title: 'Order Types, Bid-Ask Spread & Execution Mechanics',
    explanation:
      'On an exchange order book, the Bid is the highest price buyers are offering and the Ask is the lowest price sellers will accept. A Market Order executes immediately at current book prices (prioritizing speed), while a Limit Order executes only at your specified price or better (prioritizing price control).',
    keyPoints: [
      'Tighter bid-ask spreads occur in high-volume stocks and reduce transaction friction.',
      'Use Limit Orders in thinner stocks or volatile opens to prevent unexpected slippage.',
      'Stop-Loss orders trigger market exits when a predefined price threshold breaks.',
    ],
  },
  {
    id: 'fundamentals',
    keywords: ['market cap', 'fundamental', 'p/e', 'valuation', 'earnings', 'dividend', 'stock market', 'shares', 'ipo'],
    topicTag: 'Stock Market Fundamentals',
    title: 'Core Equity Fundamentals & Valuation',
    explanation:
      'Owning shares represents fractional ownership in a business. Market Capitalization equals share price times total shares outstanding—telling you the market’s valuation of the entire company, not just a single share’s ticket price. Earnings reports, revenue growth, and P/E ratios help compare businesses within the same sector.',
    keyPoints: [
      'A $500 stock can represent a smaller company than a $40 stock depending on share count.',
      'Quarterly earnings releases often trigger large overnight price gaps.',
      'Compare valuation multiples against sector peers and growth rates.',
    ],
    formula: 'Market Cap = Current Share Price × Total Outstanding Shares',
  },
  {
    id: 'ai-concepts',
    keywords: ['ai', 'machine learning', 'algorithm', 'backtest', 'overfitting', 'predict', 'signal'],
    topicTag: 'AI & Quantitative Concepts',
    title: 'AI in Trading Education vs. Realistic Expectations',
    explanation:
      'In quantitative finance, AI helps summarize earnings filings, classify market volatility regimes, and audit trade journals for behavioral biases. However, no AI model can guarantee future stock prices because markets continuously adapt to new macro information and participant behavior.',
    keyPoints: [
      'Beware of "guaranteed signal" claims—educational AI teaches analysis frameworks, not financial advice.',
      'Backtests must guard against overfitting and look-ahead bias using out-of-sample testing.',
      'Combine data-driven screening with strict human risk limits.',
    ],
  },
];

export const HOME_FAQS = [
  {
    question: 'Is TradeMind AI providing real-money brokerage or financial advice?',
    answer:
      'No. TradeMind AI is strictly an educational platform. All market charts, AI assistant explanations, and trading simulator balances ($100,000 virtual funds) are designed for learning concepts and practicing risk-free execution—never personalized investment advice or live trading.',
  },
  {
    question: 'How does the AI Learning Assistant work in this prototype?',
    answer:
      'In this frontend prototype, the AI Learning Assistant runs a clearly labelled structured educational demo engine covering fundamentals, candlestick anatomy, technical indicators, and risk management. The service layer is cleanly abstracted so you can plug in your own secure server-side LLM endpoint via environment configuration.',
  },
  {
    question: 'Are the stock prices in the Trading Simulator live market feeds?',
    answer:
      'All quotes, candlesticks, and portfolio calculations in the simulator use deterministic simulated educational data so you can practice buying, selling, and stepping candles forward at any time without brokerage dependencies.',
  },
  {
    question: 'Do I need prior finance experience to start?',
    answer:
      'Not at all. Start with Stock Market Basics and Risk Management & Trading Psychology before progressing into Technical Analysis and AI Trading Strategies.',
  },
  {
    question: 'Where is my course progress and virtual portfolio stored?',
    answer:
      'Your completed lessons, quiz scores, saved courses, and simulated portfolio state are persisted locally in your browser via localStorage. For multi-device cloud sync in production, the README documents how to wire a backend database and authentication.',
  },
];
