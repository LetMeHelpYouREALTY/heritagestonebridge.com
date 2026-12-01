# AGENTS.md — heritagestonebridge.com

Qwik City **static** site (not a Vite SPA). Production: Vercel project `prj_Egvst53Qns0tSJ0K5cqfbicv2MIj`. Canonical host is the **apex** (`https://heritagestonebridge.com`); `www` → 308.

## Build

- Preferred local production build: `pnpm exec qwik build --mode production`
- Do **not** rely on `npm run build` alone — `vite build production` can fail locally with a missing `production/index.html` entry while Qwik’s CLI build succeeds.
- Types: `pnpm run build.types`
- Dev: `pnpm run dev`

## Pre-ship SEO baseline (live apex)

Before any production SEO/schema ship:

1. Confirm `origin/main` matches the current Vercel production SHA (or newer and already READY).
2. Snapshot apex with Googlebot: titles, meta descriptions, canonicals, distinct phones from `telephone` / `tel:` / visible display text (not raw HTML digit soup).
3. After deploy, re-crawl all URLs from `/sitemap.xml` → `sitemap-pages.xml` (55 indexable paths) and confirm phones/titles/metas/canonicals match the baseline unless the ship intentionally changed them.
4. Rollback target: previous READY production deployment. After a Vercel rollback, **promote** so later `main` pushes go live again.

## Content / Fair Housing

- Client CTA phone: `(702) 789-6561` from `src/config/business.ts`. Do not swap phone lines.
- Prefer **Premium** in new visible link labels over **Luxury** when the URL slug still contains `/luxury-*`.
- Avoid Fair Housing proxies in new copy: family-friendly, safe/secure neighborhood, exclusive/established community, good schools.
- Do not modify `/components/idx/*` without explicit approval.

## Static files

- `public/llms.txt` is hand-written. Do not generate it from `scripts/write-search-files.ts`.
