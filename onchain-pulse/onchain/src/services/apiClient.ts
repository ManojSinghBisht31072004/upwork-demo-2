import type { ServiceResponse } from '@/types/market';

export interface DataProviderEndpoints {
  demoMode: boolean;
  coingeckoUrl: string;
  dexScreenerUrl: string;
  wsFeedUrl: string;
  supabaseConfigured: boolean;
}

/**
 * Reads public client-side configuration from Vite environment variables.
 * Secret credentials (private keys, service-role keys) must never be read on the client.
 */
export function getProviderEndpoints(): DataProviderEndpoints {
  const env = import.meta.env;
  return {
    demoMode: env.VITE_DEMO_MODE !== 'false',
    coingeckoUrl: env.VITE_COINGECKO_API_URL || 'https://api.coingecko.com/api/v3',
    dexScreenerUrl: env.VITE_DEXSCREENER_API_URL || 'https://api.dexscreener.com/latest',
    wsFeedUrl: env.VITE_WS_FEED_URL || '',
    supabaseConfigured: Boolean(env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY),
  };
}

export function wrapDemoResponse<T>(data: T): ServiceResponse<T> {
  return {
    data,
    isDemoData: true,
    source: 'local-mock-dataset',
    timestamp: new Date().toISOString(),
  };
}
