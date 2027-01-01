// Usage: node refs.mjs <outDir>  (one site at a time, sequential; one browser)
import { chromium } from '/home/robert/org_v4/node_modules/playwright-core/index.mjs';
import sharp from '/home/robert/org_v4/node_modules/sharp/dist/index.cjs';
import fs from 'node:fs';

const outDir = process.argv[2];
fs.mkdirSync(outDir, { recursive: true });
const SITES = JSON.parse(fs.readFileSync(process.argv[3] || '/home/robert/org_v4_tools/sites.json', 'utf8'));

const browser = await chromium.launch();
const report = [];
for (const s of SITES) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'en-US' });
  const page = await ctx.newPage();
  const r = { key: s.key, url: s.url, ok: false };
  try {
    const resp = await page.goto(s.url, { waitUntil: 'domcontentloaded', timeout: 40000 });
    r.status = resp?.status();
    await page.waitForTimeout(3500);
    // dismiss cookie banners best-effort
    for (const t of ['Accept all', 'Accept', 'Got it', 'I agree', 'Allow all', 'Reject all']) {
      const b = page.getByRole('button', { name: t, exact: false }).first();
      if (await b.count().catch(() => 0)) { await b.click({ timeout: 800 }).catch(() => {}); break; }
    }
    const info = await page.evaluate(() => {
      const vis = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; };
      const txt = (e) => (e.innerText || '').replace(/\s+/g, ' ').trim();
      const navEl = document.querySelector('header nav, nav, header');
      const navLinks = navEl ? [...navEl.querySelectorAll('a')].filter(vis).map((a) => txt(a)).filter(Boolean).slice(0, 14) : [];
      const h1 = document.querySelector('h1');
      const fs = (e) => e ? Math.round(parseFloat(getComputedStyle(e).fontSize)) : null;
      const h2s = [...document.querySelectorAll('h2')].filter(vis).map((h) => ({ t: txt(h).slice(0, 70), fs: fs(h) })).slice(0, 14);
      const p = [...document.querySelectorAll('p')].find((e) => vis(e) && txt(e).length > 60);
      const foot = document.querySelector('footer');
      const footLinks = foot ? [...foot.querySelectorAll('a')].filter(vis).map(txt).filter(Boolean) : [];
      const fam = (e) => e ? getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '') : null;
      return { title: document.title, nav: navLinks, h1: h1 ? txt(h1).slice(0, 90) : null, h1fs: fs(h1), h1fam: fam(h1), h2s,
        bodyfs: p ? fs(p) : fs(document.body), bodyfam: fam(p || document.body), footer: [...new Set(footLinks)].slice(0, 40), height: document.documentElement.scrollHeight };
    });
    Object.assign(r, info);
    // scroll to wake lazy sections
    const H = Math.min(info.height, 9000);
    for (let y = 0; y < H; y += 700) { await page.evaluate((yy) => scrollTo(0, yy), y); await page.waitForTimeout(150); }
    await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(600);
    await page.screenshot({ path: `${outDir}/${s.key}-hero.png` });
    const buf = await page.screenshot({ fullPage: true, clip: { x: 0, y: 0, width: 1440, height: Math.min(info.height, 7200) } });
    await sharp(buf).resize({ width: 720 }).png({ quality: 70 }).toFile(`${outDir}/${s.key}-full.png`);
    r.ok = true;
    // sub pages
    for (const sub of s.subs || []) {
      try {
        await page.goto(sub.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await page.waitForTimeout(2500);
        for (let y = 0; y < 3000; y += 700) { await page.evaluate((yy) => scrollTo(0, yy), y); await page.waitForTimeout(150); }
        await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(400);
        const h = await page.evaluate(() => document.documentElement.scrollHeight);
        const b2 = await page.screenshot({ fullPage: true, clip: { x: 0, y: 0, width: 1440, height: Math.min(h, 4200) } });
        await sharp(b2).resize({ width: 720 }).png({ quality: 70 }).toFile(`${outDir}/${s.key}-${sub.name}.png`);
        r[`sub_${sub.name}`] = 'ok';
      } catch (e) { r[`sub_${sub.name}`] = 'fail ' + e.message.slice(0, 60); }
    }
  } catch (e) { r.err = e.message.slice(0, 120); }
  console.log(JSON.stringify(r).slice(0, 1800));
  report.push(r);
  await ctx.close();
}
fs.writeFileSync(`${outDir}/report.json`, JSON.stringify(report, null, 1));
await browser.close();
