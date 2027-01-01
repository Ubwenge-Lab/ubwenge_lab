// node scripts/shots.mjs <outDir> [baseUrl]  -> desktop + phone PNGs of every page, plus scroll frames of Home.
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
const out = process.argv[2] ?? '/tmp/shots'; const base = process.argv[3] ?? 'http://127.0.0.1:4321';
mkdirSync(out, { recursive: true });
const pages = ['', 'e-vuze/', 'how-it-works/', 'status/', 'about/', 'contact/', '404/'];
const browser = await chromium.launch();
for (const [tag, vp, mobile] of [['d', { width: 1440, height: 900 }, false], ['m', { width: 390, height: 844 }, true]]) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: mobile, isMobile: mobile });
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); });
  page.on('pageerror', (e) => errs.push('PAGEERR ' + String(e).slice(0, 200)));
  for (const p of pages) {
    const name = p.replace(/\//g, '') || 'home';
    await page.goto(`${base}/${p}`, { waitUntil: 'load' });
    await page.waitForTimeout(2500);
    if (name === 'home') {
      const H = await page.evaluate(() => document.documentElement.scrollHeight);
      const frames = 12;
      for (let i = 0; i <= frames; i++) {
        await page.evaluate((y) => window.scrollTo(0, y), Math.round(((H - vp.height) * i) / frames));
        await page.waitForTimeout(tag === 'd' ? 1800 : 1300);
        await page.screenshot({ path: `${out}/${tag}-home-scroll-${String(i).padStart(2, '0')}.png` });
      }
    } else {
      const H2 = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < H2; y += 400) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(120); }
      await page.waitForTimeout(900); await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(800);
      await page.screenshot({ path: `${out}/${tag}-${name}.png`, fullPage: true });
    }
  }
  // static (paused / reduced-motion) Home
  await page.evaluate(() => localStorage.setItem('evuze-motion', 'off'));
  await page.goto(`${base}/`, { waitUntil: 'load' }); await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/${tag}-home-static.png`, fullPage: true });
  await page.evaluate(() => localStorage.removeItem('evuze-motion'));
  console.log(tag, 'console errors:', errs);
  await ctx.close();
}
await browser.close();
