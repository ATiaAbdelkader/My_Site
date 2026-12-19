/**
 * Single source of truth for the site's canonical URL.
 *
 * Set NEXT_PUBLIC_SITE_URL in the hosting environment to override.
 * The default matches the domain previously used in sitemap.xml/robots.txt;
 * structured data previously used a different domain, which split SEO signals.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://abdelkader-atia.com'
).replace(/\/$/, '');

export const SITE_NAME = 'Abdelkader Atia';
