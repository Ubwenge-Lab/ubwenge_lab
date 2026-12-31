// Usage: npm run lh   (serve the build first: npm run serve). Prints category scores per page, mobile settings.
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { chromium } from '@playwright/test';
const base = process.env.LH_BASE ?? 'http://127.0.0.1:4331';
const pages = (process.env.LH_PAGES ?? '/,/e-vuze/,/how-it-works/,/status/,/about/,/contact/').split(',');
const chrome = await chromeLauncher.launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless=new', '--no-sandbox'] });
for (const p of pages) {
  const r = await lighthouse(base + p, { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] }, process.env.LH_DESKTOP ? { extends: 'lighthouse:default', settings: { formFactor: 'desktop', screenEmulation: { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }, throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1 } } } : undefined);
  const c = r.lhr.categories, a = r.lhr.audits;
  console.log(p.padEnd(18), Object.entries(c).map(([k, v]) => `${k.slice(0, 4)} ${Math.round(v.score * 100)}`).join('  '),
    `LCP ${Math.round(a['largest-contentful-paint'].numericValue)}ms CLS ${a['cumulative-layout-shift'].numericValue.toFixed(3)} TBT ${Math.round(a['total-blocking-time'].numericValue)}ms`);
}
await chrome.kill();
