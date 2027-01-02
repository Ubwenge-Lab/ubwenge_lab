# Ubwenge Lab organisation site, prototype v5: concept brief (2027-01-02)

Prototype only (round 2: owner feedback applied). Branch `redesign/v5-proto` (no PR, nothing deployed). Staging only, 0 in production.

## The idea: "First light"
Ubwenge means wisdom. Rwanda is the land of a thousand hills. The whole site is one calm dawn over those hills: the page opens in the last of the night and the light rises as you read. Hills are the recurring device (hero backgrounds, the footer edge, the team avatars' warm glows), so every page feels like the same place at a different hour. Home welcomes the visitor and speaks the mission; Products is where the product lives; About is read chapter by chapter.

## Palette (reasons)
- Night forest `#06201b` / `#0b2e27`: the dark ground; it is the deep end of the E-Vuze green, so the product screenshots (cream and forest `#1f5d4c`) sit on it without clashing.
- Dawn apricot `#f6b36b`, sun `#ffd89a`, ember `#c4522b` (text-safe on cream): the one warm accent. It means "the next thing to do" (buttons, active nav, italic words).
- Paper `#f7f2e8`, tile `#fffcf6`: warm cream surfaces, the same family as the app canvas.
- Mint `#a9e0c6`: labels and "answer" lanes on dark.
Contrast: body text ink on paper, cream on night; muted text is at least 4.5:1 on both.

## Type (self-hosted, SIL OFL 1.1, no runtime Google calls)
- Instrument Serif (regular and italic): display. Condensed, editorial, human; italic carries the emphasis word in each headline.
- Geist (variable): body and UI. Calm and very legible at small sizes.
The E-Vuze app uses a different serif, so the organisation reads as its own voice but not as a stranger.

## Motion language
Slow, soft, one easing (`cubic-bezier(.22,1,.36,1)`). Headings rise word by word out of a mask, content follows 100 ms later ("heading first, then content"). Hills drift at different speeds on scroll. The mission sentence lights up word by word as you scroll (desktop). Pages change with a night curtain that wipes up while the nav stays put. All animation is transform and opacity only. One WebGL effect (soft light ribbons behind the Home hero; own 25-line shader, 0.4x resolution, paused off-screen).
Tiers: `fx-full` (desktop), `fx-lite` (phones, coarse pointer, 2 cores or less: no WebGL, no parallax, no scroll scrubbing, no split-words, short fades), `fx-off` (prefers-reduced-motion: everything static and visible, no curtain).

## Structure
Nav: Home, About, Products, Team, Contact. One surface per viewport: a floating pill at the top (width 700 px and up, and on short landscape screens); a labelled bottom dock on phones, with only a small logo mark floating top-left. How it works sits under Products (switch at the top of both pages). Careers, Privacy (draft), Terms (draft), GitHub live in the footer.
- Home: hero (headline, one sentence, one button), then numbered chapters with titles: 01 Who we are, 02 What we're about, 03 Our mission, 04 Our products (E-Vuze + Coming soon: Agri AI, Project partners), then a band to About.
- About: sticky chapter rail, nine chapter cards (one idea each), tabs for mission/vision/approach, expanding panels for the four barriers, big quotes, timeline, CEO message, How we decide.
- Products: hero with the floating web app and phone; "Three portals" as a sticky stage that follows the text (not three tiles); the patient app as a step-driven phone with the real captures; a full-viewport One network with two lanes per link.
- How it works: journey grid and three tabbed request flows.
- Team: "The people behind Ubwenge Lab", five designed initials tiles, Join us card. Contact: email, copy button, four "write as" cards.

## What I borrowed (ideas only)
Research round (fetch-based, so text-level): Stripe (heading first, then tiles that animate when seen), Linear (short chapter headings, one idea per block), mPharma (three audience panels, staggered), Moderna and PIH (numbers and sections introduced by a clear heading), Anthropic (quiet text nav). React Bits (MIT + Commons Clause, free components only): the ideas of SplitText (masked word rise), CountUp/ScrollReveal text, SpotlightCard hover and Aurora/Light-Rays style backgrounds, re-implemented from scratch in vanilla JS/CSS/GLSL. No React Bits source is included, so nothing needs redistributing (see NOTICE.md). No GSAP, Lenis, OGL or three: the page does not need them and Lighthouse is better without.

## What I removed from the owner's list (D, L, N)
Progress page and tab; all counts and status cards; repos, paths and "check it" links; Pause motion (reduced motion is automatic); repeated Request beta and email; Team on Home; route map; Talk-to-us band; right-side illustrations on sub-page heroes (only Products keeps the web app + phone composition). Request beta: Products hero and the footer only. The email: Contact and footer only.

## Open points for the owner
1. CEO message text is from the first site; it needs Daniel Gakumba Ntwali's approval before launch (a small "awaiting approval" tag is visible in the prototype only).
2. The exact wording of the earlier "project partners, coming soon" card could not be found in git history (searched every commit). The card here is written from the first site's partner sentence; please confirm the wording.
3. The contact email is the address already in the repo config (a personal Gmail). Confirm it, or give a domain address.
4. Privacy and Terms point at the drafts in the staging web app.


## Round 2: owner feedback (full-screen sections, imagery, footer scene) and my judgement calls
Kept as is: hero and navigation. Done:
- Home re-laid out. Who we are is a two-column split (heading, statement and link on the left; an illustrated connected town with three fact rows on the right). What we're about is a full-screen philosophy scene, then Our values as a sticky stage: one value per scroll step with its own illustration crossfading beside the text. Mission and Vision each get a full-screen split with their own illustration (sunrise rings; a constellation of connected points), Our products fills a screen, the About band sits on a dawn scene.
- Footer is a full-screen dawn scene (sky, sun, layered hills, mission line and the one Request beta button over it, dark base with contact, More and the outline wordmark below) and the same on every page.
- About: The four barriers are image cards (long queue at a clinic, three disconnected buildings, a long road to a far pharmacy, a signpost with question marks). Every chapter is a near-full-screen card with a paired illustration (Who we are, Pillars, Solution, Story, plus scene backgrounds); values are illustrated cards.
- Contact, How it works, Team, Products: sections use min-height 100svh where content is rich enough; Contact gained an illustrated letter scene.
Judgement calls that differ from the wording:
1. Illustrations, not photographs. Stock photos of clinics or queues can be mistaken for real E-Vuze users or facilities and each needs a licence check; I drew original SVG scenes instead (zero image weight problems, no layout shift, recorded in NOTICE.md). Photographs can still be added later under CC0/Unsplash/Pexels rules.
2. Full height is applied where content earns it. On landscape screens under 560 px tall the sections fall back to natural height; on 2560 px screens the container widens to 1880 px and type scales instead of stretching three lines over the screen; the About page keeps the chapter rail (one idea per screen) rather than snapping; no scroll snapping anywhere (it fights trackpads and reading).
3. Values use a sticky stage rather than four tiles: it gives each value a whole screen without a long empty page, and stacks into illustrated cards on phones.
4. Phones keep cards stacked with illustration on top; the WebGL hero and all scroll-linked effects stay desktop only.

## Checks run (local headless Chromium, software rendering; no real phone or GPU)
- Playwright: 8 pages x 21 viewports (1280x720, 1366x768, 1440x900, 1536x864, 1858x995, 1920x1080, 2560x1440, 360x640, 390x844, 412x915, 844x390, 768x1024, 1280x800, 1152x720 / 960x600 / 1093x614 / 911x512 as browser zoom 125 and 150 percent): 0 console errors, 0 horizontal overflow (per element, because the body clips), 0 overlaps between nav or dock, hero content and footer. The top pill hides while scrolling down and returns on scroll up, so it never sits over page or footer content; axe-core on all pages at 1440 and 390: 0 serious or critical.
- Lighthouse mobile (rerun after the round-2 changes): performance 94 to 96, accessibility 100, best practices 96 to 100, SEO 100; TBT 0 to 110 ms, CLS 0, LCP 2.3 to 2.8 s.
- Scroll fps under 2x CPU throttle: Home (WebGL on) 51 fps average, p95 33 ms; Products portals, network and phone 60 fps.
- Skill checklists applied: design-taste-frontend, ux-heuristics, microinteractions, top-design, refactoring-ui, web-design-guidelines (touch-action, selection colour, focus-visible, no `transition: all`, custom easing, reduced motion). ux MCP: check_contrast (all text pairs at least 5.2:1), suggest_microinteraction (copy button turns green with a toast).
- Self-critique rounds: (1) own screenshots, (2) scripted overlap/axe/overflow tests, (3) two read-only reviewers over all 140 frames, fixes applied, (4) round 2 after the owner's feedback, two more full reviewers over all 140 frames.

## Four-user walk-through
- Patient on slow 4G phone: lite tier (no WebGL, parallax, scrubbing), bottom dock, illustrations are inline SVG (no image requests), Products images lazy WebP of 25 to 40 KB.
- Pharmacy owner, 1366x768: hero fits; the sticky portal stage fits inside 768 px; phone steps are one click each.
- Hospital administrator: About is chaptered with a rail, barrier cards with illustrations; draft policies and the regulator line are in the footer and About; no claims beyond staging and beta.
- Investor on a large monitor: 1880 px container and 20 px base type from 2000 px; mission, vision and network at full viewport.

## Round 3: owner feedback (imagery only where wanted, sticky-scroll, cleanup)
- Imagery now exists only in About's four barrier cards and the values (Home stage, About cards). Removed: Home Who we are, About Who we are, Mission, Vision, Approach, Solution, Story, philosophy scene, Contact mail image, Careers art, the bridge and band scenes. They are re-composed with type, fact rows, structure and faint hill-line backgrounds. The Products three-portals section keeps its real product captures (sample data).
- Home: the About band before the footer is removed.
- Sticky-scroll pattern (rail of links 01/02/03 and a pinned preview on the left; chapters with numeral, title, one line, three checks and a "scroll to see next" hint on the right; last chapter has a CTA; the rail marks the active step with aria-current; under 960 px and under reduced motion the preview is stacked inside each chapter; opacity-only swaps): Products "Three portals" (browser-window preview with the Sample data badge in the bar), Home values (illustration preview), How it works "Follow a request" (step-by-step flow card). Not applied where it would not help: About keeps its chapter rail (long prose), Products phone app keeps its tab list (screens, not chapters), the network diagram stays full-screen. Note: the Products last chapter carries "Ask for beta access" as the owner's sample asks, which adds a third Request beta place (hero, footer, this chapter).
- Five open findings closed: values section now opens with header and first step on one screen; at 2400 px and wider the container is 2200 px with 24 px type and a bigger Products hero composition; the How it works matrix is replaced with seven "day" cards with no empty cells; Team tiles got faint ridge lines and larger initials; Products hero devices scale at 2560.
