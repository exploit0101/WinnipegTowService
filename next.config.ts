import type { NextConfig } from 'next';

const pagesBuild = process.env.GITHUB_PAGES_BUILD === '1';
const basePath = pagesBuild ? process.env.GITHUB_PAGES_BASE_PATH || '' : '';
if (!/^(?:\/[A-Za-z0-9._-]+)*$/.test(basePath) || basePath.split('/').some(part => part === '.' || part === '..')) {
  throw new Error('GITHUB_PAGES_BASE_PATH must be empty or a safe repository path.');
}
const productionSite = process.env.SITE_DEPLOYMENT === 'production';
const configuredDomain = process.env.CANONICAL_DOMAIN?.trim() || '';
let canonicalOrigin = '';

if (configuredDomain) {
  const url = new URL(configuredDomain);
  if (url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash || url.username || url.password || !url.hostname.includes('.') || /localhost|example\.|\.test$|\.invalid$/.test(url.hostname)) {
    throw new Error('CANONICAL_DOMAIN must be the final HTTPS website origin without a path.');
  }
  canonicalOrigin = url.origin;
}
if (productionSite && !canonicalOrigin) {
  throw new Error('Set CANONICAL_DOMAIN to the final HTTPS domain before running build:production.');
}

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  env: {
    SITE_BUILD_DEPLOYMENT: productionSite ? 'production' : 'preview',
    SITE_CANONICAL_ORIGIN: canonicalOrigin,
    NEXT_PUBLIC_SITE_BASE_PATH: basePath,
    SITE_BUILD_TRAILING_SLASH: pagesBuild ? 'true' : 'false',
    SITE_BUILD_STATIC_HOST: pagesBuild ? 'true' : 'false',
  },
  ...(pagesBuild ? {
    output: 'export', trailingSlash: true, basePath,
    images: {
      loader: 'custom', loaderFile: './src/lib/static-image-loader.ts',
      deviceSizes: [320, 480, 640, 768, 1024, 1280], imageSizes: [240],
    },
  } : { images: { formats: ['image/avif', 'image/webp'] }, async headers() {
    return [{ source: '/(.*)', headers: [
      ...(!productionSite ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] : []),
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ] }];
  } }),
};
export default config;
