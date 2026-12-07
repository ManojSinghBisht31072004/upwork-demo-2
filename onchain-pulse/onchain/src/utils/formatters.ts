export function formatPrice(value: number, currency: 'USD' | 'EUR' | 'BTC' = 'USD'): string {
  const rate = currency === 'EUR' ? 0.92 : currency === 'BTC' ? 1 / 96420.32 : 1;
  const converted = value * rate;
  const symbol = currency === 'EUR' ? '€' : currency === 'BTC' ? '₿' : '$';

  if (currency === 'BTC') {
    if (converted >= 1) return `${symbol}${converted.toFixed(2)}`;
    if (converted >= 0.001) return `${symbol}${converted.toFixed(4)}`;
    return `${symbol}${converted.toFixed(7)}`;
  }

  if (converted >= 1000) {
    return `${symbol}${converted.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
  if (converted >= 1) {
    return `${symbol}${converted.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
  if (converted >= 0.01) {
    return `${symbol}${converted.toFixed(4)}`;
  }
  if (converted >= 0.0001) {
    return `${symbol}${converted.toFixed(6)}`;
  }
  return `${symbol}${converted.toFixed(7)}`;
}

export function formatCompactUsd(value: number, currency: 'USD' | 'EUR' | 'BTC' = 'USD'): string {
  const rate = currency === 'EUR' ? 0.92 : currency === 'BTC' ? 1 / 96420.32 : 1;
  const v = value * rate;
  const prefix = currency === 'EUR' ? '€' : currency === 'BTC' ? '₿' : '$';

  if (v >= 1_000_000_000_000) return `${prefix}${(v / 1_000_000_000_000).toFixed(2)}T`;
  if (v >= 1_000_000_000) return `${prefix}${(v / 1_000_000_000).toFixed(2)}B`;
  if (v >= 1_000_000) return `${prefix}${(v / 1_000_000).toFixed(2)}M`;
  if (v >= 1_000) return `${prefix}${(v / 1_000).toFixed(1)}K`;
  return `${prefix}${v.toFixed(0)}`;
}

export function formatCompactNumber(value: number): string {
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(2)}B`;
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toLocaleString('en-US');
}

export function formatPercent(value: number): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}

export function truncateAddress(address: string, start = 6, end = 4): string {
  if (address.length <= start + end + 3) return address;
  return `${address.slice(0, start)}...${address.slice(-end)}`;
}

export function formatSupply(value: number): string {
  if (value >= 1_000_000_000_000) return `${(value / 1_000_000_000_000).toFixed(2)}T`;
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(2)}B`;
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(2)}M`;
  return value.toLocaleString('en-US');
}
