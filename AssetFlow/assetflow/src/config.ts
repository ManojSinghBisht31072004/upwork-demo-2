export const APP_CONFIG = {
  brandName: import.meta.env.VITE_APP_NAME || 'AssetFlow',
  tagline: 'Smarter Asset Finance. Stronger Operations.',
  demoNotice:
    'Frontend demonstration prototype with simulated sample data. Not connected to live Microsoft Graph, Copilot, or lender APIs.',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
  supportEmail: 'demo-operations@assetflow-prototype.example',
  copyrightYear: 2026,
  demoUser: {
    name: 'John Doe',
    role: 'Operations Lead',
    email: 'j.doe@assetflow-demo.example',
    avatar: '/images/avatar-john-doe.jpg',
  },
} as const;
