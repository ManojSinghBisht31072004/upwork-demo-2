import { CURRENCIES } from '@/data/currencies';
import type { CurrencyCode } from '@/types';

/**
 * Converts a base USD price into the target currency using sample demonstration rates.
 */
export function convertFromUsd(amountUsd: number, currency: CurrencyCode): number {
  const rate = CURRENCIES[currency]?.sampleRateFromUsd ?? 1;
  return amountUsd * rate;
}

/**
 * Formats a USD base amount into the selected currency string.
 */
export function formatPrice(amountUsd: number, currency: CurrencyCode): string {
  const converted = convertFromUsd(amountUsd, currency);
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(converted);
}

/**
 * Suggests a supported currency code based on the browser's navigator.language.
 */
export function detectSuggestedCurrency(): CurrencyCode {
  if (typeof navigator === 'undefined') return 'USD';
  const lang = (navigator.language || '').toLowerCase();
  if (lang.includes('gb') || lang === 'en-uk') return 'GBP';
  if (lang.includes('ca')) return 'CAD';
  if (
    lang.includes('fr') ||
    lang.includes('de') ||
    lang.includes('es') ||
    lang.includes('it') ||
    lang.includes('nl') ||
    lang.includes('pt-pt') ||
    lang.includes('ie')
  ) {
    return 'EUR';
  }
  return 'USD';
}
