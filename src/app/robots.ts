import type { MetadataRoute } from 'next';
import { isProductionSite, siteUrl } from '@/lib/deployment';
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return isProductionSite
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: siteUrl('/sitemap.xml') }
    : { rules: { userAgent: '*', disallow: '/' } };
}
