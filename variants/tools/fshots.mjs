import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path';
const require = createRequire('/home/robert/org_v4/package.json');
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:8804', out = process.argv[3] || '/tmp/fs'; const only = (process.argv[4] || '').split(',').filter(Boolean);
fs.mkdirSync(out, { recursive: true });
const pages = ['index', 'products', 'how-it-works', 'progress', 'team', 'about', 'careers', 'contact', '404'];
const b = await chromium.launch();
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 700, isMobile: w < 700 }); const p = await ctx.newPage();
  for (const pg of pages) { if (only.length && !only.includes(pg)) continue; await p.goto(`${base}/${pg}.html`); await p.waitForTimeout(1400);
    const H = await p.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < H; y += 500) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(60); } await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(500);
    await p.screenshot({ path: `${out}/${pg}-${w}.png`, fullPage: true, timeout: 90000 }); }
  await ctx.close();
}
await b.close();
