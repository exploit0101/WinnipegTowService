import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { Phone } from 'lucide-react';
import './globals.css';
import '@/components/service-ticker.css';
import { Header } from '@/components/header';
import { BrandLogo } from '@/components/brand-logo';
import { themeInitializationScript } from '@/lib/theme';
import { siteConfig as site } from '@/lib/site-config';
import { isProductionSite, siteOrigin, siteUrl } from '@/lib/deployment';
import { JsonLd } from '@/lib/seo';
import { googleAnalyticsId, googleAnalyticsInitialization } from '@/lib/analytics';
import { AnalyticsPreferences } from '@/components/analytics-preferences';

export const metadata: Metadata = {
  title: { default: `${site.brandName} | Towing & Roadside Help`, template: `%s | ${site.brandName}` },
  description: 'Towing and roadside assistance in Winnipeg. Call 204-979-4444 for towing, battery boosts, tire changes, recovery and hauling.',
  robots: { index: isProductionSite, follow: isProductionSite },
  ...(isProductionSite ? { metadataBase: new URL(siteOrigin) } : {}),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitializationScript }} />
        {isProductionSite && <script id="google-tag-init" dangerouslySetInnerHTML={{ __html: googleAnalyticsInitialization }} />}
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="container">
            <div className="footer-main">
              <Link href="/" className="brand"><BrandLogo /></Link>
              <nav aria-label="Footer navigation"><Link href="/services">Services</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/rates-and-disclosures">Rates & service details</Link></nav>
              <a href={site.phoneHref} className="footer-phone"><Phone size={18} aria-hidden="true" />{site.displayPhone}</a>
            </div>
            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} {site.brandName}</span>
              <nav aria-label="Legal information"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/accessibility">Accessibility</Link>{isProductionSite && <AnalyticsPreferences />}</nav>
            </div>
          </div>
        </footer>
        {isProductionSite && <JsonLd data={{
          '@context': 'https://schema.org', '@type': 'Organization',
          '@id': `${siteUrl('/')}#organization`, name: site.brandName,
          url: siteUrl('/'), telephone: site.supportPhone, areaServed: 'Winnipeg, Manitoba',
          logo: siteUrl('/images/winnipeg-logo.svg'), sameAs: [site.listingUrl],
        }} />}
        {isProductionSite && <Script id="google-tag" src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`} strategy="afterInteractive" />}
      </body>
    </html>
  );
}
