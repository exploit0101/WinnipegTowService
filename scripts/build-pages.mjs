import { cpSync, existsSync, lstatSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import sharp from 'sharp';
import { normalizeStaticSegments } from './normalize-static-segments.mjs';

// Do not retain source file handles while cleaning temporary builds on Windows.
sharp.cache(false);

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const basePath = process.env.GITHUB_PAGES_BASE_PATH || '';
if (!/^(?:\/[A-Za-z0-9._-]+)*$/.test(basePath) || basePath.split('/').some(part => part === '.' || part === '..')) throw new Error('Invalid Pages base path.');
if (!process.env.CANONICAL_DOMAIN) throw new Error('CANONICAL_DOMAIN is required for the Pages production build.');

// A custom Pages domain serves this site at /, not under the repository name.
const cnamePath = join(root, 'public', 'CNAME');
if (existsSync(cnamePath)) {
  const hostname = readFileSync(cnamePath, 'utf8').trim();
  const canonical = new URL(process.env.CANONICAL_DOMAIN);
  if (!/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,63}$/.test(hostname)) throw new Error('public/CNAME must contain one valid hostname.');
  if (basePath || canonical.origin !== `https://${hostname}` || canonical.pathname !== '/' || canonical.search || canonical.hash) {
    throw new Error(`The custom domain ${hostname} requires an empty GITHUB_PAGES_BASE_PATH and CANONICAL_DOMAIN=https://${hostname}. Rebuild after changing GitHub Pages domain settings.`);
  }
}

const staging = mkdtempSync(join(root, '.pages-build-'));
const output = join(root, 'pages-out');
function clearGenerated(directory) {
  if (dirname(resolve(directory)) !== root || ![staging, output].includes(directory)) throw new Error('Unsafe generated directory.');
  if (existsSync(directory)) {
    if (lstatSync(directory).isSymbolicLink()) throw new Error('Refusing a generated-directory symlink.');
    rmSync(directory, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

try {
  cpSync(join(root, 'src'), join(staging, 'src'), { recursive: true, filter: path => path !== join(root, 'src', 'app', 'request-help') });
  for (const name of ['public', 'next.config.ts', 'package.json', 'package-lock.json', 'next-env.d.ts']) cpSync(join(root, name), join(staging, name), { recursive: true });
  const tsconfig = JSON.parse(readFileSync(join(root, 'tsconfig.json'), 'utf8'));
  tsconfig.include = ['next-env.d.ts', 'src/**/*.ts', 'src/**/*.tsx', '.next/types/**/*.ts'];
  tsconfig.exclude = ['node_modules'];
  writeFileSync(join(staging, 'tsconfig.json'), `${JSON.stringify(tsconfig, null, 2)}\n`);

  for (const name of ['winnipeg-luxury-flatbed-day', 'winnipeg-luxury-flatbed-dusk', 'winnipeg-luxury-sedan-transport', 'winnipeg-luxury-blue-winter', 'winnipeg-luxury-red-loading', 'winnipeg-luxury-bronze-roadside']) {
    const source = join(staging, 'public', 'images', `${name}.webp`);
    const { width: native } = await sharp(source).metadata();
    if (!native) throw new Error(`Image width missing: ${name}`);
    const widths = [...new Set([240, 320, 480, 640, 768, 1024, 1280].map(width => Math.min(width, native)))];
    for (const width of widths) await sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toFile(join(staging, 'public', 'images', `${name}-${width}w.webp`));
  }

  const result = spawnSync(process.execPath, [join(root, 'node_modules', 'next', 'dist', 'bin', 'next'), 'build', '--webpack'], {
    cwd: staging, stdio: 'inherit',
    env: { ...process.env, GITHUB_PAGES_BUILD: '1', GITHUB_PAGES_BASE_PATH: basePath, SITE_DEPLOYMENT: 'production', NEXT_TELEMETRY_DISABLED: '1' },
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`Static build failed (${result.status}).`);
  clearGenerated(output);
  cpSync(join(staging, 'out'), output, { recursive: true });
  const aliases = normalizeStaticSegments(output);
  writeFileSync(join(output, '.nojekyll'), '');

  // Pages has no server redirect support. Keep the legacy URL usable without JS.
  const destination = `${basePath}/contact/`;
  const legacy = join(output, 'request-help');
  const { mkdirSync } = await import('node:fs');
  mkdirSync(legacy, { recursive: true });
  writeFileSync(join(legacy, 'index.html'), `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0;url=${destination}"><link rel="canonical" href="${process.env.CANONICAL_DOMAIN}${destination}"><title>Contact Winnipeg Car Towing Service</title></head><body><p><a href="${destination}">Contact Winnipeg Car Towing Service</a></p></body></html>`);
  console.log(`Pages artifact ready: pages-out/ (${aliases} Windows route aliases).`);
} finally {
  clearGenerated(staging);
}
