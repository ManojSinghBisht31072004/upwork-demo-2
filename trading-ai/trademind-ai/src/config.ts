export const APP_CONFIG = {
  brandName: import.meta.env.VITE_APP_NAME || 'TradeMind AI',
  tagline: import.meta.env.VITE_APP_TAGLINE || 'Learn. Analyse. Trade.',
  aiApiEndpoint: import.meta.env.VITE_AI_API_ENDPOINT || '',
  demoMode: (import.meta.env.VITE_ENABLE_DEMO_MODE || 'true') === 'true',
  startingVirtualBalance: 100000,
  colors: {
    bgPrimary: '#070D14',
    bgSecondary: '#0D1722',
    accentGreen: '#39F05A',
    accentCyan: '#16C8F5',
  },
  supportEmail: 'support@trademind-edu.example',
} as const;
