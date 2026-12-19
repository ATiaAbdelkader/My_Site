/**
 * Canonical site URL — single source of truth for metadata, sitemap,
 * robots, and structured data.
 *
 * Resolution order:
 * 1. NEXT_PUBLIC_SITE_URL, if set (use this once a custom domain exists).
 * 2. VERCEL_PROJECT_PRODUCTION_URL, provided automatically by Vercel
 *    (the project's production *.vercel.app domain).
 * 3. Local development fallback.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProduction) return `https://${vercelProduction}`;

  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();

export const SITE_NAME = "Abdelkader Atia";
