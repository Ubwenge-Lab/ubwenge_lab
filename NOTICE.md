# Third-party notices

## React Bits (David Haz)

Components copied from https://reactbits.dev (repository https://github.com/DavidHDev/react-bits), used in this organisation website:

| Component | File | Used for |
| --- | --- | --- |
| LightRays | `src/components/rb/LightRays.jsx`, `LightRays.css` | WebGL2 brass light in the Home hero (desktop, motion on) |
| SpotlightCard | `src/components/rb/SpotlightCard.jsx`, `SpotlightCard.css` | Pointer light on the team cards (desktop, fine pointer) |

`HeroFx.jsx` and `TeamCard.jsx` in the same folder are this project's thin wrappers around them.

React Bits is licensed **MIT + Commons Clause**. We use the components as part of a website, which the licence allows. We do not sell, sublicense or redistribute the components themselves. Licence text (from the repository's `LICENSE.md`, copyright 2026 David Haz):

```
MIT + Commons Clause License Condition v1.0

Copyright (c) 2026 David Haz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, and distribute the Software as part of an application, website, or product, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

Commons Clause Restriction

You may use this Software, including for any commercial purpose, so long as you do not sell, sublicense, or redistribute the components themselves-whether alone, in a bundle, or as a ported version.

The same restriction covers the React Bits tools (Background Studio, Texture Lab, Shape Magic, Center Stage, Sound Lab and any tools added later) and the sounds in the sound library. You may not sell, sublicense, or redistribute the tools or the sounds themselves, or offer the tools or a substantially similar copy of them as a hosted service-whether alone, in a bundle, or as a ported version.

What you make with the tools is yours to use. You can use exported code, images, videos, and audio files in any personal or commercial application, website, or product, including paid ones. You may not sell or redistribute the exports on their own, either individually or as the product itself, such as a sound, texture, background, or template pack.

No Warranty

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Other libraries

- GSAP (ScrollTrigger, SplitText): GSAP "Standard No Charge" licence, free for this use (visitors are not charged).
- Lenis: MIT.
- React, React DOM, Astro: MIT.
- Fraunces and Inter (self-hosted via Fontsource): SIL Open Font Licence 1.1.

## Variant prototypes (`variants/`, branch `redesign/v4-variants`, not for production)

| Item | Where | Status |
| --- | --- | --- |
| React Bits **Aurora** (free) | `variants/src/shared/aurora.js` | **Copied and ported to vanilla JS**: fragment shader, colour maths and render logic from `Aurora.jsx`; React removed, paused by the site's Pause switch. Used in Family A hero 1, Family C hero 2. |
| React Bits Magnet, SpotlightCard, GlowCursor, Dock, Stack, StaggeredMenu, Topography (free) | `variants/src/shared/fx.js`, `variants/src/b/b.js`, `variants/src/c/c.js` | **Ideas only, own implementations** (no source copied): magnetic buttons, pointer spotlight on cards, soft cursor glow, magnifying dock, draggable card stack, staggered full-screen menu. The contour lines are this project's own SVG generator. |
| GSAP 3.15.1 (+ ScrollTrigger) | `variants/*/assets/vendor/` | GSAP "Standard no charge" licence, as already used by the v3 site. |
| Lenis 1.3.32 | `variants/*/assets/vendor/lenis.min.js` | MIT. Only on fine pointers, off on touch and low-end devices. |
| Fraunces (incl. italic), Inter, JetBrains Mono (Family C only) | `variants/*/assets/fonts/` | SIL Open Font Licence 1.1, self-hosted, no Google runtime calls. |

No React Bits Pro or paid template was opened or copied. React Bits licence: MIT + Commons Clause (copy in `variants/src/shared/REACTBITS-LICENSE.md`, copyright 2026 David Haz); we use components as part of a website and do not redistribute them on their own.

### Final view (variants/final)
No React Bits source code is copied into the final view (the Aurora port is used only in the earlier variant prototypes, not here). The bottom dock magnification, soft cursor glow and route map are original implementations; React Bits Dock and GlowCursor were ideas only. GSAP and Lenis are not loaded. Fonts: Fraunces and Inter (OFL), self-hosted.
