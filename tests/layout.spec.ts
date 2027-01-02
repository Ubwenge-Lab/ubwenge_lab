import { test, expect } from '@playwright/test';
import { PAGES, VIEWPORTS, scrollThrough } from './helpers';

/** No element may stick out sideways; nav, hero copy and footer copy must not overlap each other. */
for (const [name, w, h] of VIEWPORTS) {
  test(`layout ${name}`, async ({ browser }) => {
    test.setTimeout(240_000);
    const touch = w < 700 || h < 500;
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: touch, hasTouch: touch });
    const page = await ctx.newPage();
    for (const p of [...PAGES, '/nope/']) {
      await page.goto(p);
      await scrollThrough(page);
      const bad = await page.evaluate(() => {
        const W = document.documentElement.clientWidth; const out: string[] = [];
        document.querySelectorAll('body *').forEach((el) => {
          const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
          if (!r.width || cs.position === 'fixed' || cs.visibility === 'hidden' || cs.display === 'none') return;
          if (el.closest('svg,.hills,.hero__bg,.footer__scene,.quiet,.footer__word,.art,.mini__lines,.pfeat__art,.comp,[aria-hidden=true]')) return;
          if (r.right > W + 1 || r.left < -1) {
            /* inside a horizontally clipping ancestor it is fine */
            let a: HTMLElement | null = el.parentElement, clipped = false;
            while (a && a !== document.body) { const o = getComputedStyle(a).overflowX; if (o !== 'visible') { const ar = a.getBoundingClientRect(); if (ar.right <= W + 1 && ar.left >= -1) { clipped = true; break; } } a = a.parentElement; }
            if (!clipped) out.push(`${el.tagName}.${(el as HTMLElement).className} ${Math.round(r.left)}..${Math.round(r.right)}`);
          }
        });
        return out.slice(0, 5);
      });
      expect(bad, `${name} ${p} sticks out sideways`).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), `${name} ${p} scrolls sideways`).toBe(true);
      /* hero copy clear of the nav surface (top of page) */
      await page.evaluate(() => scrollTo(0, 0));
      const hero = await page.evaluate(() => {
        const n = document.querySelector('#nav')!.getBoundingClientRect();
        const items = Array.from(document.querySelectorAll('.hero h1, .hero__sub, .hero .btn, .hero .subnav')).map((e) => e.getBoundingClientRect());
        const navs = [n, ...(Array.from(document.querySelectorAll('.nav__mark')).map((e) => e.getBoundingClientRect()))];
        const hit = (a: DOMRect, b: DOMRect) => a.width && b.width && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
        return items.some((i) => navs.some((nv) => hit(i, nv)));
      });
      expect(hero, `${name} ${p}: hero copy overlaps the nav`).toBe(false);
      /* footer copy clear of the phone dock at the very bottom */
      await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await page.waitForTimeout(250);
      const foot = await page.evaluate(() => {
        const nv = document.querySelector('#nav')!; if (nv.classList.contains('is-hidden')) return false;
        const n = nv.querySelector('ul')!.getBoundingClientRect(); const v = n.top > innerHeight / 2;
        if (!v) return false;
        return Array.from(document.querySelectorAll('.footer__bar span')).some((e) => { const r = e.getBoundingClientRect(); return r.bottom > n.top && r.top < n.bottom; });
      });
      expect(foot, `${name} ${p}: footer bar under the dock`).toBe(false);
    }
    await ctx.close();
  });
}
