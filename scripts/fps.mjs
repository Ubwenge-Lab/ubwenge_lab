// Scroll fps under 2x CPU throttle. Usage: node scripts/fps.mjs [baseUrl]
import { chromium } from '@playwright/test';
const base = process.argv[2] ?? 'http://127.0.0.1:4321';
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const pg = await ctx.newPage();
const cdp = await ctx.newCDPSession(pg);
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 2 });
for (const [name, path, sel] of [['Home hero+glance (WebGL on)', '/', null], ['Home values stage', '/', '#values'], ['Home mission diagram', '/', '#mission'], ['Products portals', '/e-vuze/', '#portals'], ['Products network', '/e-vuze/', '#network'], ['How it works flows', '/how-it-works/', '#flows']]) {
  await pg.goto(base + path); await pg.waitForTimeout(800);
  const top = sel ? await pg.evaluate((s) => document.querySelector(s).getBoundingClientRect().top + scrollY, sel) : 0;
  const len = sel ? await pg.evaluate((s) => document.querySelector(s).offsetHeight, sel) : 900;
  await pg.evaluate((y) => scrollTo(0, y), Math.max(0, top - 100)); await pg.waitForTimeout(400);
  const r = await pg.evaluate(async ({ len }) => new Promise((res) => {
    const t = []; let last = performance.now(); const y0 = scrollY; const t0 = last;
    const f = (n) => { t.push(n - last); last = n; const p = (n - t0) / 2500; scrollTo(0, y0 + Math.min(1, p) * len); if (p < 1) requestAnimationFrame(f); else res(t); };
    requestAnimationFrame(f);
  }), { len });
  r.shift(); const avg = 1000 / (r.reduce((a, c) => a + c, 0) / r.length); const s = [...r].sort((a, c) => a - c);
  console.log(`${name}: ${avg.toFixed(0)} fps avg, p95 frame ${s[Math.floor(s.length * 0.95)].toFixed(1)} ms, worst ${s[s.length - 1].toFixed(0)} ms`);
}
await b.close();
