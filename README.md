# Ubwenge Lab website

Static site for **Ubwenge Lab** (the organisation) and **E-Vuze** (the product). Built with [Astro](https://astro.build) 7, static output, TypeScript checked, no third-party JavaScript. The design is "First light": one calm dawn over Rwanda's hills. Hills are the recurring device (hero backgrounds, the footer scene, faint line backdrops).

## Run and build

```bash
npm ci
npm run dev        # http://localhost:4321/
npm run check      # astro check (TypeScript strict), must be 0 errors
npm run build      # static output in dist/
npm run preview    # serve dist/ on http://127.0.0.1:4321
npm test           # Playwright e2e + layout + axe (needs `npm run build && npm run preview` running)
npm run og         # regenerate public/og.png, favicon.svg, apple-touch-icon.png
```

Needs Node 20.19 or newer (CI uses 22). First time only: `npx playwright install chromium`.

Site URL and base path: `SITE_URL` and `SITE_BASE` environment variables (defaults: the Vercel host and `/`), see `astro.config.mjs`.

## Structure

| Path | What |
| --- | --- |
| `src/pages/` | `index` (Home), `about`, `e-vuze` (Products), `how-it-works` (under Products), `team`, `contact`, `careers`, `404`, `robots.txt.ts` |
| `src/layouts/Base.astro` | head (title, description, canonical, Open Graph, manifest, icons), effect-tier boot script, `ClientRouter` |
| `src/components/` | `Nav`, `Footer` (the dawn scene, persists across pages), `HeroBg`, `PageHero`, `SectionHeader`, `StickyChapters`, `ValueStage`, `GlanceStrip`, `PrincipleCard`, `NetworkMini`, `ProductCard`, `SoonCard`, `BarrierCard`, `ValueCard`, `Timeline`, `PhoneApp`, `NetworkDiagram`, `FlowCard`, `PortalFrame` |
| `src/data/*.ts`, `src/config/*.ts` | all copy and facts, typed (values, about, products, how, home, contact, team, site settings) |
| `src/lib/scenes.ts` | the original SVG illustrations (only used for the four barrier cards and the four values) |
| `src/scripts/` | vanilla TypeScript: `site.ts` (reveals, split headings, tabs, stages, rail), `fx.ts` (one WebGL hero effect), `net.ts` (network diagram), `phone.ts` |
| `src/styles/` | `base.css` (tokens, nav, buttons, hero), `pages.css` (page blocks), `home.css` (Home), `polish.css` (type scale and audit fixes, loaded last) |
| `tests/` | Playwright: `site`, `layout` (13 viewports), `a11y` (axe) |

### Where to change things

| What | Where |
| --- | --- |
| Contact email (every "Write to us" and "Request beta" link) | `CONTACT_EMAIL` in `src/config/site.ts` |
| Privacy and terms (drafts hosted in the E-Vuze web app) | `PRIVACY_URL`, `TERMS_URL` in `src/config/site.ts` |
| Regulator line | `REGULATORY_LINE` in `src/config/site.ts` |
| Navigation | `NAV` in `src/config/site.ts` |
| Team | `src/config/team.ts` |
| Home facts, principles, diagram sides | `src/data/home.ts` |
| Old URLs that redirect | `redirects` in `astro.config.mjs` and `vercel.json` |

## Design notes

- **Palette:** night forest `#06201b` / `#0b2e27`, dawn apricot `#f6b36b` (the one accent: "the next thing to do"), ember `#a33f1c` (text-safe on cream), paper `#f7f2e8`, mint `#a9e0c6`. All text pairs are at least 4.5:1 (checked with axe and a contrast tool).
- **Type:** Instrument Serif (display, italic carries the emphasis word) and Geist (body, UI), both self-hosted from `public/fonts` (SIL OFL 1.1). One scale, set in `polish.css`: h2 1.95 to 3.2 rem, lede 1 to 1.2 rem, hero h1 up to 5.6 rem (6.2 rem from 2000 px). Root font size grows to 20 px from 2000 px wide and 24 px from 2400 px.
- **Motion tiers**, chosen before first paint from `<html>` classes: `fx-full` (desktop), `fx-lite` (phones, coarse pointer, 2 cores or less: no WebGL, no parallax, no scroll scrubbing, short fades), `fx-off` (`prefers-reduced-motion`: everything static and visible). Animation is transform and opacity only. The single WebGL effect (light ribbons behind the Home hero) renders at 0.4x resolution, is capped at 30 fps, and pauses off-screen and in hidden tabs.
- **Page transitions:** Astro `ClientRouter`. Nav and footer use `transition:persist`, so they never re-render; `site.ts` re-runs `init()` on `astro:page-load` and releases listeners on `astro:before-swap`. Astro replaces `<html>` attributes on swap, so the tier classes are re-applied on `astro:after-swap` (Base.astro).
- **Sticky-scroll portals** (`StickyChapters.astro`): pinned preview, chapters on the right, a rail of links that marks the chapter in view with `aria-current="step"`. Used for Products "Three portals", Home values and How it works "Follow a request". Under 960 px and with reduced motion the preview is stacked inside each chapter.
- **Imagery** exists only in the four barrier cards (About) and the values (Home stage, About cards). Everywhere else: type, cards, diagrams and faint hill lines. Product screenshots are real captures with sample data and a visible "Sample data" badge.

## Content rules for editors (binding)

1. No invented metrics, user counts, forecasts, launch dates, testimonials or partner names. Never reuse the old false claims (a February 2026 launch, 10K+ patients, 50+ pharmacies, 8M+ by 2032, 30 or 20 percent targets).
2. Staging only; nothing is in production. The patient app is "in beta" (nothing stronger). Pharmacy and hospital tools "run on staging".
3. Online payments are built behind a switch and off by default: no payment wording on organisation pages.
4. Video visits: "not proven in a real call". Reminders: "not yet on real devices".
5. Languages: English only for now (Kinyarwanda and French await native review).
6. Screens and sample UIs say "Sample data"; no real hospital or personal names.
7. Regulator line, exactly: "Not yet approved by Rwanda MOH or Rwanda FDA."
8. No "AI triage" claims. Agri AI is "Coming soon, early prototype".
9. Public repo: no internal repo names, file paths or private links in copy.
10. Contact is a `mailto:` link until the owner adds a form handler. Team: only people named in full on the previous site; never phone numbers.
11. Removed on purpose, do not bring back: a Progress page, status counts or cards, roadmap cards, a Pause motion button, a route map, Team on Home, a "Talk to us" band, an About band before the footer, extra closing calls to action on Careers and Contact (the footer scene is the only closing).

## Testing

`npm test` runs three Playwright files against a running preview (`SITE_TEST_URL` overrides the URL): every page (load, one h1, nav, footer, no console errors, redirects, client navigation, sticky rails, reduced motion, phone tier), layout (no horizontal scroll and no hero or footer overlap at 1280x720, 1366x768, 1440x900, 1536x864, 1858x995, 1920x1080, 2560x1440, 360x640, 390x844, 412x915, 844x390 and 125 and 150 percent zoom), and axe (0 serious or critical, desktop and phone) plus tap targets of at least 44 px. CI runs them on every pull request.

## Deploy

Vercel builds the Astro project as is (`npm run build`, output `dist/`). `vercel.json` adds permanent redirects for the old URLs. `.github/workflows/deploy.yml` (GitHub Pages, push to `main`) belongs to the previous site and is not touched here; if it is ever used with this code, set `SITE_URL` and `SITE_BASE` in that workflow.
