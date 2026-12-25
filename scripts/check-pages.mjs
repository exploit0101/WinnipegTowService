import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';

const output = resolve('pages-out');
const basePath = process.env.GITHUB_PAGES_BASE_PATH || '';
const origin = process.env.CANONICAL_DOMAIN?.replace(/\/$/, '');
assert.ok(origin, 'A production origin is required');
const cnamePath = resolve('public/CNAME');
if (existsSync(cnamePath)) {
  const hostname = readFileSync(cnamePath, 'utf8').trim();
  assert.equal(basePath, '', 'The custom domain serves routes and assets from the root');
  assert.equal(origin, `https://${hostname}`, 'Canonical URLs match the custom domain');
  assert.equal(readFileSync(join(output, 'CNAME'), 'utf8').trim(), hostname, 'The artifact preserves the custom domain');
}
const sitemap = readFileSync(join(output, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.equal(urls.length, 18, 'All eighteen indexable pages are present');
for (const url of urls) {
  assert.ok(url.startsWith(`${origin}${basePath}/`), `Correct canonical prefix: ${url}`);
  assert.ok(url.endsWith('/'), `Static route has trailing slash: ${url}`);
  const route = new URL(url).pathname.slice(basePath.length).replace(/^\//, '');
  const html = readFileSync(join(output, route, 'index.html'), 'utf8');
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `One H1: ${url}`);
  assert.ok(html.includes(`rel="canonical" href="${url}"`), `Matching canonical: ${url}`);
  assert.ok(!/<meta name="robots" content="[^"]*noindex/.test(html), `Indexable: ${url}`);
  assert.ok(html.includes('application/ld+json'), `Structured data: ${url}`);
  assert.equal((html.match(/id="google-tag-init"/g) || []).length, 1, `One tag initialization: ${url}`);
  assert.ok(html.includes('https://www.googletagmanager.com/gtag/js?id=G-SPNPCXR2X2'), `The supplied Analytics tag is present: ${url}`);
  assert.ok(!/easytowing|431-451-5110|xkjjownd|formspree/i.test(html), `No inherited business identity: ${url}`);
  for (const match of html.matchAll(/href="(tel:[^"]+)"/g)) assert.equal(match[1], 'tel:+12049794444');
  for (const match of html.matchAll(/(?:href|src)="(\/[^"<>]*)"/g)) {
    const pathname = new URL(match[1].replaceAll('&amp;', '&'), 'https://assets.invalid').pathname;
    assert.ok(!basePath || pathname === basePath || pathname.startsWith(`${basePath}/`), `Repository prefix: ${pathname}`);
    const relative = decodeURIComponent(pathname.slice(basePath.length)).replace(/^\//, '');
    const file = resolve(output, relative);
    assert.ok(file === output || file.startsWith(output + sep), 'Asset stays within export');
    assert.ok(existsSync(file) || existsSync(join(file, 'index.html')), `Exported link or asset exists: ${pathname}`);
  }
}
assert.ok(existsSync(join(output, '.nojekyll')));
assert.ok(existsSync(join(output, '404.html')));
assert.ok(readFileSync(join(output, 'robots.txt'), 'utf8').includes(`${origin}${basePath}/sitemap.xml`));
assert.ok(readFileSync(join(output, 'request-help', 'index.html'), 'utf8').includes(`url=${basePath}/contact/`));
console.log('PASS static export: 18 pages, canonicals, schema, phone links, prefixed images/assets, sitemap, 404 and legacy contact URL.');
