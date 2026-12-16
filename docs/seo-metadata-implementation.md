# SEO Metadata Implementation

Last reviewed: 2026-08-12.

This document describes how title tags, meta descriptions, canonicals, robots rules, and SEO validation actually work in the current codebase.

## Source of truth

- Static route metadata lives in `src/data/seoRoutes.ts`, resolved via `src/lib/routeMetadata.ts` (`getRouteMetaByPath` / `getHomeMeta`).
- Dynamic blog metadata lives in `src/data/blogPosts.ts`.
- Dynamic recipe metadata lives in `src/data/recipes.ts`.
- Dynamic guide metadata lives in `src/data/guides.ts`. The `/guides` hub is a static route in `seoRoutes.ts`; each `/guides/[slug]` detail page resolves its title/description from `guides.ts` in `app/guides/[slug]/page.tsx` (per-guide `generateMetadata`, canonical, `ogType: 'article'`).
- Shared site defaults live in `src/lib/siteMetadata.ts`.

## Title tag policy

- Homepage uses the brand and the audience from the root entry in `seoRoutes.ts`.
- Static pages: concise route titles from `seoRoutes.ts`, for example `Blog`, `Welcome Letter`, `Nutrition`, `Search`, `Free Plant-Based Booklets & Guides`
- Blog posts use `getBlogPostSeoTitle` while the visible article keeps its original heading.
- Recipes may supply `seoTitle`. Only the original recipe title determines its permanent slug.
- Guides: the guide title only (for example `Free Esselstyn Plant-Based Jumpstart Booklet`)
- No global site-name suffix is appended to page titles

This is enforced by:

- `app/layout.tsx` using a plain default title instead of a title template
- `src/lib/seo.ts` returning the page title directly from `buildSeoTitle()`
- route-level `generateMetadata()` functions calling `buildMetadata()` with short route titles

## Meta description policy

- Static page descriptions come from `src/data/seoRoutes.ts`.
- Blog post descriptions prefer `seoDescription`, then fall back to `excerpt`.
- Recipe descriptions come from recipe content data.
- Guide descriptions come from the `summary` field in `src/data/guides.ts`.
- All descriptions are normalized through `buildMetaDescription()` in `src/lib/seo.ts`.
- `buildMetaDescription()` trims values and truncates them to 155 characters when needed.

## Rendering flow

1. `app/layout.tsx` defines global metadata defaults like `metadataBase`, social defaults, icons, and verification tags.
2. Each route's `generateMetadata()` resolves route-specific metadata.
3. `src/lib/nextMetadata.ts` converts that metadata into Next.js `Metadata`:
   - `title`
   - `description`
   - canonical alternates
   - robots directives
   - Open Graph
   - Twitter cards
4. `next build` emits the final `<title>` and `<meta>` tags into the exported HTML under `out/`.

## Important caveat: `Seo.tsx`

`src/components/seo/Seo.tsx` is not the source of the route-level title tags or meta descriptions anymore.

Current role:

- JSON-LD injection
- legacy non-route SEO support where needed

Do not rely on `<Seo title="..." description="...">` to drive the document title for App Router pages. Route-level metadata should be changed through `generateMetadata()`, `src/data/seoRoutes.ts`, and the dynamic metadata helpers instead.

## Structured data (JSON-LD)

Reusable JSON-LD builders live in `src/lib/structuredData.ts`: `buildOrganizationJsonLd`, `buildWebSiteJsonLd`, `buildArticleJsonLd`, `buildRecipeJsonLd`, and `buildFaqJsonLd`. They are rendered through `src/components/seo/Seo.tsx` (which only emits `<script type="application/ld+json">` tags). Guide detail pages (`/guides/[slug]`) instead inject a `CreativeWork` object built inline in `src/views/GuideDetail.tsx` — not through `structuredData.ts`.

## Important caveat: `npm run prerender`

Despite the name, `scripts/prerender.tsx` does not rewrite exported HTML.

Current role:

- audits metadata coverage across expected routes
- writes `public/seo-route-audit.json`
- fails the build if required metadata is missing

The actual HTML title tags and meta descriptions come from `next build`, not from the prerender script.

## Important caveat: redirects in static export

For this project, `next.config.js` is not the source of truth for production HTTP redirects when `output: 'export'` is enabled.

Current redirect model:

- Production HTTP redirects that must return a real `3xx` status on Vercel are defined in `vercel.json`.
- App Router redirect pages such as `app/pillars/longevity/page.tsx` are still useful as in-app or runtime fallbacks.

If a legacy URL matters for SEO or backlinks, verify the live HTTP status with a request tool after deploy instead of assuming the framework config handled it.

## Current verification workflow

For any SEO or content change, run:

```bash
npm run lint
npm run build
```

If you want extra confidence, also spot-check representative files in `out/`, for example:

- `out/index.html`
- `out/blog.html`
- `out/welcome-letter.html`
- `out/search.html`
- one blog detail page
- one recipe detail page

## Editing checklist

When changing metadata behavior:

1. Update the route metadata source:
   - `src/data/seoRoutes.ts` for static pages
   - `src/data/blogPosts.ts` for blog metadata
   - route-level dynamic metadata helpers for dynamic pages
2. Keep title labels short and direct unless there is a strong reason not to.
3. Rebuild generated assets with `npm run build`.
4. Confirm `public/seo-route-audit.json` still reports zero failed routes.
5. Update docs if the metadata behavior or command semantics changed.

## Discovery and sharing

Published articles export a 1200 × 630 PNG through `app/notes/[card]/route.ts`. The route and the article use the same publication rules. Keep gated previews on the default artwork. Add the permanent post number to an appropriate group in `src/data/readingPaths.ts` when publishing an essay. Pair new recipes by their stable IDs in `src/data/recipes.ts`. Use the recipe’s own photo and descriptive alt text only when a real dish image is available.

The video page under `/video-series/plant-based-living` owns the embedded player and VideoObject. The original `/the-talk` page retains downloads and reading lists. Update both through `src/data/plantBasedTalk.ts`.

The GA4 events `guide_to_recipe`, `facebook_group_click` and `substack_profile_click` measure clicks. Use confirmed submissions for leads and the destination platforms for membership and subscriptions.
