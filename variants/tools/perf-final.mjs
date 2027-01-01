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

await run('Final home: pinned phone story scroll (desktop)', base('index.html', 8804), 1440, 900, false, async (p) => { const y = await p.evaluate(() => document.querySelector('[data-story]').getBoundingClientRect().top + scrollY); await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(500); await wheel(p, 150, 60); });
await run('Final home: whole page wheel scroll', base('index.html', 8804), 1440, 900, false, async (p) => { await wheel(p, 200, 90); });
await run('Final home: One network + route map section scroll', base('index.html', 8804), 1440, 900, false, async (p) => { const y = await p.evaluate(() => document.querySelector('#network').getBoundingClientRect().top + scrollY); await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(500); await wheel(p, 90, 50); });
await run('Final home phone 390: whole page touch scroll', base('index.html', 8804), 390, 844, true, async (p) => { for (let i = 0; i < 260; i++) { await p.evaluate(() => scrollBy(0, 45)); await p.waitForTimeout(16); } });
await run('Final dock magnification sweep', base('index.html', 8804), 1440, 900, false, async (p) => { for (let k = 0; k < 3; k++) for (let x = 420; x < 1020; x += 8) { await p.mouse.move(x, 850); await p.waitForTimeout(8); } });
await run('Final how-it-works: journey + flow diagrams scroll', base('how-it-works.html', 8804), 1440, 900, false, async (p) => { await wheel(p, 100, 60); });
await b.close(); fs.writeFileSync(`/home/robert/org_var/variants/shots/perf-final-${THR}x.json`, JSON.stringify(out, null, 1));
