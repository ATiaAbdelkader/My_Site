/**
 * Contract tests for the Next.js app (replaces the legacy ops-contract
 * tests, which asserted the old static site's files).
 *
 * These guard the things that must not silently regress: security headers,
 * API rate limiting, canonical URL resolution, publication data integrity,
 * and the absence of placeholder domains in the app source.
 */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(root, rel));

test('security headers are configured', () => {
  const config = read('next.config.ts');
  for (const header of [
    'X-Content-Type-Options',
    'X-Frame-Options',
    'Referrer-Policy',
    'Permissions-Policy',
    'Strict-Transport-Security',
  ]) {
    assert.ok(config.includes(header), `missing header ${header}`);
  }
  assert.ok(config.includes('reactStrictMode: true'));
});

test('public API routes are rate limited', () => {
  for (const route of [
    'src/app/api/contact/route.ts',
    'src/app/api/booking/route.ts',
    'src/app/api/chat/route.ts',
    'src/app/api/admin/auth/route.ts',
  ]) {
    const src = read(route);
    assert.ok(src.includes('checkRateLimit'), `${route} has no rate limit`);
    assert.ok(src.includes('getClientIp'), `${route} does not key by IP`);
  }
  const limiter = read('src/lib/rate-limit.ts');
  assert.ok(limiter.includes('retryAfterSeconds'));
  assert.ok(limiter.includes('x-forwarded-for'));
});

test('canonical URL resolves from env, never a placeholder domain', () => {
  const site = read('src/lib/site.ts');
  assert.ok(site.includes('NEXT_PUBLIC_SITE_URL'));
  assert.ok(site.includes('VERCEL_PROJECT_PRODUCTION_URL'));
  assert.ok(!site.includes('abdelkader-atia.com'));
  assert.ok(!site.includes('abdelkaderatia.com'));
});

test('no placeholder domain or email in app source', () => {
  const walk = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? walk(full) : [full];
    });
  for (const file of walk(path.join(root, 'src'))) {
    if (!/\.(ts|tsx)$/.test(file)) continue;
    const src = fs.readFileSync(file, 'utf8');
    assert.ok(
      !src.includes('abdelkader-atia.com'),
      `${path.relative(root, file)} contains placeholder domain`
    );
    assert.ok(
      !src.includes('contact@abdelkader'),
      `${path.relative(root, file)} contains placeholder email`
    );
  }
});

test('sitemap and robots are generated and protect admin/api', () => {
  assert.ok(exists('src/app/sitemap.ts'));
  assert.ok(exists('src/app/robots.ts'));
  const robots = read('src/app/robots.ts');
  assert.ok(robots.includes('/admin'));
  assert.ok(robots.includes('/api/'));
  const sitemap = read('src/app/sitemap.ts');
  assert.ok(sitemap.includes('/publications'));
  assert.ok(sitemap.includes('/blog'));
});

test('publications data is complete and DOIs are well-formed', () => {
  const data = read('src/data/publications.ts');
  const ids = [...data.matchAll(/id:\s*'([^']+)'/g)].map((m) => m[1]);
  assert.ok(ids.length >= 7, `expected at least 7 publications, got ${ids.length}`);
  assert.equal(new Set(ids).size, ids.length, 'duplicate publication ids');
  const dois = [...data.matchAll(/doi:\s*'([^']+)'/g)].map((m) => m[1]);
  assert.ok(dois.length >= 3, 'expected verified DOIs to be present');
  for (const doi of dois) {
    assert.match(doi, /^10\.\d{4,9}\/\S+$/, `malformed DOI ${doi}`);
  }
});

test('privacy and terms pages exist', () => {
  assert.ok(exists('src/app/privacy/page.tsx'));
  assert.ok(exists('src/app/terms/page.tsx'));
});

test('CV download points at a real file', () => {
  const about = read('src/components/About.tsx');
  const match = about.match(/href="(\/CV_AbdelkaderAtia\.\w+)"/);
  assert.ok(match, 'CV download link not found');
  const file = path.join(root, 'public', match[1]);
  assert.ok(fs.existsSync(file), `${match[1]} missing from public/`);
  assert.ok(
    fs.statSync(file).size > 1024,
    `${match[1]} is a placeholder-sized file`
  );
});

test('accessibility basics: skip link, form labels, reduced motion', () => {
  const page = read('src/app/page.tsx');
  assert.ok(page.includes('href="#main-content"'), 'skip link missing');
  assert.ok(page.includes('id="main-content"'), 'main landmark id missing');
  const contact = read('src/components/Contact.tsx');
  for (const id of ['contact-name', 'contact-email', 'contact-subject', 'contact-message']) {
    assert.ok(contact.includes(`htmlFor="${id}"`), `label for ${id} missing`);
    assert.ok(contact.includes(`id="${id}"`), `field ${id} missing`);
  }
  assert.ok(contact.includes('aria-live="polite"'), 'status live region missing');
  const css = read('src/app/globals.css');
  assert.ok(css.includes('prefers-reduced-motion'), 'reduced-motion CSS missing');
  assert.ok(css.includes(':focus-visible'), 'focus-visible styles missing');
});
