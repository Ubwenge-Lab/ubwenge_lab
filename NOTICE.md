# Third-party notices

This site ships **no third-party JavaScript**. All code (page transitions wiring, split-word headings, scroll-lit mission text, tabs, sticky stages, the network diagram, the WebGL light ribbons) is original, written for this site. Runtime dependencies are Astro (MIT) and `@astrojs/sitemap` (MIT).

## React Bits (reactbits.dev, David Haz): ideas only
React Bits is licensed MIT + Commons Clause. We read the free catalogue for interaction ideas (SplitText masked word rise, ScrollReveal text, SpotlightCard hover, Aurora and Light Rays style backgrounds) and re-implemented them from scratch in vanilla TypeScript, CSS and GLSL. **No React Bits source code is included**, and no paid or Pro component or template is used. If React Bits code is ever copied in, add its licence text here and keep to the free components.

## Fonts (self-hosted woff2 in `public/fonts`, no requests to Google)
| Font | Licence | Licence file |
| --- | --- | --- |
| Instrument Serif (regular, italic), via `@fontsource/instrument-serif` | SIL Open Font License 1.1 | `public/fonts/LICENSE-InstrumentSerif-OFL.txt` |
| Geist (variable), via `@fontsource-variable/geist` | SIL Open Font License 1.1 | `public/fonts/LICENSE-Geist-OFL.txt` |

## Illustrations
Every illustration (the four value scenes, the four barrier scenes and the hills) is original SVG drawn for this site by generating paths in `src/lib/scenes.ts` and `src/lib/hills.ts`. No photographs and no third-party artwork are used, so there are no image credits to record. If photographs are added later (CC0, Unsplash or Pexels licences only), record source, author and licence here.

## Product captures (`src/assets/cap/`)
Images of the E-Vuze patient app and web portals, taken from the product's screenshot harness and from the staging web app as public demo users. All data is seeded sample data; names, e-mail addresses, order references and phone numbers were replaced or removed. The owner approved publishing app screenshots.

## Measurement tools (not shipped)
Playwright (Apache-2.0), axe-core (MPL-2.0), Lighthouse (Apache-2.0), sharp (Apache-2.0).
