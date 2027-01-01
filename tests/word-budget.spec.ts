import { test, expect } from '@playwright/test';
import { PAGES, countWords } from './helpers';

const wc = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

test('Home: at most 120 visible words (excl. nav, footer, team names/titles, aria-hidden phone drawings)', async ({ page }) => {
  await page.goto('/');
  const words = await countWords(page);
  const strict = await countWords(page, { includeHidden: true });
  console.log(`Home words: ${words.length} (counting the phone-UI drawings too: ${strict.length})`);
  expect(words.length).toBeLessThanOrEqual(120);
});

test('Home: headlines <= 7 words, captions <= 12 words, no paragraph', async ({ page }) => {
  await page.goto('/');
  const r = await page.evaluate(() => {
    const main = document.getElementById('main')!;
    const txt = (e: Element) => (e.textContent ?? '').replace(/\s+/g, ' ').trim();
    return {
      heads: Array.from(main.querySelectorAll('h1,h2,h3')).map(txt),
      paras: Array.from(main.querySelectorAll('p')).filter((p) => !p.closest('[aria-hidden="true"]') && !p.closest('.tcard')).map(txt),
    };
  });
  for (const h of r.heads) expect(wc(h), `headline "${h}"`).toBeLessThanOrEqual(7);
  for (const p of r.paras) expect(wc(p), `caption "${p}"`).toBeLessThanOrEqual(12);
});

for (const p of PAGES.slice(1)) {
  test(`${p}: at most 150 visible words excluding names`, async ({ page }) => {
    await page.goto(p);
    const words = await countWords(page);
    console.log(`${p} words: ${words.length}`);
    expect(words.length).toBeLessThanOrEqual(150);
  });
}
