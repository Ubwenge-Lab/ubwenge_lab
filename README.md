# Ubwenge Lab website (v3)

Organisation site for **Ubwenge Lab** and **E-Vuze**. Astro + small React islands + GSAP, Lenis and React Bits. Static output.

**Idea:** one walk to the pharmacy, shortened to a tap. Deep-forest scenes, cream sheets that slide over each other, brass light.

**Home, in order:** full-screen light scene (WebGL) → one pinned scroll story (find → reserve or deliver → doctor + video → reminders) → one large animated diagram (patient app, pharmacy, hospital, admin) → status strip → team → contact. At most 120 visible words (tested).

## Run

```bash
npm ci
npm run dev        # http://localhost:4321/ubwenge_lab/
npm run check      # astro check
SITE_URL=http://localhost:4321 SITE_BASE=/ npm run build && SITE_URL=http://localhost:4321 SITE_BASE=/ npm run preview -- --port 4321
npx playwright install chromium   # once
npm test           # Playwright: word budget, nav, status, diagram, pause motion, overflow, axe, links, redirects
scripts/lh.sh http://127.0.0.1:4321/ /tmp/lh.json   # Lighthouse (mobile)
node scripts/shots.mjs /tmp/shots                   # desktop + phone screenshots and scroll frames
```

Vercel preview / custom domain: build with `SITE_BASE=/` (GitHub Pages default is `/ubwenge_lab`).

## How the motion is layered

| Layer | Who gets it | Where |
| --- | --- | --- |
| HTML + CSS (sticky pinned stage, transitions, CSS light rays, diagram states) | everyone | `src/styles/global.css` |
| `lite.ts` (about 1.5 KB gz): menu, Pause motion, scroll → `data-step` / `data-dstep` | everyone | `src/scripts/lite.ts` |
| `engine.ts` (GSAP + ScrollTrigger + SplitText + Lenis, brass cursor, magnetic buttons), lazy after load | desktop ≥ 1024 px, fine pointer, motion on | `src/scripts/engine.ts`, `gate.ts` |
| React islands: React Bits **LightRays** (WebGL2 hero), **SpotlightCard** (team) | same as above (`client:media`) | `src/components/rb/` |

Phones, low-power and `prefers-reduced-motion` visitors never download the engine or React. **Pause motion** (header, also on phones) stops the lot and switches Home to a designed static layout (all four phone screens side by side, diagram fully lit). The choice is remembered.

## Content rules (binding)

Cash first; online payments built behind a switch, off by default. Staging only, 0 in production. Patient app: "in beta" only. Video visits: in staging, "not proven in a real call". English only (French and Kinyarwanda await native review). Phone UIs are drawings labelled **Sample**. No invented numbers or dates. Regulatory line exactly: "Working towards Rwanda MOH and Rwanda FDA alignment". Contact email lives in `src/config/site.ts`; team in `src/config/team.ts`.

## Credits

See `NOTICE.md` (React Bits, MIT + Commons Clause; GSAP; Lenis; fonts).
