// Usage: node perf.mjs <baseUrl> <out.json> [variantsCsv] [profilesCsv]
// Measures long tasks, frame pacing while scrolling, CDP task metrics under CPU throttling.
import { chromium } from '/home/robert/org_v4/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';

const [base, out, vcsv = 'full', pcsv = 'desktop2x,desktop4x,mobile4x'] = process.argv.slice(2);
const PROFILES = {
  desktop2x: { cpu: 2, ctx: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }, mobile: false },
  desktop4x: { cpu: 4, ctx: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }, mobile: false },
  mobile4x: { cpu: 4, ctx: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2.75, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 13; SM-A135F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36' }, mobile: true },
};
// variants isolate one suspect by blocking its chunk
const VARIANTS = {
  full: { block: [], init: '' },
  nowebgl: { block: [/HeroFx/], init: '' },
  noengine: { block: [/engine\./], init: '' },
  nofx: { block: [/HeroFx/, /engine\./], init: '' },
  motionoff: { block: [], init: "try{localStorage.setItem('evuze-motion','off')}catch(e){}" },
};

const INIT = `
window.__lt = []; window.__frames = [];
try { new PerformanceObserver(l => { for (const e of l.getEntries()) window.__lt.push([e.startTime, e.duration]); }).observe({ type: 'longtask', buffered: true }); } catch(e){}
window.__rec = false; let last = 0;
(function tick(t){ if (window.__rec) { if (last) window.__frames.push(t - last); } last = t; requestAnimationFrame(tick); })(0);
`;

const pct = (a, p) => { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
const sum = (a) => a.reduce((x, y) => x + y, 0);

async function run(browser, pname, vname) {
  const P = PROFILES[pname], V = VARIANTS[vname];
  const ctx = await browser.newContext(P.ctx);
  await ctx.addInitScript(INIT + V.init);
  const page = await ctx.newPage();
  for (const re of V.block) await page.route(re, (r) => r.abort());
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: P.cpu });
  await cdp.send('Performance.enable');
  const t0 = Date.now();
  await page.goto(base + '/', { waitUntil: 'load' });
  await page.waitForTimeout(4000); // let idle-loaded engine + WebGL boot
  const boot = await cdp.send('Performance.getMetrics');
  const bm = Object.fromEntries(boot.metrics.map((m) => [m.name, m.value]));
  const res = await page.evaluate(() => {
    const r = performance.getEntriesByType('resource');
    const js = r.filter((e) => /\.js($|\?)/.test(e.name));
    return { jsCount: js.length, jsKB: Math.round(js.reduce((s, e) => s + (e.encodedBodySize || 0), 0) / 1024),
      totalKB: Math.round(r.reduce((s, e) => s + (e.encodedBodySize || 0), 0) / 1024), lt: window.__lt.slice() };
  });
  const bootLong = res.lt.map((x) => x[1]);
  const segs = await page.evaluate(() => {
    const top = (s) => { const e = document.querySelector(s); return e ? Math.round(e.getBoundingClientRect().top + scrollY) : null; };
    const H = (s) => { const e = document.querySelector(s); return e ? Math.round(e.getBoundingClientRect().height) : null; };
    return { hero: [top('#hero'), H('#hero')], story: [top('#story'), H('#story')], network: [top('#network'), H('#network')], full: [0, document.documentElement.scrollHeight] };
  });
  const result = { profile: pname, variant: vname, boot: { jsCount: res.jsCount, jsKB: res.jsKB, totalKB: res.totalKB,
    longTasksBoot: bootLong.length, tbtBootMs: Math.round(sum(bootLong.map((d) => Math.max(0, d - 50)))),
    scriptMs: Math.round(bm.ScriptDuration * 1000), layoutMs: Math.round(bm.LayoutDuration * 1000), styleMs: Math.round(bm.RecalcStyleDuration * 1000), taskMs: Math.round(bm.TaskDuration * 1000) }, scroll: {} };

  for (const [name, [y, h]] of Object.entries(segs)) {
    if (y == null) continue;
    await page.evaluate((yy) => { scrollTo(0, yy); }, y);
    await page.waitForTimeout(1200);
    const vh = P.ctx.viewport.height;
    const dist = Math.max(0, Math.min(h - vh * (name === 'story' ? 0 : 0), name === 'full' ? Math.min(h, 9000) : h));
    const before = await cdp.send('Performance.getMetrics');
    await page.evaluate(() => { window.__frames.length = 0; window.__lt.length = 0; window.__rec = true; });
    const t1 = Date.now();
    if (!P.mobile) {
      await page.mouse.move(700, 450);
      let done = 0; const step = 50; // 50px wheel tick every ~16ms ~ 3000 px/s, a brisk wheel-scroll
      while (done < dist) { await page.mouse.wheel(0, step); done += step; await page.waitForTimeout(16); }
    } else {
      await cdp.send('Input.synthesizeScrollGesture', { x: 200, y: 600, yDistance: -dist, speed: 2500, gestureSourceType: 'touch' });
    }
    await page.waitForTimeout(500);
    const wall = Date.now() - t1;
    const r2 = await page.evaluate(() => { window.__rec = false; return { f: window.__frames.slice(), lt: window.__lt.slice() }; });
    const after = await cdp.send('Performance.getMetrics');
    const d = (n) => (after.metrics.find((m) => m.name === n).value - before.metrics.find((m) => m.name === n).value) * 1000;
    const f = r2.f.filter((x) => x < 1000);
    const busy = sum(f);
    result.scroll[name] = { distPx: Math.round(dist), wallMs: wall, frames: f.length,
      fpsAvg: +(f.length / (busy / 1000)).toFixed(1), p50ms: +pct(f, .5).toFixed(1), p95ms: +pct(f, .95).toFixed(1), maxMs: +Math.max(0, ...f).toFixed(0),
      pctOver33: +(100 * f.filter((x) => x > 33.4).length / Math.max(1, f.length)).toFixed(1), pctOver20: +(100 * f.filter((x) => x > 20).length / Math.max(1, f.length)).toFixed(1),
      longTasks: r2.lt.length, tbtMs: Math.round(sum(r2.lt.map((x) => Math.max(0, x[1] - 50)))),
      scriptMs: Math.round(d('ScriptDuration')), layoutMs: Math.round(d('LayoutDuration')), styleMs: Math.round(d('RecalcStyleDuration')) };
  }
  await ctx.close();
  return result;
}

const browser = await chromium.launch({ args: ['--enable-gpu-rasterization', '--ignore-gpu-blocklist', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const all = [];
for (const v of vcsv.split(',')) for (const p of pcsv.split(',')) {
  try { const r = await run(browser, p, v); all.push(r); console.log(JSON.stringify(r)); }
  catch (e) { console.log('ERR', p, v, e.message); }
}
await browser.close();
fs.writeFileSync(out, JSON.stringify(all, null, 1));
