import type { CurrencyCode, CurrencyConfig } from '@/types';

/**
 * Configurable sample exchange rates relative to 1.00 USD.
 * Clearly labeled in the UI as demonstration rates — not live market FX feeds.
 */
export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: {
    code: 'USD',
    symbol: '$',
    flag: '🇺🇸',
    label: 'US Dollar (USD)',
    sampleRateFromUsd: 1.0,
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    flag: '🇬🇧',
    label: 'British Pound (GBP)',
    sampleRateFromUsd: 0.79,
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    flag: '🇪🇺',
    label: 'Euro (EUR)',
    sampleRateFromUsd: 0.92,
  },
  CAD: {
    code: 'CAD',
    symbol: 'CA$',
    flag: '🇨🇦',
    label: 'Canadian Dollar (CAD)',
    sampleRateFromUsd: 1.38,
  },
};

export const CURRENCY_LIST: CurrencyConfig[] = Object.values(CURRENCIES);

export const SAMPLE_RATES_NOTICE =
  'Sample exchange rates shown for demonstration only (1 USD ≈ 0.79 GBP · 0.92 EUR · 1.38 CAD). Not live FX rates.';
