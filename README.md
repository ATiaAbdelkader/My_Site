# Abdelkader Atia — Personal Website

Personal academic portfolio for **Abdelkader Atia**, PhD researcher in agronomy at the University of El Oued, Algeria. Research focus: sheep reproduction, semen preservation, and AI-driven tools for livestock and agriculture.

## Tech stack

- **Next.js** (App Router) with **React** and **TypeScript**
- **Tailwind CSS v4** (CSS-first configuration in `src/app/globals.css`)
- **Prisma** with PostgreSQL for contact messages, bookings, and analytics
- Arabic (RTL), English, and French interface support

## Features

- Publications, projects, blog, talks, teaching, and grants sections
- Booking calendar and contact form with server-side validation and rate limiting
- Admin dashboard protected by a signed, expiring httpOnly session cookie
- AI chatbot assistant
- Generated sitemap and robots rules, canonical URLs, OpenGraph metadata, and Person structured data
- Security headers (HSTS, frame options, referrer and permissions policies)

## Getting started

Requirements: Node.js 20 or newer.

```bash
npm ci
cp .env.example .env   # then fill in real values locally — never commit .env
npm run dev
```

The development server runs on http://localhost:3000.

## Environment variables

See `.env.example` for the required keys (`DATABASE_URL`, `DIRECT_URL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, and optionally `NEXT_PUBLIC_SITE_URL`). In production, set these in your hosting provider's environment settings only.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Generate the Prisma client and build for production |
| `npm run start` | Start the production server |
| `npm run lint` | Lint `src` and `next.config.ts` |
| `npm run typecheck` | Generate the Prisma client and type-check |
| `npm test` | Run the test suite |

## Project structure

```
src/
  app/          Routes (home, blog, publications, admin, API)
  components/   UI sections and widgets
  data/         Publications, projects, and other content data
  lib/          Auth, rate limiting, database, and shared utilities
prisma/         Database schema
public/         Static assets (CV, logo, images)
tests/          Contract tests
```

> Note: the repository also contains an older static HTML version of the site (`index.html`, `assets/`, `ops/`). The Next.js app in `src/` is the current site; the legacy files are kept for reference pending removal.

## Links

- ResearchGate: https://www.researchgate.net/profile/Atia-Abdelkader
- ORCID: https://orcid.org/0000-0001-6311-9509
- LinkedIn: https://www.linkedin.com/in/abdelkaderatia/
