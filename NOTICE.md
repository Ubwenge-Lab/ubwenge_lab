# Notices

## React Bits (https://reactbits.dev)

Components in `src/components/rb/` are copied from React Bits (JS + CSS variants, from the public registry at reactbits.dev/r),
by David Haz, with small edits noted in the file headers. They are used inside this organisation website, which is what the licence allows.

| Component | Used for | Where |
| --- | --- | --- |
| Aurora | hero background (WebGL, desktop, lazy) | `src/components/fx/HeroFx.jsx` |
| DotGrid | sub-page heroes and the contact band | `src/components/fx/DotsFx.jsx` |
| ShinyText | one word in the home headline | `src/components/fx/Shiny.jsx` |
| RotatingText | the rotating verb under the headline | `src/components/fx/Rotator.jsx` |
| ScrollVelocity | the status marquee under the hero | `src/components/fx/Velocity.jsx` |
| CountUp | the "3" in the three honest numbers | `src/components/fx/Count.jsx` |
| ScrollStack | the three portals stacking while you scroll | `src/components/fx/Stack.jsx` |
| SpotlightCard | feature and privacy cards | `src/components/fx/SpotGrid.jsx` |
| TiltedCard | the team cards | `src/components/fx/Tilt.jsx` |
| Magnet | call-to-action buttons | `src/components/fx/MagnetBtn.jsx` |

All of them load lazily after first paint, only on wide screens with motion on, and have a designed static fallback.

### Licence text (as published by React Bits)

MIT + Commons Clause License Condition v1.0

Copyright (c) 2026 David Haz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, and distribute the Software **as part of an application, website, or product**, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

## Commons Clause Restriction

You may use this Software, including for any commercial purpose, **so long as you do not sell, sublicense, or redistribute the components themselves-whether alone, in a bundle, or as a ported version.**

The same restriction covers the React Bits tools (Background Studio, Texture Lab, Shape Magic, Center Stage, Sound Lab and any tools added later) and the sounds in the sound library. **You may not sell, sublicense, or redistribute the tools or the sounds themselves, or offer the tools or a substantially similar copy of them as a hosted service-whether alone, in a bundle, or as a ported version.**

What you make with the tools is yours to use. You can use exported code, images, videos, and audio files in any personal or commercial application, website, or product, including paid ones. **You may not sell or redistribute the exports on their own, either individually or as the product itself, such as a sound, texture, background, or template pack.**

## No Warranty

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


## Fonts

Fraunces and Inter are served from this site (npm packages `@fontsource-variable/*`, SIL Open Font License 1.1). No Google runtime calls.

## npm dependencies added for the effects

`react`, `react-dom`, `@astrojs/react` (islands) and `motion` (MIT, used by CountUp, RotatingText and ScrollVelocity).
