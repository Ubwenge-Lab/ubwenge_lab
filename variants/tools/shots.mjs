import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path';
const require = createRequire('/home/robert/org_v4/package.json');
const { chromium } = require('playwright');
const ROOT = '/home/robert/org_var/variants'; const OUT = path.join(ROOT, 'shots'); fs.mkdirSync(OUT, { recursive: true });
const T = { timeout: 90000 };
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 700, isMobile: w < 700 }); const p = await ctx.newPage();
  for (const f of ['a', 'b', 'c']) {
    for (const hero of [1, 2, 3]) { await p.goto(`file://${ROOT}/${f}/index.html?hero=${hero}${(f === 'a' && hero === 1) || (f === 'c' && hero === 2) ? '&gl=on' : '&gl=off'}`); await p.waitForTimeout(3500); await p.screenshot({ path: `${OUT}/${f}/hero${hero}-${w}.png`, ...T }); }
    await p.goto(`file://${ROOT}/${f}/index.html`); await p.waitForTimeout(1200);
    const H = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    for (const fr of [0, 25, 50, 75, 100]) { await p.evaluate((y) => scrollTo(0, y), Math.round(H * fr / 100)); await p.waitForTimeout(1300); await p.screenshot({ path: `${OUT}/${f}/frame${fr}-${w}.png` }); }
  }
  await p.goto(`file://${ROOT}/c/index.html`); await p.waitForTimeout(800); await p.click('#mbtn'); await p.waitForTimeout(1300); await p.screenshot({ path: `${OUT}/c/menu-${w}.png` });
  await p.goto(`file://${ROOT}/diagrams/index.html`); await p.waitForTimeout(1500); const Hh = await p.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < Hh; y += 600) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(80); } await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(500);
  await p.screenshot({ path: `${OUT}/diagrams-${w}.png`, fullPage: true });
  await ctx.close();
}
await b.close(); console.log('shots done');
