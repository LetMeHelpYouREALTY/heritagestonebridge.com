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

## Live checks

`scripts/live-checks.mjs` crawls every sitemap URL and fails on: a non-200 or redirected URL, anything but one H1, JSON-LD that does not parse or holds a raw `<`, AggregateRating or Review markup, FAQ JSON-LD that is not visible on the page, a phone number missing from `scripts/live-checks.config.json`, a page without 702-789-6561, and a broken `llms.txt`. Long titles and metas, canonical mismatches, and dead Calendly links are warnings only.

```bash
pnpm run build
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist/client &
node scripts/live-checks.mjs --base http://127.0.0.1:4173   # before pushing
node scripts/live-checks.mjs                               # production
```

`.github/workflows/live-checks.yml` runs the production check after every successful Production deployment. Run it by hand from the Actions tab, with an optional public `base` URL.

## Content / Fair Housing

- Client CTA phone: `(702) 789-6561` from `src/config/business.ts`. Do not swap phone lines.
- Prefer **Premium** in new visible link labels over **Luxury** when the URL slug still contains `/luxury-*`.
- Avoid Fair Housing proxies in new copy: family-friendly, safe/secure neighborhood, exclusive/established community, good schools.
- Do not modify `/components/idx/*` without explicit approval.

## Ship rules

- Before pushing, run `git fetch origin main`. If `main` moved since you started, rebase, rebuild, and re-run live checks. Where you and another agent changed the same lines, keep theirs and re-plan yours. Never force-push `main`.
- Every new fact (price, count, date, ZIP, HOA fee, builder, statistic) needs a source. Put the source sentence, URL, and the date you read it in the commit message. ZIP claims need an MLS number or the builder's sales-office address.
- Phone changes need Dr. Jan Duffy's approval. When she approves one, update `allowedPhones` in `scripts/live-checks.config.json` in the same commit.
- Build FAQ JSON-LD from the same array as the visible FAQ (`faqJsonLd` in `src/config/community.ts`). No visible FAQ, no FAQPage markup.
- Escape `<` as `\u003c` inside JSON-LD strings. No AggregateRating or Review markup.
- Name schools without ratings or rankings.
- pnpm only: Vercel runs `pnpm install --frozen-lockfile`. Do not commit `package-lock.json`.

## Static files

- `public/llms.txt` is hand-written. Do not generate it from `scripts/write-search-files.ts`.
