export const googleAnalyticsId = 'G-SPNPCXR2X2';
export const analyticsConsentKey = 'wct-analytics-consent';
export type AnalyticsConsent = 'granted' | 'denied';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

// This executes before the external tag. Advertising consent stays denied.
export const googleAnalyticsInitialization = `
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
var analyticsConsent = 'denied';
try {
  if (localStorage.getItem(${JSON.stringify(analyticsConsentKey)}) === 'granted') analyticsConsent = 'granted';
} catch (_) {}
gtag('consent', 'default', {
  analytics_storage: analyticsConsent,
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
});
gtag('set', 'ads_data_redaction', true);
gtag('js', new Date());
gtag('config', ${JSON.stringify(googleAnalyticsId)}, {
  allow_google_signals: false,
  allow_ad_personalization_signals: false
});
`;

export function updateAnalyticsConsent(consent: AnalyticsConsent) {
  try { localStorage.setItem(analyticsConsentKey, consent); } catch { /* The choice still applies to the current page. */ }
  window.gtag?.('consent', 'update', {
    analytics_storage: consent,
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  });
  if (consent === 'denied') {
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) continue;
      const expired = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
      document.cookie = expired;
      document.cookie = `${expired}; Domain=${location.hostname}`;
      document.cookie = `${expired}; Domain=.${location.hostname}`;
    }
  }
}
