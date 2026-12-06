import type { Metadata } from 'next';
import { isProductionSite, siteUrl } from './deployment';
import { siteConfig } from './site-config';

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title: path === '/' ? { absolute: `${siteConfig.shortName} | Towing & Roadside Help` } : title,
    description,
    robots: { index: isProductionSite, follow: isProductionSite },
    ...(isProductionSite ? {
      alternates: { canonical: siteUrl(path) },
      openGraph: { title, description, url: siteUrl(path), siteName: siteConfig.brandName, locale: 'en_CA', type: 'website' },
      twitter: { card: 'summary', title, description },
    } : {}),
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
