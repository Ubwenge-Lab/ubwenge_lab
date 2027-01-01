// usage: node peek.mjs <url> <out.png> [w=1440] [h=900] [scrollFrac=0] [full=0]
import { createRequire } from 'node:module';
const require = createRequire('/home/robert/org_v4/package.json');
const { chromium } = require('playwright');
const [url, out, w = 1440, h = 900, sf = 0, full = 0] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const ctx = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, hasTouch: +w < 700, isMobile: +w < 700 });
const p = await ctx.newPage();
const errs = []; p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', (e) => errs.push('PAGEERR ' + e.message));
await p.goto(url); await p.waitForTimeout(+(process.env.PEEKWAIT || 1200));
if (+full) { const H = await p.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < H; y += 500) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(90); } await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300); }
else if (+sf) { const H = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight); await p.evaluate((y) => scrollTo(0, y), H * +sf); await p.waitForTimeout(900); }
await p.screenshot({ path: out, fullPage: !!+full });
const sw = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth, document.documentElement.scrollHeight]);
console.log('errors:', errs.length ? errs : 'none', 'scrollW/innerW/H', sw.join('/'));
await b.close();
