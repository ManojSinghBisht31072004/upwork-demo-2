/**
 * Configurable Google Analytics 4 & Search Console integration points.
 * Uses environment variables (VITE_GA_MEASUREMENT_ID, VITE_GSC_VERIFICATION).
 * Never reports active tracking unless credentials are explicitly provided.
 */

export const ANALYTICS_CONFIG = {
  gaMeasurementId: import.meta.env.VITE_GA_MEASUREMENT_ID || '',
  gscVerification: import.meta.env.VITE_GSC_VERIFICATION || '',
  isGaConfigured: Boolean(import.meta.env.VITE_GA_MEASUREMENT_ID),
  isGscConfigured: Boolean(import.meta.env.VITE_GSC_VERIFICATION),
};

export function initAnalyticsPlaceholders() {
  if (ANALYTICS_CONFIG.gscVerification && typeof document !== 'undefined') {
    let meta = document.querySelector('meta[name="google-site-verification"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'google-site-verification');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', ANALYTICS_CONFIG.gscVerification);
  }
}

export function trackDemoPageView(path: string, title: string) {
  if (!ANALYTICS_CONFIG.isGaConfigured) {
    return;
  }
  const win = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof win.gtag === 'function') {
    win.gtag('config', ANALYTICS_CONFIG.gaMeasurementId, {
      page_path: path,
      page_title: title,
    });
  }
}
