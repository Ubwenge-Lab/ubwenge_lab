# Notices

## React Bits (reactbits.dev)

React Bits is licensed under "MIT + Commons Clause" (Copyright (c) 2026 David Haz): you may use its components inside an
application, website or product, but you may not sell, sublicense or redistribute the components themselves.
This repository is public, so **no React Bits source code is copied or ported here**. We read the licence and the
DotGrid, ShinyText and scroll-effect ideas, and wrote our own small vanilla versions:

| Idea (React Bits name) | Our code |
| --- | --- |
| DotGrid: dots that react to the pointer | `src/scripts/site.ts`, section 5 (canvas, about 40 lines) |
| ShinyText: a light sweep over one word | `.shine` in `src/styles/global.css` (CSS gradient) |
| ScrollStack: cards that stack while scrolling | `.deck` and `.door-card` (CSS `position: sticky`) |
| SpotlightCard: glow that follows the pointer | `[data-spot]` (CSS variable set in `site.ts`) |
| SplitText-style word reveal | `.w` word masks in `PageHero.astro` and the home headline (CSS) |
| Aurora / light-rays backdrop | `.hero-aurora` (two CSS radial gradients) |

Nothing was copied, so no licence text needs to travel with the code. If React Bits code is ever added, keep its licence
text in this file.

## Fonts

Fraunces and Inter are served from this site (npm packages `@fontsource-variable/*`, SIL Open Font License 1.1). No Google runtime calls.

## Removed in this redesign

GSAP, Lenis and OGL are no longer used. The pinned "Find medicine" scene was rebuilt with CSS `position: sticky` plus a 1 KB lazy script.
