export const isProductionSite = process.env.SITE_BUILD_DEPLOYMENT === 'production';
export const siteOrigin = process.env.SITE_CANONICAL_ORIGIN || '';
export const siteBasePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH || '';
const trailingSlash = process.env.SITE_BUILD_TRAILING_SLASH === 'true';

export function siteUrl(path: string): string {
  const route = path === '/' ? '/' : `${path.replace(/\/$/, '')}${trailingSlash && !/\.[a-z]+$/i.test(path) ? '/' : ''}`;
  return `${siteOrigin}${siteBasePath}${route}`;
}
