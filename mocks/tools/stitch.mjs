import { chromium } from '/home/robert/org_v4/node_modules/playwright-core/index.mjs';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
try { await p.goto('https://stitch.google.com/', { waitUntil: 'domcontentloaded', timeout: 25000 }); await p.waitForTimeout(3000); console.log(p.url(), '|', (await p.title()), '|', (await p.innerText('body')).slice(0, 300).replace(/\s+/g, ' ')); await p.screenshot({ path: 'out/stitch.png' }); } catch (e) { console.log('ERR', e.message.slice(0, 100)); }
await b.close();
