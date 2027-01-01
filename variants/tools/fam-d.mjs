// Diagram gallery: every diagram alternate on one page (light and dark themes).
import path from 'node:path';
import { root, SRC, ic, write, emitShared, sprite } from './lib.mjs';
const OUT = path.join(root, 'variants/diagrams');
const items = [
  ['network', 'network', 'dark', 'One network (liked original, rebuilt)', 'Family A home. Hub and spokes, edge icons, travelling dots.'],
  ['orbit', 'orbit', 'dark', 'Alternate 1: Orbit', 'Family B home. Roles orbit one platform.'],
  ['layers', 'layers', 'light', 'Alternate 2: Layers', 'Family B products, Family C products. People, services, platform.'],
  ['route', 'route', 'dark', 'Alternate 3: Route map', 'Family C home (scroll-driven) and hero. Stylised Rwanda outline, sample route.'],
  ['journey', 'journey', 'light', 'Alternate 4: Journey', 'Family B how it works, Family C hero 3. A sample day.'],
  ['flow-delivery', 'flow', 'light', 'How it works: request to delivery', 'Swimlane flow.', 'delivery'],
  ['flow-visit', 'flow', 'light', 'How it works: appointment and video', 'Swimlane flow. Video not proven in a real call.', 'visit'],
  ['flow-remind', 'flow', 'light', 'How it works: reminders', 'Swimlane flow. Phone alerts not yet tested on real devices.', 'remind'],
  ['roadmap', 'roadmap', 'light', 'Progress: roadmap line', '14 items, built / in progress / next.'],
  ['rings', 'rings', 'light', 'About: principles', 'Three principles around one core.'],
];
export function build() {
  emitShared(path.join(OUT, 'assets'), true);
  const sec = items.map(([id, t, th, h, c, k]) => `<section class="g g--${th}"><div class="g__h"><h2>${h}</h2><p>${c}</p></div><div class="g__d" data-dg="${t}" data-theme="${th}"${k ? ` data-kind="${k}"` : ''}></div></section>`).join('');
  write(path.join(OUT, 'index.html'), `<!doctype html><html lang="en" class="js" data-motion="on"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Diagram alternates · Ubwenge Lab variants</title><link rel="stylesheet" href="assets/diagrams.css"><style>
@font-face{font-family:'Fraunces Variable';font-display:swap;font-weight:100 900;src:url(assets/fonts/fraunces-latin-wght-normal.woff2) format('woff2-variations')}@font-face{font-family:'Inter Variable';font-display:swap;font-weight:100 900;src:url(assets/fonts/inter-latin-wght-normal.woff2) format('woff2-variations')}
:root{--f-text:'Inter Variable',system-ui,sans-serif;--f-disp:'Fraunces Variable',Georgia,serif}*{box-sizing:border-box}body{margin:0;font:400 1rem/1.6 var(--f-text);background:#FBF8F3;color:#1B211C}
header{padding:32px clamp(20px,5vw,72px);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}h1{font:380 clamp(2rem,4vw,3rem)/1.05 var(--f-disp);margin:0}a{color:#1F5D4C}
.pause{min-height:44px;padding:0 16px;border-radius:999px;border:1px solid #E6E1D6;background:#fff;font:600 .875rem var(--f-text)}.pause svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;vertical-align:-4px;margin-right:6px}
.g{padding:clamp(28px,4vw,56px) clamp(20px,5vw,72px);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:clamp(16px,4vw,56px);align-items:center}.g--dark{background:#0F2A22;color:#F4EFE4}.g--dark p{color:rgba(244,239,228,.78)}.g h2{font:400 1.75rem/1.1 var(--f-disp);margin:0 0 8px}.g p{margin:0;color:#5B6670}.g__d{max-width:760px;width:100%}
@media(max-width:860px){.g{grid-template-columns:1fr}}[hidden]{display:none}</style></head><body>${sprite()}<header><div><h1>Diagram alternates</h1><p style="margin:6px 0 0;color:#5B6670">All SVG, transform/opacity only, paused off-screen. <a href="../index.html">Back</a></p></div><button class="pause" data-pause type="button" aria-pressed="false"><svg><use href="#i-pause"/></svg><span class="pause__t">Pause motion</span></button></header>${sec}<script src="assets/diagrams.js"></script><script src="assets/fx.js"></script></body></html>`);
}
