# Rebellious Aging – Project Overview

## Stack & Tooling
- **Frontend:** React 18 + TypeScript on Next.js 16 App Router (`app/`), static-first export mode.
- **Routing:** File-based routes under `app/` with metadata-driven routes for SEO parity (`generateMetadata`) and legacy route compatibility.
- **Styling/UI:** Tailwind CSS, shadcn/ui primitives (Radix), Framer Motion.
- **State/Async:** TanStack Query and shared shadcn/Toast patterns for feedback, with page-level lazy loading for embeds.
- **SEO/Indexing:** `src/lib/seo.ts`, `src/lib/routeMetadata.ts`, `src/lib/nextMetadata.ts`, route metadata in `src/data/seoRoutes.ts`, native sitemap/robots via `app/sitemap.ts` and `app/robots.ts`, search index generation via `scripts/build-search-index.ts`, and `public/llms.txt` via `scripts/generate-llms.ts`.
- **Build/Release:** `npm run build` runs `npm run llms`, `npm run sitemap`, `npm run build:search`, `next build`, and `npm run prerender` (metadata audit validation), followed by `audit:seo` against the exported HTML. GitHub Actions runs typecheck, lint, unit coverage, build, functional browser coverage, production-export performance tests, and a separate Chromium/Firefox/WebKit device matrix on pushes to `main` and pull requests.
- **Analytics/Embeds:** Vercel Web Analytics is injected from `app/layout.tsx`; GA, Hotjar, and GPT Engineer remain env-gated and are inserted there via `next/script`.
- **SEO Ops Guide:** `docs/seo-best-practices-nextjs-vercel-2026.md` documents the current Search Console + deployment operating model.
- **Migration + Ownership:** `docs/migration-and-google-operations-2026.md` tracks repo migration state and command-level verification.

## Routing & Features
- **Entry/structure:** `app/layout.tsx` provides global providers and layout chrome; page UIs remain in `src/views`.
- **Core pages:**  
  - Home, Our Story, Welcome Letter, Starter Kit, Nutrition, Video Series, Pillars (dynamic), Recipe listing/detail, Blog listing/detail, Free Booklets & Guides listing/detail (`/guides` + `/guides/[slug]`), Speaking Events, Community Events, Dr. Seuss, The Talk, Recipes for a Better Summer, Search, Team, Contact, Facebook Group, and not-found flows.
- **Special routing behavior:** `/pillars/longevity` redirects to `/pillars/health`. Production HTTP redirect behavior is enforced in `vercel.json`, while `app/pillars/longevity/page.tsx` provides an App Router fallback during local/runtime navigation.
- **Reusable CTAs:** `ConnectCTA`, `WelcomeBanner`, `VideoCard`, `MobileMenuSection`, `GallerySection`, and shared content modules.
- **Reusable share UI:** `src/components/share/PageShareButton.tsx`, `PageShareDialog.tsx`, and `PageTopUtilityRow.tsx` provide a single share pattern across public page shells and hero blocks.

## Data & Integrations
- **Static content:** Blog metadata (`src/data/blogPosts.ts`) with bodies in `src/data/blogPostContent.tsx`, pillar copy, video series, recipe indexes, speaking events (`src/data/speakingEvents.ts`), free guides (`src/data/guides.ts`, the `Guide` interface), and trusted-voices endorsements (`src/data/endorsements.ts`) are maintained in deterministic TS modules.
- **Trusted voices:** `trustedVoiceEndorsements` in `src/data/endorsements.ts` powers the homepage and Speaking Events `TrustedVoicesSection`, and the matching inline grid on Movement (`/our-story`). Add or edit quotes there only — do not duplicate endorsement copy in page views.
- **Canonical route metadata:** `src/data/seoRoutes.ts` drives per-route SEO defaults.
- **Facebook highlights:** `src/data/facebookGroupHighlights.ts` supplies the privacy-safe monthly themes rendered on `/facebook-group`.
- **Supabase:** The legacy `submit-quiz` Edge Function and table/policies remain under `supabase/`, but public pillar pages no longer expose quiz submissions.
- **Typeform:** Contact/newsletter embeds load on interaction; the separate `/contact` route remains the private message path.
- **Facebook CTA:** Central helper in `src/lib/facebook.ts` keeps popup + fallback behavior consistent.
- **Hats:** `src/data/hats.ts` holds the two hat styles (Live Loud! and the R) and their real photos in `public/hats/`; `/live-loud-hat` (`src/views/LiveLoudHat.tsx`) is an invite-only request page posting to Formspree via `src/lib/liveLoudHatForm.ts`, with the chosen style carried in the email subject and note.
- **Share behavior:** The share flow copies `window.location.href` so query-param state is preserved, uses `document.title` only for dialog context, and falls back to manual selection if clipboard access fails.

## SEO & Operations
- `src/lib/seo.ts` and `src/lib/siteMetadata.ts` provide base metadata helpers.
- `src/lib/nextMetadata.ts` converts route metadata into Next `Metadata`.
- Route title policy is intentionally minimal: the homepage title is `Rebellious Aging with Suz | Confidence, Style & Life After 55` (the `/` entry in `src/data/seoRoutes.ts`), static pages use concise titles from `seoRoutes.ts`, and blog/recipe/guide detail pages use their editorial search title or content title without a site-name suffix.
- `src/components/seo/Seo.tsx` and script utilities are retained for non-route flows; route-level tags are now driven by Next Metadata, while `Seo.tsx` is mainly for JSON-LD and legacy support.
- `scripts/prerender.tsx` performs an SEO route audit and emits `public/seo-route-audit.json` for route coverage checks; it does not rewrite exported HTML.
- Sitemap policy is single-source: `app/sitemap.ts` exports the shared entries used by Next to generate `out/sitemap.xml`, while `scripts/generate-sitemap.ts` serializes those same entries into `public/sitemap.xml` for readiness tooling. `public/search-index.json` is generated by `scripts/build-search-index.ts`, and `public/llms.txt` by `scripts/generate-llms.ts`.
- `scripts/production-readiness.ts` validates sitemap, search index, metadata completeness, and outbound link hardening; output is written to `public/production-readiness-report.json`.
- `app/robots.ts` now controls crawler directives and sitemap declaration under Next.js file conventions.
- `app/not-found.tsx` enforces `noindex, nofollow` for unexpected/404 URLs.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` feeds Google verification content into page metadata (Search Console metadata method).
- Vercel Web Analytics is installed via `@vercel/analytics` and mounted in `app/layout.tsx`; it does not require a public env var.
- GA ID is controlled by `NEXT_PUBLIC_GA_ID`; GA loading is environment-gated in `app/layout.tsx`.
- Search indexing is initialized on demand rather than during every page load. Keep the command list mounted during loading and error states so typing and arrow keys cannot crash cmdk.
- Blog, recipe, and search filters use `src/hooks/useUrlFilters.tsx`. The URL holds query/filter state so Back, reload, and copied links restore the same collection. Filter edits replace the current history entry without moving the page. Keep `UrlFiltersSync` isolated in Suspense and the server snapshot empty so the exported HTML retains all default collection links.
- Nutrition topic URLs validate supported IDs and keep topic changes in browser history. Invalid IDs show the default topic rather than an empty panel.
- Nutrition guides use native section anchors; preserve IDs because search results and shared links target them.
- Video embeds load on demand and receive focus after the play control is replaced. Keep overlays off the active player and retain the direct YouTube fallback.
- Event availability is an email handoff, not a server submission. The form offers an editable-input-to-readonly-draft workflow for webmail, with clipboard/manual-copy recovery. Do not report registration as sent or completed on draft creation.
- Page sharing supports the device share sheet where available and always retains copy/manual-copy options. Native share cancellation is normal, not an error.
- `vercel.json` provides the production redirect plus baseline `nosniff`, referrer-policy, and same-origin frame headers.
- `npm run readiness:verify` and `npm run test:e2e:readiness` include a smoke check for SEO-sensitive assets (`sitemap.xml`, `seo-route-audit.json`, `search-index.json`).
- Readiness command sets now include:
  - `npm run readiness:verify` (full gate)
  - `npm run test:e2e:readiness` (focused browser pass)
  - `npm run test:e2e:perf` (web-vital smoke by route)
  - `npm run test:e2e:devices` (focused production-export journeys in eight browser/device contexts)
- These checks are part of the current launch criteria before publishing static output.

## Operational Notes
- Route coverage and SEO parity are validated during build with the repurposed prerender step.
- Detailed metadata behavior is documented in `docs/seo-metadata-implementation.md`.
- Deployment target is Vercel static export (`/out`), with app/runtime behavior split between `next.config.js`, App Router route files, and Vercel production rules in `vercel.json`.
- GitHub source of truth is `enzo-prism/rebellious-aging`; legacy references should stay in historical notes only.
- Public page-level affordances such as share controls should continue to be mounted in local page shells rather than the global header so routes can opt out cleanly, especially 404 and redirect flows.

## Recently Added/Noted Context
- Last migration focus: Vite SPA → Next.js App Router conversion with static-first export strategy.
- Keep `npm run build` as the canonical verification command after content/route changes.
- Blog post ordering behavior mirrors the original repo ordering contract: `blogPosts` entries are normalized and `getNextBlogPost` resolves by `blogNumber`, not by array position.
- The July 30, 2026 release adds public Blogs #89–#91 with Facebook CTAs, route coverage, and refreshed sitemap, search, and SEO artifacts. Valerie Sims' endorsement remains in the shared trusted-voices data from the July 27 release.
- The August 10, 2026 release removes the `55–105` age range from homepage and Welcome Letter copy and metadata. Other age-specific editorial references remain intentionally unchanged because they are outside the welcome-page scope.
- The August 12, 2026 update adds Wanda McDaniel's endorsement (`I think you are phenomenal!`) to the shared trusted-voices data shown on the homepage, Movement, and Speaking Events pages.
- The August 12, 2026 content pass also publishes Suz's Google Doc Blog #92, `Become "HER" First`, after confirming Blog #91 was already live. Generated artifacts for that post: 154 static pages, 149 audited SEO routes, 147 sitemap URLs, and 167 search documents.
- The August 14, 2026 content pass publishes Suz's Google Doc Blog #93, `Awareness is the Work` (`/blog/awareness-is-the-work`), as a public follow-up to Blog #92. Generated artifacts for that post: 150 audited SEO routes, 148 sitemap URLs, and 168 search documents.
- The August 20, 2026 Drive parity pass fills historical Blogs #36 and #40, updates Blog #59 to its newer Drive revision, and completes the numbered archive from #1 through #93. Generated artifacts now contain 152 audited SEO routes, 150 sitemap URLs, and 170 search documents.
- `app/robots.ts` and `app/sitemap.ts` are explicitly static, while dynamic App Router pages await the Next.js 16 `params` promise.

## Opportunities & Caveats
1. Long-form blog bodies are already extracted into `src/data/blogPostContent.tsx` (keyed by post id) with `src/views/BlogPost.tsx` as a thin renderer; the remaining scale concern is that all bodies share one large module — consider splitting per-post files as volume grows.
2. Ensure `src/data/seoRoutes.ts` and dynamic route params stay in sync when adding content routes.
3. Tests are now expanded across unit, component, accessibility, and readiness routes, but coverage should continue to grow as content and integrations expand.
4. Analytics and third-party script settings should stay env-gated for secure preview behavior.
5. When adding a new public route, keep the whole chain in sync (as `/guides` did): `src/data/seoRoutes.ts`, `app/sitemap.ts` + `scripts/generate-sitemap.ts`, `scripts/build-search-index.ts`, `scripts/generate-llms.ts`, Header/Footer nav, and `tests/e2e/route-matrix.spec.ts` (so the universal share contract stays explicit).

Sparkle on! ✨
