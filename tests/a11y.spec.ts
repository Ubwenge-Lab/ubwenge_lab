import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { PAGES, scrollThrough } from './helpers';

for (const [tag, w, h, touch] of [['desktop', 1440, 900, false], ['phone', 390, 844, true]] as const) {
  test(`axe: no serious or critical issues (${tag})`, async ({ browser }) => {
    test.setTimeout(240_000);
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: touch, hasTouch: touch });
    const page = await ctx.newPage();
    for (const p of [...PAGES, '/nope/']) {
      await page.goto(p); await scrollThrough(page); await page.waitForTimeout(500);
      const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      const bad = res.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(bad.map((v) => `${p} ${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`), `${tag} ${p}`).toEqual([]);
    }
    await ctx.close();
  });
}

test('skip link, focus visible, tap targets', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  for (const p of PAGES) {
    await page.goto(p);
    const small = await page.evaluate(() => Array.from(document.querySelectorAll('a[href],button')).filter((e) => {
      const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
      if (!r.width || cs.visibility === 'hidden' || e.closest('[hidden],.stage__pin,[aria-hidden=true]')) return false;
      if ((e as HTMLElement).classList.contains('skip')) return false;
      if (e.closest('p,li.v') && e.tagName === 'A' && getComputedStyle(e).display === 'inline') return false; /* inline text links follow WCAG 2.2 inline exception */
      return r.height < 44 - 0.5 || r.width < 44 - 0.5;
    }).map((e) => `${e.tagName}.${(e as HTMLElement).className}:${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`).slice(0, 6));
    expect(small, `${p} has tap targets under 44px`).toEqual([]);
  }
  await ctx.close();
  const c2 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const pg = await c2.newPage(); await pg.goto('/');
  await pg.keyboard.press('Tab');
  await expect(pg.locator('.skip')).toBeFocused();
  await pg.keyboard.press('Enter');
  await expect(pg.locator('main')).toBeFocused();
  await c2.close();
});
