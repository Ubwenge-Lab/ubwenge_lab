# Third-party notices

This site ships **no third-party JavaScript libraries** and **no React Bits code**. The hero light, the tap overlay, the velocity-linked status line, the two-lane network diagram, the dock and the journey diagram are original implementations (ideas only: velocity marquees, macOS-style dock, Apple-style scroll-scrubbed product pages, and from the free React Bits catalogue the ideas of split-text reveals, spotlight cards, magnetic buttons and count-up numbers, written from scratch in CSS and about 30 lines of TypeScript; no React Bits source is included). Page transitions use Astro's built-in ClientRouter (MIT).

| Item | Licence | Where |
| --- | --- | --- |
| Astro, @astrojs/sitemap | MIT | build tooling |
| Fraunces (variable, incl. italic) and Inter (variable), via `@fontsource-variable/*` | SIL Open Font Licence 1.1 | self-hosted woff2, no Google requests |
| Playwright, @axe-core/playwright (tests only) | Apache-2.0 / MPL-2.0 | `tests/`, not shipped |
| Lighthouse (measurement only) | Apache-2.0 | not shipped |
| sharp (og image, dev only) | Apache-2.0 | `scripts/make-og.mjs` |

## Product captures (`public/captures/`)
Images of the E-Vuze patient app and web portals, made from the product's own screenshot test harness and from read-only browsing of the staging web app as the public demo users. All data is seeded sample data; names of hospitals and people, e-mail addresses, order references and phone numbers were replaced or removed before capture. Owner approved publishing app screenshots.

## Earlier versions
Earlier prototypes used React Bits (MIT + Commons Clause, David Haz), GSAP and Lenis. They are not part of this build. If any is re-introduced, add its licence text here.
