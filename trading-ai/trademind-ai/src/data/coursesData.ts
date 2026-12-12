import type {Course} from '@/types';

export const COURSES: Course[] = [
  {
    id: 'stock-market-basics',
    slug: 'stock-market-basics',
    title: 'Stock Market Basics',
    level: 'Beginner',
    category: 'Market Foundations',
    duration: '6h 30m',
    lessonsCount: 4,
    rating: 4.8,
    learnersCount: '12,400 learners',
    thumbnail: '/img/course-stock-basics.jpg',
    shortDescription:
      'Learn how equities work, how orders execute on exchanges, and how to build a disciplined risk foundation.',
    overview:
      'Designed for first-time learners, this course explains what shares represent, how bid-ask spreads function, how market and limit orders behave, and how to read price action without guesswork.',
    instructor: 'Marcus Bennett',
    instructorRole: 'Equities Curriculum Lead',
    outcomes: [
      'Understand share ownership, market capitalization, and sector indices',
      'Distinguish between market, limit, and stop-loss order types',
      'Calculate position size and maximum risk per trade before entry',
      'Read basic daily price bars and trading volume cleanly',
    ],
    lessons: [
      {
        id: 'smb-1',
        title: 'How Stock Exchanges & Shares Work',
        duration: '18 min',
        videoDuration: '12:40',
        summary:
          'Understand equity ownership, primary vs. secondary markets, and how buyers and sellers match on an order book.',
        readingContent: [
          'A share represents a fractional ownership unit in a public corporation. When companies raise capital for expansion, they list shares on regulated exchanges through an Initial Public Offering (IPO).',
          'In the secondary market, investors and traders transact with one another rather than with the company directly. Price discovery occurs continuously through an order book matching bids (buyers) and asks (sellers).',
          'Liquidity measures how easily shares can be bought or sold near the current market price. High-liquidity large-cap stocks typically exhibit tight bid-ask spreads, lowering transaction friction.',
        ],
        keyTakeaways: [
          'Bid price is the highest price a buyer is currently willing to pay.',
          'Ask price is the lowest price a seller is currently willing to accept.',
          'Tighter bid-ask spreads generally indicate higher market liquidity.',
        ],
        quiz: [
          {
            id: 'smb-1-q1',
            question: 'What does the bid-ask spread represent in a stock order book?',
            options: [
              'The difference between the highest buyer bid and lowest seller ask',
              'The annual dividend yield divided by share price',
              'The total number of shares traded during market close',
            ],
            correctIndex: 0,
            explanation:
              'The bid-ask spread is the gap between the highest price a buyer offers (bid) and the lowest price a seller accepts (ask).',
          },
          {
            id: 'smb-1-q2',
            question: 'Why is high liquidity helpful for retail learners and traders?',
            options: [
              'It guarantees a stock will rise every week',
              'It reduces slippage and narrows the bid-ask spread',
              'It eliminates market volatility completely',
            ],
            correctIndex: 1,
            explanation:
              'Higher liquidity means deeper order books, narrower spreads, and cleaner order execution near the quoted price.',
          },
        ],
      },
      {
        id: 'smb-2',
        title: 'Order Types: Market, Limit & Stop-Loss',
        duration: '22 min',
        videoDuration: '15:15',
        summary:
          'Choose the right order type to control execution price, manage slippage, and enforce automated downside protection.',
        readingContent: [
          'A Market Order prioritizes immediate execution over price certainty. It fills against the best available bids or asks right away, which works well in liquid stocks during regular hours.',
          'A Limit Order specifies the maximum price you are willing to pay (buy limit) or minimum price you will accept (sell limit). Execution is not guaranteed if the market moves away, but price control is preserved.',
          'A Stop-Loss Order remains dormant until a trigger price is reached, helping traders cap downside loss objectively instead of relying on emotion during fast market drops.',
        ],
        keyTakeaways: [
          'Use limit orders when price precision matters more than instant fill.',
          'Always define an invalidation level before entering a simulated position.',
          'Stop orders can experience slippage during overnight gaps.',
        ],
        quiz: [
          {
            id: 'smb-2-q1',
            question: 'Which order type guarantees price control rather than immediate execution?',
            options: ['Market Order', 'Limit Order', 'Market-on-Open Order'],
            correctIndex: 1,
            explanation:
              'A Limit Order executes only at your specified limit price or better, giving price certainty.',
          },
        ],
      },
      {
        id: 'smb-3',
        title: 'Reading Stock Tickers, Volume & Valuation Basics',
        duration: '20 min',
        videoDuration: '14:10',
        summary:
          'Decode quote panels, market capitalization, P/E context, and why volume confirms price movement.',
        readingContent: [
          'Market capitalization equals share price multiplied by total shares outstanding. It helps classify businesses into small-cap, mid-cap, and large-cap tiers with distinct volatility profiles.',
          'Trading volume counts the shares exchanged during a session. Price breakouts accompanied by above-average volume reflect broader institutional participation than low-volume moves.',
        ],
        keyTakeaways: [
          'Share price alone does not tell you whether a company is large or expensive.',
          'Volume acts as a participation gauge behind price trends.',
        ],
        quiz: [
          {
            id: 'smb-3-q1',
            question: 'How is a company’s market capitalization calculated?',
            options: [
              'Daily volume multiplied by closing price',
              'Share price multiplied by total outstanding shares',
              'Quarterly revenue minus operating expenses',
            ],
            correctIndex: 1,
            explanation:
              'Market capitalization = Current Share Price × Total Shares Outstanding.',
          },
        ],
      },
      {
        id: 'smb-4',
        title: 'Position Sizing & The 1% Risk Rule',
        duration: '25 min',
        videoDuration: '17:50',
        summary:
          'Learn how disciplined traders size every trade mathematically so no single loss threatens capital longevity.',
        readingContent: [
          'Consistent risk management separates structured study from gambling. Under the 1% risk framework, you risk no more than 1% of total account equity between your entry price and stop-loss level.',
          'Formula: Position Shares = (Account Equity × Risk %) / (Entry Price − Stop Price). Notice that a wider stop requires smaller share size so dollar risk stays constant.',
        ],
        keyTakeaways: [
          'Position size depends on stop-loss distance, not arbitrary round numbers.',
          'Keeping individual losses small preserves psychological clarity.',
        ],
        quiz: [
          {
            id: 'smb-4-q1',
            question:
              'With a $100,000 portfolio and 1% max risk ($1,000), if your entry is $50 and stop-loss is $45 ($5 risk/share), how many shares should you buy?',
            options: ['100 shares', '200 shares', '500 shares'],
            correctIndex: 1,
            explanation:
              '$1,000 maximum risk ÷ $5 risk per share = 200 shares.',
          },
        ],
      },
    ],
  },
  {
    id: 'technical-analysis',
    slug: 'technical-analysis',
    title: 'Technical Analysis',
    level: 'Intermediate',
    category: 'Charting & Indicators',
    duration: '8h 15m',
    lessonsCount: 4,
    rating: 4.7,
    learnersCount: '8,200 learners',
    thumbnail: '/img/course-technical-analysis.png',
    shortDescription:
      'Master candlestick anatomy, market structure, moving averages, RSI, and MACD convergence workflows.',
    overview:
      'Learn to read price structure systematically. You will study multi-timeframe trend alignment, support and resistance zones, Japanese candlestick psychology, and momentum confirmation tools.',
    instructor: 'Elena Rostova',
    instructorRole: 'Senior Technical Analyst',
    outcomes: [
      'Identify bullish and bearish candlestick structures in context',
      'Map high-probability support, resistance, and trend channels',
      'Combine 20/50 EMA crossovers with RSI momentum divergence',
      'Avoid false breakouts using volume and multi-timeframe confirmation',
    ],
    lessons: [
      {
        id: 'ta-1',
        title: 'Candlestick Anatomy & Market Psychology',
        duration: '24 min',
        videoDuration: '16:20',
        summary:
          'Read open, high, low, and close price battles inside every candlestick body and wick.',
        readingContent: [
          'Each candlestick summarizes four data points: Open, High, Low, and Close (OHLC). A green (bullish) candle indicates the close finished higher than the open; a red (bearish) candle indicates the close finished lower.',
          'Long lower wicks near support show buyers absorbed selling pressure intraday, while long upper wicks near resistance warn of supply overhead.',
        ],
        keyTakeaways: [
          'Context matters: a Hammer candle carries more weight after a sustained downtrend.',
          'Wicks reveal rejected price zones during the session.',
        ],
        quiz: [
          {
            id: 'ta-1-q1',
            question: 'What does a long lower wick on a candlestick typically indicate?',
            options: [
              'Sellers pushed price down, but buyers stepped in to drive the close back up',
              'Trading volume was zero during the session',
              'The stock split during market hours',
            ],
            correctIndex: 0,
            explanation:
              'A long lower shadow shows intraday price rejection at lower levels as buyers stepped in before the close.',
          },
        ],
      },
      {
        id: 'ta-2',
        title: 'Support, Resistance & Trend Structure',
        duration: '26 min',
        videoDuration: '18:05',
        summary:
          'Define uptrends (higher highs/lows), downtrends, and horizontal supply-demand zones.',
        readingContent: [
          'Trends move in waves rather than straight lines. An uptrend is objectively defined by a sequence of higher highs and higher lows.',
          'Treat support and resistance as zones rather than exact pennies. Prior broken resistance frequently transitions into new support when retested on lighter pullback volume.',
        ],
        keyTakeaways: [
          'Align trades with the primary trend on the higher timeframe first.',
          'Zones accommodate normal market noise better than single lines.',
        ],
        quiz: [
          {
            id: 'ta-2-q1',
            question: 'How is an uptrend structurally defined?',
            options: [
              'Lower highs and lower lows',
              'Higher highs and higher lows',
              'Flat horizontal price action with declining volume',
            ],
            correctIndex: 1,
            explanation:
              'Higher highs paired with higher lows confirm buyer control across swing cycles.',
          },
        ],
      },
      {
        id: 'ta-3',
        title: 'Moving Averages & Momentum (RSI / MACD)',
        duration: '28 min',
        videoDuration: '19:30',
        summary:
          'Use exponential moving averages for dynamic trend tracking and RSI/MACD to spot momentum shifts.',
        readingContent: [
          'Exponential Moving Averages (EMA) weight recent prices more heavily than Simple Moving Averages (SMA), reacting faster to directional shifts.',
          'The Relative Strength Index (RSI) oscillates between 0 and 100. Readings above 70 suggest extended buying momentum, while divergences between price and RSI can warn of trend exhaustion.',
        ],
        keyTakeaways: [
          'Indicators lag price; use them as confirmation rather than standalone triggers.',
          'EMA slope indicates trend velocity.',
        ],
        quiz: [
          {
            id: 'ta-3-q1',
            question: 'Why does an EMA react faster to recent price changes than an SMA of the same period?',
            options: [
              'EMA applies greater mathematical weight to the most recent closing prices',
              'EMA ignores closing prices and uses only daily volume',
              'SMA only works on weekly charts',
            ],
            correctIndex: 0,
            explanation:
              'Exponential Moving Averages assign exponentially decreasing weights to older bars.',
          },
        ],
      },
      {
        id: 'ta-4',
        title: 'Building a Repeatable Chart Checklist',
        duration: '20 min',
        videoDuration: '13:45',
        summary:
          'Assemble trend direction, key levels, trigger candle, and risk-reward ratio into a pre-trade routine.',
        readingContent: [
          'A structured checklist prevents impulsive entries. Before clicking Buy in the simulator, verify: (1) Higher-timeframe trend, (2) Proximity to key level, (3) Minimum 1:2 risk-to-reward ratio.',
        ],
        keyTakeaways: [
          'A 1:2 risk-to-reward ratio remains profitable even at a 40% win rate.',
          'Document every simulated trade rationale in a journal.',
        ],
        quiz: [
          {
            id: 'ta-4-q1',
            question:
              'With an average risk-to-reward ratio of 1:2, what is the breakeven win rate (excluding fees)?',
            options: ['33.3%', '50.0%', '66.7%'],
            correctIndex: 0,
            explanation:
              'At 1:2 R:R, 1 winning trade (+2R) offsets 2 losing trades (-2R), yielding breakeven at 1/3 = 33.3%.',
          },
        ],
      },
    ],
  },
  {
    id: 'ai-trading-strategies',
    slug: 'ai-trading-strategies',
    title: 'AI Trading Strategies',
    level: 'Advanced',
    category: 'Quantitative & AI',
    duration: '9h 40m',
    lessonsCount: 4,
    rating: 4.9,
    learnersCount: '6,100 learners',
    thumbnail: '/img/course-ai-strategies.png',
    shortDescription:
      'Explore feature engineering for equities, volatility regime detection, backtesting discipline, and avoiding overfitting.',
    overview:
      'Understand how modern AI and statistical models assist market research—from sentiment scoring and volatility clustering to walk-forward validation—while recognizing model limits and risk controls.',
    instructor: 'Dr. Aris Thorne',
    instructorRole: 'Quantitative Research Educator',
    outcomes: [
      'Design clean price, momentum, and volatility features without look-ahead bias',
      'Classify market regimes (trending vs. mean-reverting) quantitatively',
      'Evaluate strategies using Sharpe ratio, drawdown, and profit factor',
      'Spot data leakage and overfitting traps in backtested equity curves',
    ],
    lessons: [
      {
        id: 'ai-1',
        title: 'How AI Assists Modern Market Analysis',
        duration: '25 min',
        videoDuration: '17:00',
        summary:
          'Separate realistic statistical pattern recognition from hype—what machine learning can and cannot forecast.',
        readingContent: [
          'Financial time series have low signal-to-noise ratios compared to static datasets. Effective AI workflows focus on regime classification, anomaly detection, and earnings transcript summarization rather than claiming crystal-ball price predictions.',
          'Always evaluate AI research outputs alongside human risk controls and fundamental context.',
        ],
        keyTakeaways: [
          'Markets are non-stationary; statistical relationships evolve over time.',
          'AI works best as a decision-support filter, not blind automation.',
        ],
        quiz: [
          {
            id: 'ai-1-q1',
            question: 'Why are financial time series challenging for standard machine learning models?',
            options: [
              'They are non-stationary with a low signal-to-noise ratio',
              'Stock prices never change from day to day',
              'Computers cannot process decimal numbers',
            ],
            correctIndex: 0,
            explanation:
              'Market regimes shift continuously and contain heavy random noise, making naive curve-fitting fragile.',
          },
        ],
      },
      {
        id: 'ai-2',
        title: 'Avoiding Overfitting & Look-Ahead Bias',
        duration: '30 min',
        videoDuration: '21:15',
        summary:
          'Learn why immaculate backtests often fail out-of-sample and how walk-forward testing prevents false confidence.',
        readingContent: [
          'Look-ahead bias occurs when a simulation accidentally uses future data (such as a day’s closing price to trigger an intraday signal before the close).',
          'Out-of-sample testing reserves unseen historical periods to verify whether a rule generalizes beyond the training window.',
        ],
        keyTakeaways: [
          'Simpler rules with fewer parameters typically generalize better.',
          'Always reserve out-of-sample data before trusting a strategy metric.',
        ],
        quiz: [
          {
            id: 'ai-2-q1',
            question: 'What is look-ahead bias in strategy backtesting?',
            options: [
              'Using information in a historical simulation that would not have been available at the trade decision time',
              'Checking the economic calendar before market open',
              'Using a 200-day moving average on a daily chart',
            ],
            correctIndex: 0,
            explanation:
              'Look-ahead bias leaks future knowledge into past decisions, inflating simulated returns unrealistically.',
          },
        ],
      },
      {
        id: 'ai-3',
        title: 'Volatility Regimes & ATR Risk Scaling',
        duration: '24 min',
        videoDuration: '16:50',
        summary:
          'Adapt position sizing dynamically using Average True Range (ATR) when market volatility expands.',
        readingContent: [
          'Volatility clusters: calm periods tend to persist, and turbulent sessions often trigger further swings. Average True Range (ATR) measures typical candle expansion including gaps.',
          'Volatility-adjusted sizing shrinks share counts during high-ATR weeks and normalizes exposure during calmer regimes.',
        ],
        keyTakeaways: [
          'ATR quantifies daily price range expansion objectively.',
          'Adaptive sizing smooths portfolio drawdown.',
        ],
        quiz: [
          {
            id: 'ai-3-q1',
            question: 'When ATR doubles on a stock you follow, how should a volatility-scaled position size respond?',
            options: [
              'Double the share count',
              'Reduce the share count by roughly half to keep dollar volatility steady',
              'Remove all stop-losses',
            ],
            correctIndex: 1,
            explanation:
              'Scaling inversely with ATR keeps total portfolio dollar risk roughly constant across volatility regimes.',
          },
        ],
      },
      {
        id: 'ai-4',
        title: 'Evaluating Performance: Sharpe Ratio & Drawdown',
        duration: '22 min',
        videoDuration: '15:10',
        summary:
          'Measure risk-adjusted return and maximum peak-to-trough drawdown across simulated portfolios.',
        readingContent: [
          'Total return without risk context is misleading. Two strategies returning 18% behave very differently if one suffers a 42% drawdown while the other limits drawdown to 9%.',
          'The Sharpe Ratio evaluates excess return per unit of return volatility, while Maximum Drawdown measures the worst peak-to-valley drop.',
        ],
        keyTakeaways: [
          'Always inspect maximum drawdown before celebrating total return.',
          'Recovery from a 50% loss requires a +100% gain.',
        ],
        quiz: [
          {
            id: 'ai-4-q1',
            question: 'If a portfolio suffers a 50% drawdown, what percentage gain is needed just to return to breakeven?',
            options: ['50%', '75%', '100%'],
            correctIndex: 2,
            explanation:
              'Dropping from $100,000 to $50,000 (-50%) requires gaining $50,000 on $50,000 (+100%) to recover.',
          },
        ],
      },
    ],
  },
  {
    id: 'risk-management-psychology',
    slug: 'risk-management-psychology',
    title: 'Risk Management & Trading Psychology',
    level: 'Beginner',
    category: 'Risk & Mindset',
    duration: '4h 50m',
    lessonsCount: 3,
    rating: 4.9,
    learnersCount: '9,150 learners',
    thumbnail: '/img/trader-mentorship.png',
    shortDescription:
      'Build emotional discipline, eliminate revenge trading, and master expectancy math for long-term consistency.',
    overview:
      'Most beginner setbacks stem from oversized positions and emotional reactions rather than chart reading. Learn practical frameworks to keep decisions objective.',
    instructor: 'Nadia Chen',
    instructorRole: 'Behavioral Finance Coach',
    outcomes: [
      'Compute mathematical expectancy across winning and losing trades',
      'Identify FOMO, loss aversion, and revenge trading triggers early',
      'Run a structured weekly trading journal review',
    ],
    lessons: [
      {
        id: 'rmp-1',
        title: 'Expectancy Math & Drawdown Survival',
        duration: '20 min',
        videoDuration: '14:00',
        summary: 'Calculate positive expectancy and understand why losing streaks are statistically normal.',
        readingContent: [
          'Expectancy = (Win Rate × Average Win) − (Loss Rate × Average Loss). Even a profitable system experiences clusters of 5–7 consecutive losses over 100 trades.',
          'Sizing small ensures statistical losing streaks remain recoverable.',
        ],
        keyTakeaways: [
          'Process quality matters more than any single trade outcome.',
          'Expectancy combines both probability and payoff size.',
        ],
        quiz: [
          {
            id: 'rmp-1-q1',
            question: 'Which two variables determine a strategy’s mathematical expectancy?',
            options: [
              'Win/loss probability and average win/loss size',
              'Ticker symbol length and screen color',
              'Number of monitors and news headlines',
            ],
            correctIndex: 0,
            explanation:
              'Expectancy weights both how often you win and how much you make versus lose on average.',
          },
        ],
      },
      {
        id: 'rmp-2',
        title: 'Overcoming FOMO & Loss Aversion',
        duration: '19 min',
        videoDuration: '13:20',
        summary: 'Recognize cognitive biases and replace impulsive entries with rule-based execution.',
        readingContent: [
          'Fear Of Missing Out (FOMO) pushes learners to chase extended green candles right before pullbacks. Pre-defining entry alerts prevents chasing.',
        ],
        keyTakeaways: [
          'Missing a trade costs $0; chasing an invalid setup risks real capital.',
          'Wait for price to return to your planned level.',
        ],
        quiz: [
          {
            id: 'rmp-2-q1',
            question: 'What is the most effective antidote to FOMO when a stock rallies sharply without you?',
            options: [
              'Immediately buy double your usual size',
              'Wait for a structured pullback or move on to the next checklist setup',
              'Remove your stop-loss so you do not get stopped out',
            ],
            correctIndex: 1,
            explanation:
              'Patience preserves favorable risk-to-reward rather than buying into overextended price spikes.',
          },
        ],
      },
      {
        id: 'rmp-3',
        title: 'Journaling & Post-Trade Review',
        duration: '22 min',
        videoDuration: '15:40',
        summary: 'Turn every simulated trade into actionable feedback using a repeatable review loop.',
        readingContent: [
          'Log entry reason, stop level, target, emotional state, and outcome. Reviewing 20 logged trades reveals patterns invisible in the heat of the moment.',
        ],
        keyTakeaways: [
          'Tag rule-following trades separately from impulsive trades.',
          'Review weekly metrics on weekends when markets are closed.',
        ],
        quiz: [
          {
            id: 'rmp-3-q1',
            question: 'Why should a trading journal record whether you followed your plan, not just profit/loss?',
            options: [
              'Good process can still lose occasionally, and bad habits can get lucky—tracking rules builds lasting skill',
              'Journals are only for tax filing',
              'Profit/loss does not matter at all over 500 trades',
            ],
            correctIndex: 0,
            explanation:
              'Separating process adherence from short-term luck reinforces repeatable habits.',
          },
        ],
      },
    ],
  },
  {
    id: 'swing-trading-playbooks',
    slug: 'swing-trading-playbooks',
    title: 'Multi-Day Swing Trading Playbooks',
    level: 'Intermediate',
    category: 'Trading Playbooks',
    duration: '7h 10m',
    lessonsCount: 3,
    rating: 4.8,
    learnersCount: '5,400 learners',
    thumbnail: '/img/insights-mobile-terminal.jpg',
    shortDescription:
      'Capture multi-day equity trends using end-of-day scanning, pullback entries, and trailing stop management.',
    overview:
      'Ideal for learners balancing full-time work or study, swing trading focuses on daily chart setups rather than minute-by-minute screen watching.',
    instructor: 'Elena Rostova',
    instructorRole: 'Senior Technical Analyst',
    outcomes: [
      'Screen stocks for clean trend leaders above the 50-day moving average',
      'Time pullback continuations with tight invalidation levels',
      'Manage overnight earnings and gap risk responsibly',
    ],
    lessons: [
      {
        id: 'stp-1',
        title: 'End-of-Day Screening & Watchlist Curation',
        duration: '23 min',
        videoDuration: '16:10',
        summary: 'Filter thousands of tickers down to 5–8 clean daily charts in 20 minutes each evening.',
        readingContent: [
          'Focus on liquid stocks trading above rising 50-day and 200-day moving averages with steady institutional volume.',
        ],
        keyTakeaways: [
          'A focused 8-ticker watchlist beats scanning 200 random charts.',
          'Avoid holding unknown binary earnings events without a deliberate plan.',
        ],
        quiz: [
          {
            id: 'stp-1-q1',
            question: 'Why do swing traders check upcoming corporate earnings dates before opening a multi-day trade?',
            options: [
              'Earnings releases can cause large overnight price gaps past stop-loss orders',
              'Exchanges close for a month after earnings',
              'Dividends double after every report',
            ],
            correctIndex: 0,
            explanation:
              'Overnight earnings gaps can bypass stop orders and alter expected risk.',
          },
        ],
      },
      {
        id: 'stp-2',
        title: 'Pullback Entries in Leading Sectors',
        duration: '25 min',
        videoDuration: '17:45',
        summary: 'Enter orderly pullbacks into rising moving averages instead of chasing vertical spikes.',
        readingContent: [
          'Strong stocks frequently pause for 3–5 days on contracting volume before resuming higher.',
        ],
        keyTakeaways: [
          'Declining volume during pullbacks indicates light profit-taking rather than heavy distribution.',
        ],
        quiz: [
          {
            id: 'stp-2-q1',
            question: 'What volume behavior is typically constructive during a healthy pullback inside an uptrend?',
            options: [
              'Lighter, contracting volume compared to the prior advance',
              'Record spike in selling volume',
              'Zero trades for five days',
            ],
            correctIndex: 0,
            explanation:
              'Contracting pullback volume shows sellers are not aggressively liquidating.',
          },
        ],
      },
      {
        id: 'stp-3',
        title: 'Scaling Out & Trailing Stops',
        duration: '21 min',
        videoDuration: '14:30',
        summary: 'Lock in partial gains at 2R while letting remaining shares ride extended trends.',
        readingContent: [
          'Trailing stops under prior swing lows or the 20-day EMA let winners compound without surrendering entire gains.',
        ],
        keyTakeaways: [
          'Raise stops only in the direction of the trade—never widen risk.',
        ],
        quiz: [
          {
            id: 'stp-3-q1',
            question: 'What is the golden rule of adjusting a stop-loss on an open long position?',
            options: [
              'Only trail the stop upward to protect gains, never lower it to give a losing trade more room',
              'Move it lower whenever price approaches it',
              'Delete it after 24 hours',
            ],
            correctIndex: 0,
            explanation:
              'Lowering a stop increases planned loss and breaks risk discipline.',
          },
        ],
      },
    ],
  },
  {
    id: 'algorithmic-risk-systems',
    slug: 'algorithmic-risk-systems',
    title: 'Algorithmic Risk & Portfolio Systems',
    level: 'Advanced',
    category: 'Quantitative & AI',
    duration: '8h 00m',
    lessonsCount: 3,
    rating: 4.8,
    learnersCount: '3,950 learners',
    thumbnail: '/img/hero-ai-trading.jpg',
    shortDescription:
      'Construct correlated-asset guardrails, portfolio heat limits, and systematic rebalancing rules.',
    overview:
      'Take your systems thinking to portfolio level. Learn how sector correlation spikes during selloffs and how systematic exposure caps protect equity.',
    instructor: 'Dr. Aris Thorne',
    instructorRole: 'Quantitative Research Educator',
    outcomes: [
      'Measure cross-position correlation and sector concentration risk',
      'Enforce total portfolio heat caps (e.g., max 6% open risk)',
      'Design systematic rebalancing thresholds',
    ],
    lessons: [
      {
        id: 'ars-1',
        title: 'Correlation & Hidden Sector Concentration',
        duration: '26 min',
        videoDuration: '18:30',
        summary: 'Why holding five semiconductor stocks behaves like one oversized concentrated bet.',
        readingContent: [
          'Holding five highly correlated tech stocks with 1% risk each can behave like a single 5% position during sector-wide news.',
        ],
        keyTakeaways: [
          'Diversify across uncorrelated industries and factors.',
        ],
        quiz: [
          {
            id: 'ars-1-q1',
            question: 'Why does high correlation across open positions increase portfolio risk?',
            options: [
              'Correlated positions tend to draw down simultaneously during macro shocks',
              'Correlation eliminates trading commissions',
              'Correlated stocks always move in opposite directions',
            ],
            correctIndex: 0,
            explanation:
              'When assets have +0.85 correlation, losses cluster together during market selloffs.',
          },
        ],
      },
      {
        id: 'ars-2',
        title: 'Portfolio Heat & Exposure Caps',
        duration: '24 min',
        videoDuration: '16:40',
        summary: 'Cap total open stop-loss exposure across all concurrent positions.',
        readingContent: [
          'Total portfolio heat sums the dollar distance from entry to stop across every open trade. Capping heat at 5–6% prevents catastrophic single-week drawdowns.',
        ],
        keyTakeaways: [
          'Once portfolio heat hits your ceiling, wait for a stop to move to breakeven before adding new trades.',
        ],
        quiz: [
          {
            id: 'ars-2-q1',
            question: 'What does "portfolio heat" measure?',
            options: [
              'The combined dollar risk if every open position hit its stop-loss simultaneously',
              'The CPU temperature of a trading workstation',
              'Total annual dividend income',
            ],
            correctIndex: 0,
            explanation:
              'Portfolio heat aggregates total open risk across all active stop-loss distances.',
          },
        ],
      },
      {
        id: 'ars-3',
        title: 'Systematic Rebalancing Frameworks',
        duration: '22 min',
        videoDuration: '15:05',
        summary: 'Apply calendar and drift-band rebalancing to keep target risk allocations intact.',
        readingContent: [
          'Drift-band rebalancing triggers adjustments only when an allocation deviates beyond a threshold (e.g., ±5%), minimizing unnecessary turnover.',
        ],
        keyTakeaways: [
          'Threshold rebalancing balances discipline against transaction drag.',
        ],
        quiz: [
          {
            id: 'ars-3-q1',
            question: 'What advantage does tolerance-band rebalancing have over rigid daily rebalancing?',
            options: [
              'It trims turnover and only rebalances when asset weights drift meaningfully',
              'It guarantees zero market volatility',
              'It doubles leverage automatically',
            ],
            correctIndex: 0,
            explanation:
              'Tolerance bands avoid unnecessary micro-trades while keeping long-term weights aligned.',
          },
        ],
      },
    ],
  },
];
