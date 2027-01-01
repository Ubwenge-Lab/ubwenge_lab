import { createRequire } from 'node:module';
const require = createRequire('/home/robert/org_v4/package.json');
const { chromium } = require('playwright');
const url = process.argv[2]; const cases = JSON.parse(process.argv[3]);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
for (const css of cases) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage(); const c = await ctx.newCDPSession(p);
  await p.goto(url); if (css) await p.addStyleTag({ content: css }); await p.waitForTimeout(1200);
  await c.send('Emulation.setCPUThrottlingRate', { rate: 2 });
  const y = await p.evaluate(() => { const s = document.querySelector('[data-story]'); return s.getBoundingClientRect().top + scrollY; }); await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(400);
  await p.evaluate(() => { window.__f = []; (function r(t) { window.__f.push(t); requestAnimationFrame(r); })(performance.now()); });
  await p.mouse.move(700, 450); for (let i = 0; i < 100; i++) { await p.mouse.wheel(0, 60); await p.waitForTimeout(16); } await p.waitForTimeout(300);
  const r = await p.evaluate(() => { const f = window.__f, d = []; for (let i = 1; i < f.length; i++) d.push(f[i] - f[i - 1]); d.sort((a, b) => a - b); return { fps: +(d.length / ((f[f.length - 1] - f[0]) / 1000)).toFixed(1), p95: +d[Math.floor(d.length * .95)].toFixed(0), max: +d[d.length - 1].toFixed(0) }; });
  console.log(JSON.stringify(css).slice(0, 90), JSON.stringify(r)); await ctx.close();
}
await b.close();
