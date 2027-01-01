// fps of the signature interactions under 2x CPU throttle. Software WebGL on this machine (SwiftShader): WebGL numbers are pessimistic.
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire('/home/robert/org_v4/package.json');
const { chromium } = require('playwright');
const out = {}; const THR = +(process.env.THR || 2);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
async function run(name, url, w, h, touch, action) {
  if (process.env.ONLY && !name.startsWith(process.env.ONLY)) return;
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch, deviceScaleFactor: touch ? 2 : 1 });
  const p = await ctx.newPage(); const c = await ctx.newCDPSession(p);
  await p.goto(url); if (process.env.CSS) await p.addStyleTag({ content: process.env.CSS }); await p.waitForTimeout(1500);
  await c.send('Emulation.setCPUThrottlingRate', { rate: THR });
  await p.evaluate(() => { window.__f = []; window.__lt = 0; new PerformanceObserver((l) => { window.__lt += l.getEntries().length; }).observe({ entryTypes: ['longtask'] }); (function r(t) { window.__f.push(t); requestAnimationFrame(r); })(performance.now()); });
  await action(p);
  const r = await p.evaluate(() => { const f = window.__f; const d = []; for (let i = 1; i < f.length; i++) d.push(f[i] - f[i - 1]); d.sort((a, b) => a - b); const tot = f[f.length - 1] - f[0]; return { frames: d.length, fps: +(d.length / (tot / 1000)).toFixed(1), p95ms: +d[Math.floor(d.length * 0.95)].toFixed(1), maxms: +d[d.length - 1].toFixed(0), longTasks: window.__lt }; });
  out[name] = r; console.log(name, JSON.stringify(r)); await ctx.close();
}
const wheel = async (p, steps, dy, gap = 16) => { await p.mouse.move(700, 450); for (let i = 0; i < steps; i++) { await p.mouse.wheel(0, dy); await p.waitForTimeout(gap); } await p.waitForTimeout(300); };
const base = (f, port) => `http://localhost:${port}/${f}`;
// A: pinned phone story: jump to story start then wheel through it
await run('A home: pinned phone story scroll', base(process.env.Q ? 'index.html?' + process.env.Q : 'index.html', 8801), 1440, 900, false, async (p) => { const y = await p.evaluate(() => document.querySelector('[data-story]').getBoundingClientRect().top + scrollY); await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(500); await wheel(p, 150, 60); });
await run('A home: whole page wheel scroll', base('index.html', 8801), 1440, 900, false, async (p) => { await wheel(p, 200, 90); });
await run('A progress page wheel scroll (no story)', base('progress.html', 8801), 1440, 900, false, async (p) => { await wheel(p, 150, 70); });
await run('A hero 1 idle (Aurora WebGL, software GL)', base('index.html?gl=on', 8801), 1440, 900, false, async (p) => { await p.waitForTimeout(3000); });
await run('A home phone 390: story scroll (touch, 2x throttle)', base('index.html', 8801), 390, 844, true, async (p) => { const y = await p.evaluate(() => document.querySelector('[data-story]').getBoundingClientRect().top + scrollY); await p.evaluate((y) => scrollTo(0, y), y); for (let i = 0; i < 60; i++) { await p.evaluate(() => scrollBy(0, 40)); await p.waitForTimeout(16); } });
// B: card stack drag, dock magnify, sheet scroll
await run('B hero: draggable card stack (5 drags)', base('index.html', 8802), 1440, 900, false, async (p) => { const r = await p.evaluate(() => { const c = document.querySelector('.stk__c'); const b = c.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }); for (let k = 0; k < 5; k++) { await p.mouse.move(r[0], r[1]); await p.mouse.down(); for (let i = 1; i <= 24; i++) { await p.mouse.move(r[0] + i * 12, r[1] + i * 2); await p.waitForTimeout(16); } await p.mouse.up(); await p.waitForTimeout(700); } });
await run('B dock magnification sweep', base('index.html', 8802), 1440, 900, false, async (p) => { for (let k = 0; k < 3; k++) for (let x = 540; x < 900; x += 6) { await p.mouse.move(x, 850); await p.waitForTimeout(8); } });
await run('B products: stacked sheets scroll', base('products.html', 8802), 1440, 900, false, async (p) => { await wheel(p, 150, 70); });
await run('B home bento wheel scroll', base('index.html', 8802), 1440, 900, false, async (p) => { await wheel(p, 150, 70); });
// C: horizontal chapters + route map, menu
await run('C home: pinned horizontal chapters + route map', base('index.html', 8803), 1440, 900, false, async (p) => { await p.evaluate(() => scrollTo(0, document.getElementById('hz').offsetTop)); await p.waitForTimeout(600); await wheel(p, 220, 70); });
await run('C hero 1 (route map idle)', base('index.html', 8803), 1440, 900, false, async (p) => { await p.waitForTimeout(3000); });
await run('C hero 2 (Aurora WebGL, software GL)', base('index.html?hero=2&gl=on', 8803), 1440, 900, false, async (p) => { await p.waitForTimeout(3000); });
await run('C menu open/close x5', base('index.html', 8803), 1440, 900, false, async (p) => { for (let k = 0; k < 5; k++) { await p.click('#mbtn'); await p.waitForTimeout(900); await p.click('#mbtn'); await p.waitForTimeout(900); } });
await run('C home phone 390 (vertical stack) scroll', base('index.html', 8803), 390, 844, true, async (p) => { for (let i = 0; i < 100; i++) { await p.evaluate(() => scrollBy(0, 40)); await p.waitForTimeout(16); } });
await b.close(); fs.writeFileSync(`/home/robert/org_var/variants/shots/perf-${THR}x.json`, JSON.stringify(out, null, 1));
