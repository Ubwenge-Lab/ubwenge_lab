// Lists visible text nodes whose computed size is under 13px. node scripts/smalltype.mjs [baseUrl]
import { chromium } from '@playwright/test';
const base = process.argv[2] || 'http://127.0.0.1:4321';
const pages = ['/', '/about/', '/e-vuze/', '/how-it-works/', '/team/', '/contact/', '/careers/'];
const b = await chromium.launch();
for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
  const ctx = await b.newContext({ viewport: vp }); const pg = await ctx.newPage();
  for (const u of pages) {
    await pg.goto(base + u, { waitUntil: 'networkidle' });
    const r = await pg.evaluate(() => {
      const out = {};
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) {
        const n = w.currentNode; if (!n.textContent.trim()) continue;
        const e = n.parentElement; const cs = getComputedStyle(e);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        const rc = e.getBoundingClientRect(); if (!rc.width || !rc.height) continue;
        if (e.closest('svg,.sr,[aria-hidden="true"]') && false) continue;
        const f = parseFloat(cs.fontSize);
        if (f < 12.99) { const k = (e.className && e.className.baseVal === undefined ? e.className : e.tagName) + ' ' + f.toFixed(1); out[k] = (out[k] || 0) + 1; }
      }
      return out;
    });
    const keys = Object.keys(r); if (keys.length) console.log(name, u, JSON.stringify(r));
  }
  await ctx.close();
}
await b.close(); console.log('done');
