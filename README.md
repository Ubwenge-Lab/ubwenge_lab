# Ubwenge Lab website

Static marketing site for **Ubwenge Lab** (the organisation) and **E-Vuze** (the product). Built with [Astro](https://astro.build), deployed to GitHub Pages. Ships no framework JavaScript. Scripts: a ~650-byte inline mobile-menu toggle, and a ~1 KB gate that loads the optional desktop motion layer (below) only when motion is allowed.

## Run and build

```bash
npm ci
npm run dev        # http://localhost:4321/ubwenge_lab/
npm run check      # astro check, TypeScript strict
npm run build      # static output in dist/
npm run preview    # serve dist/ locally
npm run og         # regenerate public/og.png, favicon.svg, apple-touch-icon.png
```

Needs Node 20.19 or newer (CI uses 22).

## Stack decision record

**Chosen: Astro (static output).** Pages are `.astro` components compiled to plain HTML and CSS, so the default cost is near-zero JavaScript. Layout, header, footer and sample-UI pieces are shared components. When the later phases need motion (GSAP/Lenis, a small shader), each can be an *island* loaded only where used, only when motion is allowed. It deploys to GitHub Pages for free via Actions.

**Rejected:**
- **Next.js:** heavier runtime and build, built for apps and shared client/server code that this site does not have.
- **Plain HTML (the previous site):** no components, so every page repeated its own header, footer and inline CSS; no build step for images, fonts or sitemap.

Known note: `npm audit` reports advisories in `svgo`'s dependency tree (pulled in by Astro for build-time SVG handling). It does not ship to visitors. Re-check when upgrading Astro.

## Where to change things

| What | Where |
| --- | --- |
| **Contact email** (every "Write to us" and "Request beta" link) | `CONTACT_EMAIL` in `src/config/site.ts`. One constant. |
| Privacy / terms links (draft pages in the E-Vuze web app) | `PRIVACY_URL`, `TERMS_URL` in `src/config/site.ts` |
| Exact MOH/FDA wording | `REGULATORY_LINE` in `src/config/site.ts` |
| Navigation | `NAV` in `src/config/site.ts` |
| Team list (name, role, initials, work email, LinkedIn; optional `github` left empty on purpose; no phone numbers) | `src/config/team.ts` (empty it to hide the section) |
| **Logo (stand-in)** | `src/components/Logo.astro` is the only place the mark is drawn. Also regenerate `public/favicon.svg`, `public/apple-touch-icon.png`, `public/og.png` with `npm run og` after editing the mark in `scripts/make-og.mjs`. |
| Colours, type, spacing | CSS variables at the top of `src/styles/global.css` |
| Site URL / base path | `astro.config.mjs` (env vars `SITE_URL`, `SITE_BASE`) |

The logo is a **stand-in** (leaf with a cross cut out) copied from the E-Vuze mobile app's brand assets. Replace it when the final logo exists.

### Palette tokens (60 / 30 / 10)

- ~60% cream and sand: `--cream #FBF8F3`, `--cream-tile #FFFDF9`, `--sand-100/200/300`
- ~30% green: `--green #1F5D4C` (action), `--green-press #17463A`, `--green-wash #EAF2EE`, `--forest #0F2A22` (dark sections)
- ~10% accent: `--gold #B08A3E` (hairlines, numerals of 24px and up, icons; **never body text**), `--gold-ink #7A5C1E` (gold that may be used for small text), `--terracotta #B4552D` (warnings and "not in stock" only)
- No blue, indigo, purple or pink anywhere.

Fonts: Fraunces (headings) and Inter (body), self-hosted from `@fontsource-variable/*`, Latin subset, `font-display: swap`, both preloaded.

## Deploy

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on push to `main` and on manual run. **The owner must switch the repo's Pages source to "GitHub Actions"** (Settings, Pages) before the first deploy. `ci.yml` runs `astro check` and the build on pull requests.

### Custom domain

Build with `SITE_URL=https://your-domain SITE_BASE=/` (set these as repository variables or edit the defaults in `astro.config.mjs`), and add a `public/CNAME` file containing the domain. Canonical URLs, sitemap and robots.txt follow automatically.

## Honesty rules (binding for all content)

1. No invented metrics, user counts, projected numbers, launch dates, testimonials or partner names.
2. Phone UIs show demo data from the E-Vuze test environment (`src/data/demo-snapshot.json`, refreshed by hand with `scripts/fetch-demo-snapshot.mjs`, never called from the site) and say so on the page.
3. Status chips are only **Live / Beta / In development / Planned**, and match reality on the day. The patient app is **Beta**.
4. Store buttons are "coming soon" placeholders, never fake links. No public testing URL.
5. Regulatory wording is exactly: "Working towards Rwanda MOH and Rwanda FDA alignment". Never claim approval.
6. Privacy policy and terms are **drafts** hosted in the E-Vuze web app; this repo contains no legal text.
7. No contact form without a backend. Contact is a `mailto:` link until the owner adds a real form handler.
8. Team: only people named in full on the previous site. Work email and LinkedIn are published with the owner's approval (24 Dec 2026), sourced from the private repo's team.html. Never phone numbers.
9. Any "AI" feature is listed as Planned until it exists.

## Motion and accessibility

- Scroll reveals use CSS `animation-timeline: view()` inside `@supports` and `prefers-reduced-motion: no-preference`. Without support, content is simply visible.
- Page-to-page cross-fade uses `@view-transition { navigation: auto }` (no JS) and is switched off for reduced motion.
- Skip link, visible focus rings, 44px minimum targets, one `h1` per page.

## Motion layer (optional, desktop only)

Libraries (all free, versions pinned in `package.json`): **Lenis** (smooth scroll, ~7 KB gz) **GSAP + ScrollTrigger** (~44 KB gz, home page only, own chunk `scene`) and **OGL** (~14 KB gz incl. the shader, home page only, own chunk `hero-shader`). Measured JS on Home with the layer on: ~67 KB gz in total (budget: 200 KB). Without the layer: ~1.6 KB.

**Pinned "Find medicine" scene (Home, desktop only).** Markup always contains the three stacked step rows (`.steps`) plus a hidden sticky phone (`FindPhone.astro`). When the same condition as above matches, an inline script sets `html.scene-on` before first paint (so there is no layout shift) and the CSS switches to a two-column layout with a CSS `position: sticky` phone. ScrollTrigger only reports which step is centred and swaps the phone screen (sample data only; step 3 carries the "In development" chip) and drives a gold progress hairline; it does not pin or add spacer elements, so the page keeps native scroll and keyboard users are never trapped. Without JS, on touch/mobile, or with reduced motion the section reads as the three stacked rows. If the motion chunk fails to load, the gate removes `scene-on` again.

- Loaded by `src/scripts/motion-gate.ts` (about 1 KB gz) after the `load` event and an idle callback, and only when **all** of these match: `prefers-reduced-motion: no-preference`, `pointer: fine`, viewport >= 1024 px. It re-checks when the window is resized or the OS setting changes. Phones, tablets and reduced-motion users never download it.
- Lenis only smooths wheel scrolling. It never touches touch input (`syncTouch: false`). Keyboard (PageDown, Space, Home/End, Tab) and find-in-page stay native. Same-page `#anchor` links are scrolled with the 88 px header offset (`HEADER_OFFSET` in `src/scripts/motion.ts`, same value as `scroll-padding-top` in `global.css`) and move focus to the target.
- Page-to-page navigation uses CSS cross-document view transitions (full page loads), so the layer re-initialises on each page and there is no `astro:after-swap` handling to maintain.
- **How to disable it entirely:** delete the line `<script>import '../scripts/motion-gate';</script>` and the small inline `scene-on` script above it in `src/layouts/Base.astro`. The site is fully usable without it.
- Licence note: GSAP (added in a later PR) is under the GSAP "Standard 'No Charge'" licence, free for commercial use as long as end users are not charged a fee to use the product.

**Hero.** The staggered entrance and the subtle phone parallax are CSS only (transform/opacity; the parallax uses `animation-timeline: scroll()` behind `@supports`, desktop widths only) and are removed under `prefers-reduced-motion: reduce`. The optional backdrop is one OGL fragment shader (`src/scripts/hero-shader.ts`): a soft cream/green/gold field drawn at quarter resolution, capped at 30 fps, paused when the hero is off-screen or the tab is hidden, and skipped when `Save-Data` is on or WebGL is unavailable. The static CSS gradient on `.section--wash` is always underneath, so the shader can fail without anyone noticing. To remove only the shader: delete the `[data-hero-bg]` block in `src/scripts/motion.ts`.

**Micro-interactions (CSS only, no JS).** Button hover lift and press states, nav underline hover, a thin gold scroll-progress hairline under the header (`animation-timeline: scroll(root)` behind `@supports`), and a page-to-page view transition (old page fades out, new one rises in; header stays put). Cards only change border/shadow on hover because they are not links. Everything sits inside `prefers-reduced-motion: no-preference`; under `reduce` nothing animates or transitions.

Gotcha: the CSS minifier folds `animation-timeline` into the `animation` shorthand, which Chrome then ignores. Scroll/view-timeline animations in `global.css` therefore use longhand properties (`animation-name`, `animation-timing-function`, ...) on purpose. Check `dist/` output if you change them.

## Style and motion level-up (PR 2)

`src/styles/motion.css` holds the new layer; `src/scripts/fx.ts` the pointer polish. All motion is inside `prefers-reduced-motion: no-preference`; scroll-driven parts sit in `@supports (animation-timeline: view())`. Text never animates opacity (only transform and clip-path), so contrast checks never see a half-faded state.

- **Chapters:** forest sections (`.chapter`) open from a rounded card to full bleed (clip-path on a view timeline) and have curved edges. Faint gold rings parallax behind them.
- **Kinetic hero:** the h1 is split into word masks at build time; words rise out of their masks.
- **Route draw:** the problem route is a `pathLength=1` stroke drawn by a view timeline; stops 2 and 3 pop in order.
- **Sticky deck:** Safe records / Hospitals / Pharmacies are plain `position: sticky` cards (desktop >= 900 px) that recede via named view timelines (`timeline-scope`). Stacked normally on mobile and under reduced motion.
- **Status ticker:** honest status chips scroll in a CSS marquee with a Pause button; static wrapped list under reduced motion.
- **Desktop fine pointer only (JS, ~1.3 KB gz):** cursor glow, magnetic buttons, phone tilt with moving highlight, chapter index dots.
- **Lenis:** lerp 0.085; keyboard scrolling and `window.scrollTo/scrollBy` are routed through Lenis, which fixes the snap-back about 1.5 s after a wheel scroll. Anchor jumps use distance-based easeOutExpo.
- **Page transition:** new page wipes up from the bottom edge (CSS view transition).
- Remove everything: delete the `motion.css` import in `Base.astro`; the pointer polish goes with the motion layer.

## Buttons and page polish (PR 4)

- **Button pair, every page:** magnetic pull (JS, desktop fine pointer, now on all `.btn`) plus a gold fill sweep that grows from the edge the pointer entered and retracts towards where it leaves (`--ex/--ey` set in `src/scripts/fx.ts`; CSS-only fallback sweeps from the bottom edge). Press-in depth (translate + inset shadow) and an arrow that nudges on hover. Reduced motion keeps only the colour change; the arrow is static.
- **Equal motion on all pages:** `Kinetic.astro` splits every page h1 into word masks; page heroes get the home entrance and drifting gold rings; `data-card` cards get a gold pointer spotlight and a slight tilt (fine pointer only); About, E-Vuze and Contact have forest chapter wipes; the chapter index appears on every page that has `data-chapter` sections.
- Demo data: `src/data/demo-snapshot.json` + `src/data/demo.ts` feed the hero phone, the Find medicine stage and the deck. Refresh by hand with `node scripts/fetch-demo-snapshot.mjs` (staging, public demo credential, never from the site).
