import { test, expect } from '@playwright/test';

const PAGES = ['/', '/e-vuze/', '/how-it-works/', '/progress/', '/team/', '/about/', '/careers/', '/contact/'];

test('client-side navigation: repeated round trips, no console errors, persistent chrome, story and pause still work', async ({ page }) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 1440, height: 900 });
  const errs: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto('/');
  await page.evaluate(() => { (document.querySelector('#dock') as any).__keep = 1; (document.querySelector('[data-hdr]') as any).__keep = 1; });
  for (let round = 0; round < 2; round++) {
    for (const p of PAGES) {
      await page.locator(p === '/careers/' ? `footer a[href="${p}"]` : `#dock a[href="${p}"]`).click();
      await page.waitForURL((u) => u.pathname === p);
      await expect(page.locator('h1')).toHaveCount(1);
      if (p !== '/careers/') await expect(page.locator(`#dock a[href="${p}"]`)).toHaveAttribute('aria-current', 'page');
    }
  }
  /* it really was client-side: the same dock and header nodes survived */
  expect(await page.evaluate(() => [(document.querySelector('#dock') as any).__keep, (document.querySelector('[data-hdr]') as any).__keep])).toEqual([1, 1]);
  /* back to Home through the router: the pinned story still scrubs */
  await page.locator('#dock a[href="/"]').click(); await page.waitForURL((u) => u.pathname === '/');
  const story = page.locator('[data-story]');
  await story.scrollIntoViewIfNeeded();
  const top = await story.evaluate((e) => e.getBoundingClientRect().top + scrollY);
  const h = await story.evaluate((e) => (e as HTMLElement).offsetHeight - innerHeight);
  await page.evaluate((y) => scrollTo(0, y), top + h * 0.9); await page.waitForTimeout(500);
  expect(await story.getAttribute('data-step')).toBe('4');
  await page.evaluate((y) => scrollTo(0, y), top + h * 0.05); await page.waitForTimeout(500);
  expect(await story.getAttribute('data-step')).toBe('1');
  /* pause toggles exactly once per click even after many navigations (no duplicated listeners) */
  const before = await page.evaluate(() => document.documentElement.dataset.motion);
  await page.locator('[data-pause]').first().click();
  expect(await page.evaluate(() => document.documentElement.dataset.motion)).not.toBe(before);
  await page.locator('[data-pause]').first().click();
  expect(await page.evaluate(() => document.documentElement.dataset.motion)).toBe(before);
  /* browser back works */
  await page.goto('/about/'); await page.locator('#dock a[href="/team/"]').click(); await page.waitForURL('**/team/'); await page.goBack(); await page.waitForURL('**/about/');
  expect(errs).toEqual([]);
});

test('paused motion: navigation happens without a transition animation', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('ul-motion', 'off'));
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.dataset.motion)).toBe('off');
  await page.locator('#dock a[href="/about/"]').click(); await page.waitForURL('**/about/');
  expect(await page.evaluate(() => document.documentElement.dataset.motion)).toBe('off');
  expect(await page.locator('.rise').first().evaluate((e) => getComputedStyle(e).animationName)).toBe('none');
});

test('diagrams and tabs work after arriving by client navigation', async ({ page }) => {
  await page.goto('/about/');
  await page.locator('#dock a[href="/how-it-works/"]').click(); await page.waitForURL('**/how-it-works/');
  const tabs = page.locator('[role=tab]');
  await tabs.nth(1).click();
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  await page.locator('#dock a[href="/e-vuze/"]').click(); await page.waitForURL('**/e-vuze/');
  await page.locator('[role=tab]').nth(1).click();
  await expect(page.locator('[role=tab]').nth(1)).toHaveAttribute('aria-selected', 'true');
});
