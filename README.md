# Ubwenge Lab website (v4)

Static site for **Ubwenge Lab** and **E-Vuze**, built with [Astro](https://astro.build). No framework JavaScript: one small script (`src/scripts/site.ts`, ~4 KB) handles Pause motion, header hide/compact, tabs, the scroll-driven phone story and the status line.

## Run, build, test
```bash
npm ci
npm run dev          # http://localhost:4321/
npm run build && npm run preview -- --port 4321
npx playwright install chromium   # once
npm test             # needs the preview running on :4321
npm run check        # astro check
npm run og           # regenerate og.png / favicon / apple-touch-icon
```
Canonical host is https://ubwenge-lab.vercel.app (`astro.config.mjs`). For another host or a sub-path: `SITE_URL=... SITE_BASE=/sub npm run build` (the GitHub Pages workflow does this).

## Where to change things
| What | Where |
| --- | --- |
| Contact email, privacy/terms links, regulator line, dock items | `src/config/site.ts` |
| Status board, Home status line, story steps and frames, portals | `src/config/content.ts` |
| Team (names, roles, work e-mails, LinkedIn) | `src/config/team.ts` |
| Product captures (webp) | `public/captures/` (see NOTICE.md for how they were made and what was redacted) |
| Colours, type | tokens at the top of `src/styles/base.css` |
| Footer (one component, every page, never repeats the dock links) | `src/components/Footer.astro` |

## Evidence behind the status board
Each "Built and tested" line maps to code in the public repo `Ubwenge-Lab/back-end` (linked on the Progress page). Patient app claims come from the private `evuze_mobile` repo and are kept to "in beta". Nothing is in production; online payments are built behind a switch that is off (shown on Progress only); video visits are "not proven in a real call"; English only for now.

## Honesty rules (binding for all content)
1. No invented metrics, user counts, dates, testimonials or partner names.
2. Captures show seeded sample data and are labelled "Sample data". Hospital, person, e-mail, phone and order details are replaced or removed.
3. Staging only, 0 in production. Patient app: "in beta". Video visits: "not proven in a real call". English only for now.
4. Regulatory wording is exactly "Not yet approved by Rwanda MOH or Rwanda FDA." Never claim approval.
5. Online payments never appear on Home; Progress says "Built, switched off".
6. Privacy and terms are drafts hosted in the E-Vuze web app; this repo contains no legal text.
7. No contact form without a backend: contact is `mailto:`.
8. Team: names, titles, work e-mail and LinkedIn as approved by the owner. No phone numbers.
9. Nothing from Verlet / VerletRobotics.

## Motion and accessibility
- Transform and opacity only; no animated dashed strokes, drop-shadow filters or scrubbed CSS variables. The only scroll-scrubbed piece is the phone story (desktop with a mouse, motion on): one rAF, frame crossfade by opacity, tap overlay by transform.
- **Pause motion** (header and footer) is stored in `localStorage` and also applies automatically for `prefers-reduced-motion` and low-end devices (<= 2 GB / <= 2 cores). Off means: no pinned story (calm step cards with a real screen each), a wrapped status list instead of a moving line, static network dots.
- Phones and tablets always get the calm layout. Skip link, visible focus, 44 px targets, one `h1` per page, WAI-ARIA tabs with arrow keys, no keyboard traps (the story is plain scrolling, not a focus trap).
- Header: transparent over the hero, compact pill after scrolling, hides going down and returns going up (no backdrop-filter).
