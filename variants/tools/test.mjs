// usage: node test.mjs [a|b|c ...]   -> console errors, overflow, axe (serious/critical), screenshots. ONE browser, serial. file:// URLs.
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path';
const require = createRequire('/home/robert/org_v4/package.json');
const { chromium } = require('playwright'); const { AxeBuilder } = require('@axe-core/playwright');
const ROOT = '/home/robert/org_var/variants'; const fams = process.argv.slice(2).length ? process.argv.slice(2) : ['a', 'b', 'c'];
const pages = ['index', 'products', 'how-it-works', 'progress', 'team', 'about', 'careers', 'contact', '404'];
const sizes = [[390, 844], [768, 1024], [1440, 900]]; const report = [];
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
for (const f of fams) {
  const shots = path.join(ROOT, 'shots', f); fs.mkdirSync(shots, { recursive: true });
  for (const [w, h] of sizes) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 700, isMobile: w < 700, deviceScaleFactor: 1 });
    for (const pg of pages) {
      const p = await ctx.newPage(); const errs = [];
      p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', (e) => errs.push('PAGEERR ' + e.message));
      p.on('requestfailed', (r) => errs.push('REQFAIL ' + r.url()));
      await p.goto(`file://${ROOT}/${f}/${pg}.html`); await p.waitForTimeout(2200);
      const H = await p.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < H; y += Math.round(h * 0.7)) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(60); }
      await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(400);
      await p.waitForTimeout(2200); p.removeAllListeners('console'); p.removeAllListeners('requestfailed'); const ov = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
      let ax = null;
      if (w !== 768) { const r = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze(); ax = r.violations.filter((v) => ['serious', 'critical'].includes(v.impact)).map((v) => `${v.id}(${v.nodes.length}): ${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(' | ')}`); }
      if (w !== 768) await p.screenshot({ path: path.join(shots, `${pg}-${w}.png`) });
      report.push({ f, pg, w, errs, hscroll: ov[0] > ov[1], ax });
      console.log(f, pg, w, 'errs', errs.length, ov[0] > ov[1] ? 'HSCROLL' : 'ok', ax ? (ax.length ? 'AXE ' + ax.join(' ; ') : 'axe0') : '');
      await p.close();
    }
    await ctx.close();
  }
}
await b.close();
fs.writeFileSync(path.join(ROOT, 'shots/test-report.json'), JSON.stringify(report, null, 1));
const bad = report.filter((r) => r.errs.length || r.hscroll || (r.ax && r.ax.length));
console.log('PROBLEMS', bad.length); bad.forEach((r) => console.log(JSON.stringify(r).slice(0, 600)));
