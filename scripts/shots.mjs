// Screenshots every page at desktop and phone plus scroll frames. Usage: node scripts/shots.mjs <outdir> [baseUrl] [pagesCsv]
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
const out = process.argv[2] ?? 'shots';
const base = process.argv[3] ?? 'http://127.0.0.1:4321';
const pages = (process.argv[4] ?? '/,/about/,/e-vuze/,/how-it-works/,/team/,/contact/,/careers/,/nope/').split(',');
const sizes = (process.env.SIZES ?? 'd:1440x900,p:390x844').split(',').map((x) => { const [t, wh] = x.split(':'); const [w, h] = wh.split('x').map(Number); return [t, w, h, t === 'p' ? 2 : 1]; });
mkdirSync(out, { recursive: true });
const b = await chromium.launch();
for (const [tag, w, h, dpr] of sizes) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr === 2 ? 1 : 1, isMobile: tag === 'p', hasTouch: tag === 'p' });
  const pg = await ctx.newPage();
  for (const p of pages) {
    const name = (p === '/' ? 'home' : p.replace(/\//g, '')) || 'home';
    await pg.goto(base + p, { waitUntil: 'load' });
    await pg.waitForTimeout(1200);
    const H = await pg.evaluate(() => document.documentElement.scrollHeight);
    const n = Math.ceil(H / h);
    for (let i = 0; i < n; i++) {
      await pg.evaluate((y) => scrollTo(0, y), i * h); await pg.waitForTimeout(900);
      await pg.screenshot({ path: `${out}/${name}-${tag}-${String(i).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 72 });
    }
  }
  await ctx.close();
}
await b.close();
