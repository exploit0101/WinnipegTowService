import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium, expect, type BrowserContext, type Page } from '@playwright/test';
import { services } from '../src/lib/content';
import { siteConfig as site } from '../src/lib/site-config';
import { analyticsConsentKey } from '../src/lib/analytics';

// Exercise the website integration without sending automated visits to Analytics.
async function mockAnalytics(context: BrowserContext) {
  await context.route('https://www.googletagmanager.com/**', route => route.fulfill({ status: 200, contentType: 'application/javascript', body: '/* Google tag is isolated during automated QA. */' }));
}

async function main() {
const origin = (process.env.TEST_ORIGIN || 'http://127.0.0.1:3001').replace(/\/$/, '');
const serverOrigin = new URL(origin).origin;
const appBasePath = new URL(origin).pathname.replace(/\/$/, '');
const production = process.env.EXPECT_PRODUCTION === '1';
const canonicalOrigin = process.env.CANONICAL_DOMAIN || '';
await mkdir('.qa', { recursive: true });
const browser = await chromium.launch({ channel: process.env.TEST_BROWSER_CHANNEL || 'chrome', headless: true });
const results: string[] = [];
const errors: string[] = [];
function passed(message: string) { results.push(message); console.log(`PASS ${message}`); }
async function checkLayout(page: Page, name: string) {
  const dimensions = await page.evaluate(() => ({ width: document.documentElement.clientWidth, content: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) }));
  assert.ok(dimensions.content <= dimensions.width + 1, `${name}: horizontal overflow ${JSON.stringify(dimensions)}`);
  assert.equal(await page.locator('h1').count(), 1, `${name}: exactly one H1`);
  const targets = await page.locator('a[href^="tel:"]').evaluateAll(elements => elements.map(element => element.getAttribute('href')));
  assert.ok(targets.length > 1 && targets.every(href => href === site.phoneHref), `${name}: consistent business phone`);
  const text = await page.locator('body').innerText();
  assert.ok(!/easy\s*towing|431-451-5110|4\.9\/5/i.test(text), `${name}: no inherited business claims`);
  const header = await page.locator('.site-header').boundingBox();
  const brand = await page.locator('.site-header .brand').boundingBox();
  const tools = await page.locator('.header-tools').boundingBox();
  assert.ok(header && brand && tools && brand.x + brand.width <= tools.x + 1, `${name}: header controls do not overlap`);
  const robots = await page.locator('meta[name="robots"]').getAttribute('content');
  if (production) {
    assert.ok(!/noindex/.test(robots || ''), `${name}: production can be indexed`);
    assert.ok((await page.locator('link[rel=canonical]').getAttribute('href'))?.startsWith(canonicalOrigin), `${name}: production canonical domain`);
    assert.ok(await page.locator('script[type="application/ld+json"]').count() > 0, `${name}: structured data`);
  } else {
    assert.match(robots || '', /noindex/);
  }
}
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  await mockAnalytics(context);
  const page = await context.newPage();
  page.on('pageerror', error => errors.push(error.message));
  const response = await page.goto(origin, { waitUntil: 'networkidle' });
  assert.equal(response?.status(), 200);
  if (production) {
    await expect(page.locator('#google-tag-init')).toHaveCount(1);
    await expect(page.locator('script#google-tag')).toHaveAttribute('src', 'https://www.googletagmanager.com/gtag/js?id=G-SPNPCXR2X2');
    const commands = await page.evaluate(() => (window.dataLayer || []).map(command => Array.from(command as ArrayLike<unknown>)));
    assert.equal(commands[0][0], 'consent', 'Consent defaults execute before tag configuration');
    assert.deepEqual(commands[0][2], { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    assert.equal(commands.filter(command => command[0] === 'config' && command[1] === 'G-SPNPCXR2X2').length, 1, 'The supplied Analytics ID is configured once');
    await expect(page.getByRole('region', { name: 'Analytics cookies' })).toBeVisible();
    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: width < 600 ? 844 : 1000 });
      for (const theme of ['light', 'dark']) {
        await page.evaluate(theme => document.documentElement.dataset.theme = theme, theme);
        const panel = await page.getByRole('region', { name: 'Analytics cookies' }).boundingBox();
        assert.ok(panel && panel.x >= 0 && panel.x + panel.width <= width && panel.y >= 0 && panel.y + panel.height <= (width < 600 ? 844 : 1000), 'Cookie controls fit the viewport');
        await checkLayout(page, `Cookie choice ${width}px ${theme}`);
        if ((width === 390 || width === 1440) && theme === 'light') await page.screenshot({ path: `.qa/analytics-choice-${width}.png` });
      }
    }
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.evaluate(() => document.documentElement.dataset.theme = 'light');
    await page.getByRole('button', { name: 'Decline', exact: true }).click();
    await page.reload({ waitUntil: 'networkidle' });
    await expect(page.getByRole('region', { name: 'Analytics cookies' })).toHaveCount(0);
    await page.getByRole('button', { name: 'Cookie settings', exact: true }).click();
    await page.getByRole('button', { name: 'Allow analytics', exact: true }).click();
    assert.equal(await page.evaluate(key => localStorage.getItem(key), analyticsConsentKey), 'granted');
    await page.reload({ waitUntil: 'networkidle' });
    await expect(page.getByRole('region', { name: 'Analytics cookies' })).toHaveCount(0);
    const savedConsent = await page.evaluate(() => (window.dataLayer || []).map(command => Array.from(command as ArrayLike<unknown>))[0][2]);
    assert.equal((savedConsent as { analytics_storage: string }).analytics_storage, 'granted', 'An allowed choice survives reload');
    await page.evaluate(() => { document.cookie = '_ga=qa-cookie; Path=/'; });
    await page.getByRole('button', { name: 'Cookie settings', exact: true }).click();
    await page.getByRole('button', { name: 'Decline', exact: true }).click();
    const consent = await page.evaluate(() => (window.dataLayer || []).map(command => Array.from(command as ArrayLike<unknown>)).filter(command => command[0] === 'consent').at(-1)?.[2]);
    assert.equal((consent as { analytics_storage: string }).analytics_storage, 'denied');
    assert.ok(!(await page.context().cookies()).some(cookie => cookie.name === '_ga'), 'Declining removes existing Analytics cookies');
    await page.evaluate(() => window.scrollTo(0, 0));
    passed('Correct Google Analytics tag, denied defaults, saved cookie choices and revocation work without sending QA traffic');
  } else {
    await expect(page.locator('#google-tag-init')).toHaveCount(0);
    await expect(page.locator('script#google-tag')).toHaveCount(0);
  }
  await expect(page.locator('.service-grid .service-card')).toHaveCount(10);
  await expect(page.locator('.hero h1')).toHaveText(site.brandName);
  await expect(page.locator('main > section')).toHaveCount(5);
  await expect(page.locator('.availability-badge')).toHaveText('Available 24/7');
  await expect(page.locator('.hero-highlights')).toContainText('25-minute arrival estimate');
  await expect(page.locator('.hero-highlights')).toContainText('Confirm timing on your call');
  await expect(page.locator('.hero-rating')).toHaveAccessibleName('4.8 out of 5 from 49 Google reviews');
  await expect(page.locator('.review-card')).toHaveCount(3);
  const reviewNames = await page.locator('.review-card figcaption strong').allTextContents();
  assert.deepEqual(reviewNames, ['Keira B', 'Joseph Mestrovic', 'L VC']);
  for (const review of await page.locator('.review-card').all()) {
    await expect(review.getByRole('img', { name: '5 out of 5 stars' })).toBeVisible();
    assert.ok((await review.getByRole('link').getAttribute('href'))?.startsWith('https://www.google.com/maps/reviews/'), 'Each excerpt links to its Google review');
  }
  for (const link of await page.locator('a[href^="https://wa.me/"]').all()) {
    const target = new URL((await link.getAttribute('href'))!);
    assert.equal(target.pathname, '/12049794444');
    assert.ok(target.searchParams.get('text')?.includes('Winnipeg'));
    await expect(link).toHaveAttribute('target', '_blank');
  }
  await expect(page.locator('.hero-whatsapp')).toHaveCount(1);
  await expect.poll(() => page.locator('.site-header .brand-mark img').evaluate(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0)).toBe(true);
  assert.equal(await page.locator('.availability-dot').evaluate(element => getComputedStyle(element).animationName), 'none', 'Online indicator respects reduced motion');
  passed('Confirmed availability and arrival estimate, correct logo, three attributed Google reviews and WhatsApp draft destinations');
  await expect(page.locator('main form')).toHaveCount(0);
  assert.ok(!/call notes|prepare my call|photo from|photography from|pre-launch|this version/i.test(await page.locator('main').innerText()), 'Public content contains no draft or source notes');
  const links = await page.locator('a[href^="/"]').evaluateAll(elements => [...new Set(elements.map(element => element.getAttribute('href')!).filter(href => !href.includes('#')))]);
  for (const href of links) {
    const result = await page.request.get(serverOrigin + href);
    assert.equal(result.status(), 200, `Working local link: ${href}`);
  }
  passed(`Homepage and ${links.length} unique linked routes return 200`);
  const images = page.locator('main img');
  for (const img of await images.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0)).toBe(true);
  }
  passed('All homepage and gallery images load');
  for (const width of [320, 375, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 1000 });
    for (const theme of ['light', 'dark']) {
      await page.evaluate(theme => document.documentElement.dataset.theme = theme, theme);
      await checkLayout(page, `Home ${width}px ${theme}`);
    }
  }
  passed('Homepage fits 320, 375, 390, 768, 1024 and 1440px in both themes');
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.evaluate(() => { document.documentElement.dataset.theme = 'light'; window.scrollTo(0, 0); });
  await page.screenshot({ path: '.qa/home-desktop.png', fullPage: true });
  await page.screenshot({ path: '.qa/desktop-first-screen.png' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: '.qa/home-mobile.png', fullPage: true });
  await page.screenshot({ path: '.qa/mobile-first-screen.png' });
  await page.evaluate(() => document.documentElement.dataset.theme = 'dark');
  await page.screenshot({ path: '.qa/home-mobile-dark.png', fullPage: true });
  await page.evaluate(() => { document.documentElement.dataset.theme = 'light'; window.scrollTo(0, 0); });
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await expect(page.locator('#main-navigation')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused();
  await expect(page.locator('#main-navigation')).not.toBeVisible();
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.locator('#main-navigation').getByRole('link', { name: 'Services', exact: true }).click();
  await expect(page.locator('#main-navigation')).not.toBeVisible();
  const sectionY = await page.locator('#services').evaluate(element => element.getBoundingClientRect().top);
  assert.ok(sectionY >= 74, 'Anchor clears the sticky header');
  passed('Mobile menu, Escape focus restoration and service anchor work');
  await page.locator('.fleet-tile').first().click();
  await expect(page.locator('dialog')).toBeVisible();
  await expect(page.locator('.lightbox-counter')).toHaveText('1 of 6');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.lightbox-counter')).toHaveText('2 of 6');
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.lightbox-counter')).toHaveText('1 of 6');
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog')).not.toBeVisible();
  await expect(page.locator('.fleet-tile').first()).toBeFocused();
  passed('Gallery opens, navigates with keyboard, closes and restores focus');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await page.reload({ waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  passed('Theme preference survives reload');
  for (const service of services) {
    const route = `/services/${service.id}`;
    await page.goto(origin + route, { waitUntil: 'networkidle' });
    for (const width of [320, 1440]) {
      await page.setViewportSize({ width, height: width === 320 ? 740 : 1000 });
      for (const theme of ['light', 'dark']) {
        await page.evaluate(theme => document.documentElement.dataset.theme = theme, theme);
        await checkLayout(page, `${route} ${width}px ${theme}`);
      }
    }
    await expect(page.locator('h1')).toContainText(service.name);
  }
  passed('All ten service pages fit phone and desktop widths in both themes');
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.evaluate(() => document.documentElement.dataset.theme = 'light');
  await page.goto(origin + '/services/flatbed-towing', { waitUntil: 'networkidle' });
  await page.screenshot({ path: '.qa/service-desktop.png', fullPage: true });
  for (const path of ['/about', '/contact', '/privacy', '/terms', '/accessibility', '/rates-and-disclosures', '/request-help', '/services']) {
    await page.goto(origin + path, { waitUntil: 'networkidle' });
    await page.setViewportSize({ width: 320, height: 740 });
    await checkLayout(page, path);
  }
  const missing = await page.request.get(origin + '/services/not-a-service');
  assert.equal(missing.status(), 404);
  const robots = await page.request.get(origin + '/robots.txt');
  const robotsText = await robots.text();
  if (production) {
    assert.match(robotsText, /Allow: \/\s/);
    assert.ok(robotsText.includes(`${canonicalOrigin}${appBasePath}/sitemap.xml`));
    assert.ok(!response?.headers()['x-robots-tag']);
    const sitemap = await page.request.get(origin + '/sitemap.xml');
    const xml = await sitemap.text();
    for (const service of services) assert.ok(xml.includes(`${canonicalOrigin}${appBasePath}/services/${service.id}`));
  } else {
    assert.match(robotsText, /Disallow: \/\s/);
  }
  assert.equal(errors.length, 0, `No browser errors: ${errors.join('; ')}`);
  passed('Information pages, 404, robots and deployment metadata pass; no browser errors');
  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  await mockAnalytics(noJs);
  const noJsPage = await noJs.newPage();
  await noJsPage.goto(origin + '/request-help');
  await expect.poll(() => new URL(noJsPage.url()).pathname.replace(/\/$/, '')).toBe(`${appBasePath}/contact`);
  await expect(noJsPage.locator('.contact-number')).toHaveAttribute('href', site.phoneHref);
  await expect(noJsPage.locator('form')).toHaveCount(0);
  await noJs.close();
  passed('Legacy request route redirects to contact; phone contact works without JavaScript');
  await context.close();
} finally {
  await browser.close();
  await writeFile('.qa/browser-results.json', JSON.stringify({ passed: results, errors }, null, 2));
}
}
main().catch(error => { console.error(error); process.exitCode = 1; });
