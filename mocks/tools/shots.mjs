// node shots.mjs <mocksDir> <outDir>  : screenshots + word counts + overflow check
import { chromium } from '/home/robert/org_v4/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
const [dir, out, only] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const pages = ['index', 'products', 'how-it-works', 'progress', 'team', 'about', 'careers', 'contact', '404', 'alt-talk', 'alt-cursor', 'alt-roadmap'].filter((p) => !only || only.split(',').includes(p));
const VP = { desk: { width: 1440, height: 900 }, phone: { width: 390, height: 844 } };
const browser = await chromium.launch();
const res = {};
for (const [k, vp] of Object.entries(VP)) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: k === 'phone' ? 2 : 1, isMobile: k === 'phone', hasTouch: k === 'phone' });
  const page = await ctx.newPage();
  for (const p of pages) {
    await page.goto(`file://${dir}/${p}.html`, { waitUntil: 'load' });
    await page.waitForTimeout(1800);
    const info = await page.evaluate(() => {
      const main = document.querySelector('main');
      const clone = main.cloneNode(true);
      clone.querySelectorAll('svg, [data-nocount], script, style, .team--page, .sr').forEach((e) => e.remove());
      const txt = clone.innerText.replace(/\s+/g, ' ').trim();
      // svg text counted separately (diagram labels are visible words)
      const svgWords = [...main.querySelectorAll('svg text')].map((t) => t.textContent.trim()).filter(Boolean);
      const teamCards = main.querySelectorAll('.team--page .tcard__name, .team--page .tcard__role');
      const hs = [...main.querySelectorAll('h1,h2,h3')].map((h) => ({ tag: h.tagName, t: h.innerText.replace(/\s+/g, ' ').trim(), w: h.innerText.trim().split(/\s+/).length, fs: Math.round(parseFloat(getComputedStyle(h).fontSize)) }));
      return { words: txt ? txt.split(' ').length : 0, svgText: svgWords, overflowX: document.documentElement.scrollWidth > innerWidth + 1, h1fs: hs.find((h) => h.tag === 'H1')?.fs, headings: hs, bodyfs: Math.round(parseFloat(getComputedStyle(document.body).fontSize)), height: document.documentElement.scrollHeight };
    });
    res[`${p}.${k}`] = info;
    await page.screenshot({ path: `${out}/${p}-${k}-view.png` });
    await page.screenshot({ path: `${out}/${p}-${k}-full.png`, fullPage: true });
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync(`${out}/report.json`, JSON.stringify(res, null, 1));
for (const [k, v] of Object.entries(res)) console.log(k, 'words', v.words, 'svgText', v.svgText.length, 'overflowX', v.overflowX, 'h1', v.h1fs, 'h', v.height);
