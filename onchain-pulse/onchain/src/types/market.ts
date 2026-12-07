export type NetworkId = 'ethereum' | 'solana' | 'base' | 'bsc';

export type NetworkFilter = 'all' | NetworkId;

export type TimeRange = '1H' | '24H' | '7D' | '30D' | '90D' | '1Y';

export type TokenCategory =
  | 'Layer 1'
  | 'DeFi'
  | 'Layer 2'
  | 'Meme'
  | 'AI & Compute'
  | 'Gaming'
  | 'Infra';

export interface NetworkInfo {
  id: NetworkId;
  name: string;
  shortName: string;
  color: string;
  explorerName: string;
  explorerBaseUrl: string;
}

export interface Token {
  id: string;
  name: string;
  symbol: string;
  network: NetworkId;
  category: TokenCategory;
  price: number;
  change1h: number;
  change24h: number;
  change7d: number;
  marketCap: number;
  fdv: number;
  volume24h: number;
  liquidity: number;
  txns24h: number;
  buys24h: number;
  sells24h: number;
  holders: number;
  holderGrowth24h: number;
  ageDays: number;
  ageLabel: string;
  contractAddress: string;
  dexName: string;
  lpLockedPct: number;
  circulatingSupply: number;
  totalSupply: number;
  ath: number;
  atl: number;
  websiteUrl: string;
  twitterHandle: string;
  isNewListing?: boolean;
  sparkline: number[];
  accentColor: string;
  description: string;
}

export interface TokenPair {
  id: string;
  baseTokenId?: string;
  baseName: string;
  baseSymbol: string;
  quoteSymbol: string;
  pairLabel: string;
  dex: string;
  network: NetworkId;
  ageMinutes: number;
  ageLabel: string;
  initialLiquidity: number;
  currentLiquidity: number;
  volume24h: number;
  txns24h: number;
  buys24h: number;
  sells24h: number;
  priceUsd: number;
  priceChange24h: number;
  holders: number;
  pairAddress: string;
  tokenAddress: string;
}

export interface TokenTransaction {
  id: string;
  txHash: string;
  type: 'buy' | 'sell';
  wallet: string;
  amountUsd: number;
  tokenAmount: number;
  priceUsd: number;
  timestamp: string;
  timeAgo: string;
}

export interface TokenHolder {
  rank: number;
  address: string;
  label?: string;
  balance: number;
  valueUsd: number;
  sharePct: number;
}

export interface PricePoint {
  label: string;
  timestamp: number;
  price: number;
  volume: number;
  marketCap?: number;
}

export interface CandlePoint {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface CategoryPerformance {
  category: string;
  change24h: number;
  volume24h: number;
  marketCap: number;
  topTokenSymbol: string;
  color: string;
}

export interface NetworkStats {
  id: NetworkId;
  name: string;
  txns24h: number;
  txnsDeltaPct: number;
  volume24h: number;
  tvl: number;
  activeAddresses: number;
  trackedTokens: number;
}

export interface MarketOverviewMetrics {
  totalMarketCap: number;
  marketCapChange24h: number;
  volume24h: number;
  volumeChange24h: number;
  btcDominance: number;
  btcDominanceChange: number;
  trackedTokens: number;
  trackedTokensDeltaPct: number;
  sentimentScore: number;
  sentimentLabel: 'Extreme Fear' | 'Fear' | 'Neutral' | 'Greed' | 'Extreme Greed';
  gainersCount: number;
  losersCount: number;
  marketCapSparkline: number[];
  volumeSparkline: number[];
  btcDomSparkline: number[];
  tokensSparkline: number[];
}

export type MarketCapFilter = 'all' | 'micro' | 'mid' | 'large' | 'mega';
export type VolumeFilter = 'all' | '1m' | '10m' | '100m' | '1b';
export type LiquidityFilter = 'all' | '1m' | '10m' | '50m';
export type ChangeFilter = 'all' | 'gainers' | 'hot' | 'losers' | 'pullback';
export type AgeFilter = 'all' | '7d' | '30d' | '1y' | 'mature';

export interface ScreenerFilters {
  search: string;
  network: NetworkFilter;
  marketCap: MarketCapFilter;
  volume: VolumeFilter;
  liquidity: LiquidityFilter;
  change24h: ChangeFilter;
  age: AgeFilter;
  category: TokenCategory | 'all';
}

export interface FilterPreset {
  id: string;
  name: string;
  filters: ScreenerFilters;
  isBuiltIn?: boolean;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  timeAgo: string;
  tokenId?: string;
  severity: 'positive' | 'negative' | 'info';
  read: boolean;
}

export interface UserSettings {
  theme: 'dark' | 'light';
  defaultNetwork: NetworkFilter;
  defaultTimeRange: TimeRange;
  currency: 'USD' | 'EUR' | 'BTC';
  compactRows: boolean;
  simulatedPulse: boolean;
}

export interface ServiceResponse<T> {
  data: T;
  isDemoData: true;
  source: 'local-mock-dataset';
  timestamp: string;
}
