// visible-word counter: innerText of <main> minus [aria-hidden=true] subtrees (decorative sample UI, icon glyphs) at 1440x900, motion off
import { createRequire } from 'node:module';
const require = createRequire('/home/robert/org_v4/package.json');
const { chromium } = require('playwright');
const base = process.argv[2], pages = (process.argv[3] || 'index,products,how-it-works,progress,team,about,careers,contact,404').split(','); const dump = process.argv[4];
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
for (const pg of pages) {
  await p.goto(`${base}/${pg}.html`); await p.waitForTimeout(700);
  const r = await p.evaluate(() => { const m = document.querySelector('main').cloneNode(true); m.querySelectorAll('[aria-hidden=true],script,style').forEach((e) => e.remove()); m.querySelectorAll('.team,.team--page').forEach((e) => e.remove()); const st = document.createElement('style'); st.textContent = '.step{visibility:visible!important;opacity:1!important;transform:none!important;position:static!important} .story__pin{display:block!important}'; document.head.appendChild(st); document.body.appendChild(m); m.style.cssText = 'position:absolute;left:-9999px;width:1440px'; const t = m.innerText; m.remove(); return t; });
  const w = r.split(/\s+/).filter(Boolean).length; console.log(pg, w); if (dump === pg || dump === 'all') console.log(r.replace(/\n+/g, ' | '));
}
await b.close();
