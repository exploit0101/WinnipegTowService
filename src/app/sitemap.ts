import type { MetadataRoute } from 'next';
import { isProductionSite, siteUrl } from '@/lib/deployment';
import { services } from '@/lib/content';
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isProductionSite) return [];
  const routes = ['/', '/services', ...services.map(service => `/services/${service.id}`), '/about', '/contact', '/rates-and-disclosures', '/privacy', '/terms', '/accessibility'];
  return routes.map(path => ({ url: siteUrl(path) }));
}
