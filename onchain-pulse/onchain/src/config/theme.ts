export const APP_CONFIG = {
  brandName: 'ONCHAIN PULSE',
  tagline: 'Crypto Analytics & Market Intelligence',
  demoBadgeLabel: 'Demo Data',
  demoBadgeDescription: 'Simulated market dataset for prototype evaluation.',
  defaultNetwork: 'all' as const,
  defaultTimeRange: '24H' as const,
  storageKeys: {
    watchlist: 'onchain_pulse_watchlist_v1',
    filterPresets: 'onchain_pulse_filter_presets_v1',
    settings: 'onchain_pulse_settings_v1',
    lastTokenId: 'onchain_pulse_last_token_v1',
  },
};

export const THEME_COLORS = {
  canvas: '#060B17',
  sidebar: '#090F1F',
  surface: '#0D1528',
  surfaceElevated: '#111C34',
  border: '#17233D',
  borderStrong: '#253B66',
  accentBlue: '#2563EB',
  accentCyan: '#22D3EE',
  positive: '#10B981',
  negative: '#EF4444',
  warning: '#F59E0B',
  violet: '#8B5CF6',
};
