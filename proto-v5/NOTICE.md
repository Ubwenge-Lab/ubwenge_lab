# Third-party notices (prototype v5)

This prototype ships **no third-party JavaScript**. All code (page transitions, split-word headings, scroll-lit mission text, tabs, accordion, the One network diagram, the WebGL light ribbons) is original, written for this site.

## React Bits (reactbits.dev, David Haz): ideas only
React Bits is licensed MIT + Commons Clause; free components may be used on a website, but the component source may not be redistributed or sold. We read the free catalogue for interaction ideas (SplitText masked word rise, SpotlightCard hover, Aurora / Light Rays style backgrounds, Magnet-style button lift) and re-implemented them from scratch in vanilla JS, CSS and GLSL. **No React Bits source code is included**, and no paid or Pro component or template is used. If React Bits code is copied in the Astro build, add its licence text here and keep to the free components.

## Fonts (self-hosted woff2, no requests to Google)
| Font | Licence | Files |
| --- | --- | --- |
| Instrument Serif (regular, italic), via `@fontsource/instrument-serif` | SIL Open Font License 1.1 | `assets/fonts/LICENSE-InstrumentSerif-OFL.txt` |
| Geist (variable), via `@fontsource-variable/geist` | SIL Open Font License 1.1 | `assets/fonts/LICENSE-Geist-OFL.txt` |

## Illustrations
Every illustration (the connected town, sunrise and constellation scenes, the four value scenes, the four barrier scenes, the contact letter, footer and hero hills) is original SVG drawn for this prototype by generating paths in `_build/scenes.mjs`. **No photographs and no third-party artwork are used**, so there are no image credits to record. The owner asked for free photographs where they fit; judgement call: stock photographs of people in clinics or pharmacies could be mistaken for real E-Vuze users or real facilities, and each licence would need checking, so concrete, human, sample-free illustrations were used instead. If photographs are added later (CC0 / Unsplash / Pexels licences only), record source, author and licence here.

## Product captures (`assets/cap/`)
Images of the E-Vuze patient app and web portals from the product's own screenshot harness and read-only browsing of the staging web app as the public demo users. All data is seeded sample data; names of hospitals and people, e-mail addresses, order references and phone numbers were replaced or removed. Owner approved publishing app screenshots. Reused from branch `redesign/v4`.

## Measurement tools (not shipped)
Playwright (Apache-2.0), axe-core (MPL-2.0), Lighthouse (Apache-2.0).
