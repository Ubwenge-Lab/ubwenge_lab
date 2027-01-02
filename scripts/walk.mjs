// Four user walkthroughs. node scripts/walk.mjs [baseUrl] [outdir]
import { chromium, devices } from '@playwright/test';
const base = process.argv[2] || 'http://127.0.0.1:4321'; const out = process.argv[3] || '/tmp/walk';
import fs from 'node:fs'; fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch(); const log = (...a) => console.log(...a);
const tap = async (pg, sel) => { const r = await pg.locator(sel).first().boundingBox(); return r ? `${Math.round(r.width)}x${Math.round(r.height)}` : 'none'; };

// 1. Patient, slow 4G phone 390x844 (and 360 / 412 overflow check)
{
  for (const w of [360, 390, 412]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 800 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }); const pg = await ctx.newPage();
    const cdp = await ctx.newCDPSession(pg); await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    let bytes = 0; pg.on('response', async (r) => { try { const h = r.headers()['content-length']; bytes += h ? +h : 0; } catch {} });
    const t0 = Date.now(); await pg.goto(base + '/', { waitUntil: 'load' });
    const lcp = await pg.evaluate(() => new Promise((res) => { new PerformanceObserver((l) => res(Math.round(l.getEntries().at(-1).startTime))).observe({ type: 'largest-contentful-paint', buffered: true }); setTimeout(() => res(-1), 3000); }));
    const over = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    log(`P1 ${w}px: load ${Date.now() - t0} ms, LCP ${lcp} ms, ~${Math.round(bytes / 1024)} KB transferred (content-length), horizontal overflow ${over}px`);
    if (w === 390) {
      // task: find what it is and how to try the patient app
      await pg.screenshot({ path: `${out}/p1-home.png` });
      await pg.locator('.nav a[data-nav="/e-vuze/"], .nav a:has-text("Products")').first().tap();
      await pg.waitForURL('**/e-vuze/**'); await pg.waitForLoadState('load');
      log('P1 path: Home -> tap Products (dock) ->', pg.url().replace(base, ''), '| dock tap', await tap(pg, '.nav a:has-text("Products")'));
      const beta = pg.locator('a:has-text("beta access")').first(); log('P1 beta CTA on Products present:', await beta.count(), 'size', await tap(pg, 'a:has-text("beta access")'));
      await pg.screenshot({ path: `${out}/p1-products.png` });
      await pg.goto(base + '/how-it-works/'); await pg.waitForLoadState('load');
      const rows = await pg.evaluate(() => [...document.querySelectorAll('.flow--v .fl')].filter((f) => f.offsetParent).slice(0, 3).map((f) => { const r = (s) => (f.querySelector(s) || f).getBoundingClientRect(); return { who: Math.round(r(".role").width), b: Math.round(r('b').width), p: Math.round(r('p').width), sameRow: r('.role').top === r('b').top }; }));
      log('P1 how-it-works step rows (widths, side-by-side?):', JSON.stringify(rows));
      await pg.locator('.flow--v:visible').first().scrollIntoViewIfNeeded(); await pg.screenshot({ path: `${out}/p1-how.png` });
    }
    await ctx.close();
  }
}
// 2. Pharmacy owner 1366x768
{
  const ctx = await b.newContext({ viewport: { width: 1366, height: 768 } }); const pg = await ctx.newPage();
  await pg.goto(base + '/'); await pg.screenshot({ path: `${out}/p2-home.png` });
  const heroBtn = await pg.locator('.hero .btn').first().boundingBox(); log('P2 Home hero CTA inside first screen:', heroBtn && heroBtn.y + heroBtn.height <= 768, JSON.stringify(heroBtn && { y: Math.round(heroBtn.y) }));
  await pg.locator('.nav a:has-text("Products")').first().click(); await pg.waitForURL('**/e-vuze/**');
  await pg.waitForTimeout(500); await pg.screenshot({ path: `${out}/p2-products.png` });
  const txt = await pg.locator('main').innerText();
  log('P2 path: Home -> Products. Pharmacy portal mentioned:', /pharmacy/i.test(txt), '| sample data labelled:', (txt.match(/Sample data/g) || []).length, 'times | beta link:', await pg.locator('a:has-text("beta access")').count());
  const tabs = await pg.locator('[role=tab]').count(); log('P2 tabs/steps on page:', tabs);
  await ctx.close();
}
// 3. Hospital administrator 1440x900: Products -> How it works -> Contact
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const pg = await ctx.newPage();
  await pg.goto(base + '/e-vuze/'); 
  await pg.locator('a:has-text("How it works")').first().click(); await pg.waitForURL('**/how-it-works/**');
  const t = await pg.locator('main').innerText();
  log('P3 path: Products -> How it works. Hospital/provider role present:', /hospital|provider|clinic/i.test(t), '| regulator line in footer:', await pg.locator('footer').innerText().then((x) => x.includes('Not yet approved by Rwanda MOH or Rwanda FDA.')));
  await pg.screenshot({ path: `${out}/p3-how.png` });
  await pg.locator('.nav a:has-text("Contact")').first().click(); await pg.waitForURL('**/contact/**');
  const mail = await pg.locator('a[href^="mailto:"]').first().getAttribute('href'); log('P3 Contact mailto:', mail);
  await pg.locator('.copy, button:has-text("Copy")').first().click().catch(() => {}); log('P3 copy button feedback:', await pg.locator('#toast, .toast').first().innerText().catch(() => 'n/a'));
  await ctx.close();
}
// 4. Investor 2560x1440
{
  const ctx = await b.newContext({ viewport: { width: 2560, height: 1440 } }); const pg = await ctx.newPage();
  await pg.goto(base + '/'); await pg.screenshot({ path: `${out}/p4-home.png` });
  const fs1 = await pg.evaluate(() => getComputedStyle(document.querySelector('.hero h1')).fontSize); log('P4 hero h1 size at 2560:', fs1);
  for (const u of ['/about/', '/team/', '/careers/']) { await pg.goto(base + u); await pg.waitForLoadState('load'); const o = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth); const mw = await pg.evaluate(() => Math.round(document.querySelector('main').getBoundingClientRect().width)); log('P4', u, 'overflow', o, 'main width', mw); await pg.screenshot({ path: `${out}/p4${u.replace(/\//g, '-')}.png` }); }
  const about = await (await ctx.newPage()); await about.goto(base + '/about/'); const t = await about.locator('main').innerText();
  log('P4 About states: staging only:', /staging/i.test(t), '| no production claim "in production" positive:', !/live in production|launched/i.test(t));
  await ctx.close();
}
await b.close();
