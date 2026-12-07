import { MOCK_NEW_PAIRS, MOCK_TOKENS } from '@/data/mockMarketData';
import type {
  NetworkFilter,
  ServiceResponse,
  Token,
  TokenHolder,
  TokenPair,
  TokenTransaction,
} from '@/types/market';
import { wrapDemoResponse } from './apiClient';

export type TrendingTab = 'volume' | 'price' | 'txns' | 'holders';

function seededNumber(seedStr: string, index: number): number {
  let hash = 2166136261;
  const input = `${seedStr}-${index}`;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return ((hash >>> 0) % 10000) / 10000;
}

function makeWallet(seed: string, idx: number, isSolana: boolean): string {
  const hexChars = '0123456789abcdef';
  const b58Chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  if (isSolana) {
    let addr = '';
    for (let i = 0; i < 44; i++) {
      addr += b58Chars[Math.floor(seededNumber(seed, idx * 50 + i) * b58Chars.length)];
    }
    return addr;
  }
  let addr = '0x';
  for (let i = 0; i < 40; i++) {
    addr += hexChars[Math.floor(seededNumber(seed, idx * 50 + i) * hexChars.length)];
  }
  return addr;
}

export const tokenService = {
  getAllTokens(network: NetworkFilter = 'all'): ServiceResponse<Token[]> {
    const filtered =
      network === 'all' ? MOCK_TOKENS : MOCK_TOKENS.filter((t) => t.network === network);
    return wrapDemoResponse(filtered);
  },

  getTokenById(id: string): ServiceResponse<Token | undefined> {
    const found = MOCK_TOKENS.find((t) => t.id.toLowerCase() === id.toLowerCase());
    return wrapDemoResponse(found);
  },

  searchTokens(query: string): ServiceResponse<Token[]> {
    const q = query.trim().toLowerCase();
    if (!q) return wrapDemoResponse([]);
    const matches = MOCK_TOKENS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.symbol.toLowerCase().includes(q) ||
        t.contractAddress.toLowerCase().includes(q),
    );
    return wrapDemoResponse(matches.slice(0, 8));
  },

  getTrendingTokens(
    mode: TrendingTab = 'volume',
    network: NetworkFilter = 'all',
  ): ServiceResponse<Token[]> {
    const pool =
      network === 'all' ? [...MOCK_TOKENS] : MOCK_TOKENS.filter((t) => t.network === network);

    pool.sort((a, b) => {
      switch (mode) {
        case 'price':
          return b.change24h - a.change24h;
        case 'txns':
          return b.txns24h - a.txns24h;
        case 'holders':
          return b.holderGrowth24h - a.holderGrowth24h;
        case 'volume':
        default:
          return b.volume24h - a.volume24h;
      }
    });

    return wrapDemoResponse(pool);
  },

  getTopGainers(network: NetworkFilter = 'all', limit = 5): ServiceResponse<Token[]> {
    const pool =
      network === 'all' ? [...MOCK_TOKENS] : MOCK_TOKENS.filter((t) => t.network === network);
    return wrapDemoResponse(pool.sort((a, b) => b.change24h - a.change24h).slice(0, limit));
  },

  getTopLosers(network: NetworkFilter = 'all', limit = 5): ServiceResponse<Token[]> {
    const pool =
      network === 'all' ? [...MOCK_TOKENS] : MOCK_TOKENS.filter((t) => t.network === network);
    return wrapDemoResponse(pool.sort((a, b) => a.change24h - b.change24h).slice(0, limit));
  },

  getRecentlyAddedTokens(network: NetworkFilter = 'all', limit = 5): ServiceResponse<Token[]> {
    const pool =
      network === 'all' ? [...MOCK_TOKENS] : MOCK_TOKENS.filter((t) => t.network === network);
    return wrapDemoResponse(pool.sort((a, b) => a.ageDays - b.ageDays).slice(0, limit));
  },

  getRelatedTokens(token: Token, limit = 4): ServiceResponse<Token[]> {
    const related = MOCK_TOKENS.filter(
      (t) => t.id !== token.id && (t.category === token.category || t.network === token.network),
    ).slice(0, limit);
    return wrapDemoResponse(related);
  },

  getNewPairs(network: NetworkFilter = 'all'): ServiceResponse<TokenPair[]> {
    const pairs =
      network === 'all'
        ? [...MOCK_NEW_PAIRS]
        : MOCK_NEW_PAIRS.filter((p) => p.network === network);
    return wrapDemoResponse(pairs.sort((a, b) => a.ageMinutes - b.ageMinutes));
  },

  getTokenTransactions(token: Token, count = 14): ServiceResponse<TokenTransaction[]> {
    const isSol = token.network === 'solana';
    const buyRatio = token.buys24h / Math.max(1, token.txns24h);
    const txns: TokenTransaction[] = Array.from({ length: count }, (_, idx) => {
      const r1 = seededNumber(token.id, idx * 3 + 1);
      const r2 = seededNumber(token.id, idx * 3 + 2);
      const type: 'buy' | 'sell' = r1 < buyRatio ? 'buy' : 'sell';
      const amountUsd = Math.round((850 + r2 * 48500) * (token.marketCap > 10e9 ? 2.4 : 1));
      const priceVariance = 1 + (r1 - 0.5) * 0.008;
      const priceUsd = token.price * priceVariance;
      const tokenAmount = amountUsd / Math.max(priceUsd, 0.0000001);
      const minsAgo = idx * 3 + Math.floor(r2 * 3) + 1;

      return {
        id: `${token.id}-tx-${idx}`,
        txHash: makeWallet(`${token.id}-txhash`, idx + 10, isSol),
        type,
        wallet: makeWallet(`${token.id}-wallet`, idx + 40, isSol),
        amountUsd,
        tokenAmount,
        priceUsd,
        timestamp: new Date(Date.now() - minsAgo * 60_000).toISOString(),
        timeAgo: minsAgo < 60 ? `${minsAgo}m ago` : `${Math.floor(minsAgo / 60)}h ago`,
      };
    });

    return wrapDemoResponse(txns);
  },

  getTopHolders(token: Token): ServiceResponse<TokenHolder[]> {
    const isSol = token.network === 'solana';
    const labels = [
      `${token.dexName} Pool`,
      'Protocol Treasury',
      'Market Maker Vault',
      'Institutional Custody',
      'Staking Contract',
      undefined,
      undefined,
      undefined,
    ];
    const shares = [14.8, 9.2, 5.4, 4.1, 3.2, 2.1, 1.6, 1.2];

    const holders: TokenHolder[] = shares.map((share, idx) => {
      const jitter = (seededNumber(token.id, idx + 90) - 0.5) * 0.8;
      const sharePct = Number(Math.max(0.4, share + jitter).toFixed(2));
      const balance = (token.circulatingSupply * sharePct) / 100;
      return {
        rank: idx + 1,
        address: makeWallet(`${token.id}-holder`, idx + 100, isSol),
        label: labels[idx],
        balance,
        valueUsd: balance * token.price,
        sharePct,
      };
    });

    return wrapDemoResponse(holders);
  },
};
