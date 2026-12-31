# Ubwenge Lab website

Static site for **Ubwenge Lab** and **E-Vuze**, built with [Astro](https://astro.build). Official URL: https://ubwenge-lab.vercel.app (Vercel serves the `dev` branch). English only for now; copy lives in the pages and `src/config`, ready to be moved into translation files.

```bash
npm ci
npm run dev        # http://localhost:4321/
npm run check      # astro check
npm run build      # static output in dist/
npm run serve      # preview dist/ on http://127.0.0.1:4331
npm test           # Playwright: nav, status, diagram, pause motion, layout at 360/390/768/1280, axe, console, content rules
npm run lh         # Lighthouse (mobile) on every page; serve the build first
npm run og         # regenerate public/og.png, favicon and apple-touch icon
```

## Where to change things

| What | Where |
| --- | --- |
| Contact email, GitHub link, nav, privacy links, "last checked" date | `src/config/site.ts` |
| Status chips (one list for every page) | `src/config/status.ts` |
| Team (full names, titles, contact links) | `src/config/team.ts` |
| The four flow diagrams | `src/data/flows.ts` |
| Sample data for illustrations (all made up) | `src/data/sample.ts` |
| Colours, type, layout, motion | `src/styles/global.css` |
| Own JavaScript (about 3 KB gzip) | `src/scripts/site.ts`, `src/scripts/scene.ts` (lazy) |
| React Bits effects (islands, wide screens only, gated by Pause motion) | `src/components/fx/*.jsx`, copied components in `src/components/rb/` |

Palette: canvas `#FBF8F3`, tile `#FFFDF9`, ink `#1B211C`, muted `#5B6670`, rule `#E6E1D6`, action `#1F5D4C`, press `#17463A`, wash `#EAF2EE`, deep forest `#0F2A22`, terracotta `#B4552D` (warnings only), amber `#8A6A1F`, brass `#B08A3E` (hairlines and dots only). Fonts: Fraunces and Inter, self-hosted.

## Honesty rules

1. No invented numbers, dates, partners or testimonials. No AI triage claim.
2. Screens are labelled "Illustration with sample data". All names in samples are made up.
3. Status words: Beta, Staging, In development, In review, Off, Planned. Nothing is "Live" until it is.
4. Staging means built and tested on the staging environment, not launched. Nothing is in production.
5. Cash first. Online payments are built behind a switch that is off.
6. Regulatory wording is exactly "Working towards Rwanda MOH and Rwanda FDA alignment".
7. Privacy policy and terms are drafts hosted in the E-Vuze web app.

## Motion

Effects are decoration. They are off on phones, touch screens and under "reduce motion", and every page has a **Pause motion** button (header and footer; the choice is remembered). Without JavaScript the site is complete. The pinned "Find medicine" scene is CSS `position: sticky` driven by a lazy 1 KB script; below 900 px, or with motion off, it is three stacked steps. The effects are React Bits components (Aurora, DotGrid, ShinyText, RotatingText, ScrollVelocity, CountUp, ScrollStack, SpotlightCard, TiltedCard, Magnet), loaded lazily only on wide screens, with designed static fallbacks. See `NOTICE.md` for credits and the licence text.
