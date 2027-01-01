import { createRequire } from 'node:module';
const require = createRequire('/home/robert/org_v4/package.json');
const { chromium } = require('playwright');
const [url, sel, out, w, h, off] = process.argv.slice(2);
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: +w || 1440, height: +h || 900 }, hasTouch: +w < 700, isMobile: +w < 700 }); const p = await ctx.newPage();
await p.goto(url); await p.waitForTimeout(800);
await p.evaluate(([s, o]) => { const e = document.querySelector(s); scrollTo(0, e.getBoundingClientRect().top + scrollY - (+o || 0)); }, [sel, off]); await p.waitForTimeout(1500);
await p.screenshot({ path: out }); await b.close();
