import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire('/home/robert/org_v4/package.json');
const { chromium } = require('playwright');
const out = '/home/robert/org_var/variants/shots/final'; fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch();
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 700, isMobile: w < 700 }); const p = await ctx.newPage();
  for (const pg of ['index', 'about', 'how-it-works']) {
    await p.goto(`file://${process.cwd()}/final/${pg}.html`); await p.waitForTimeout(1200);
    const H = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    for (const fr of [0, 25, 50, 75, 100]) { await p.evaluate((y) => scrollTo(0, y), Math.round(H * fr / 100)); await p.waitForTimeout(1300); await p.screenshot({ path: `${out}/frame-${pg}-${fr}-${w}.png` }); }
  }
  await ctx.close();
}
await b.close(); console.log('frames done');
