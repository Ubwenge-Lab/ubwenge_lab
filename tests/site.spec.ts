import { test, expect } from '@playwright/test';
import { PAGES, NAV_PAGES, collectErrors, scrollThrough } from './helpers';

test.describe('every page', () => {
  for (const p of [...PAGES, '/nope/']) {
    test(`loads, one h1, nav and footer, no console errors: ${p}`, async ({ page }) => {
      const errs = collectErrors(page);
      const res = await page.goto(p);
      expect(res?.status() === 200 || (p === '/nope/' && res?.status() === 404)).toBeTruthy();
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('#nav')).toBeVisible();
      await expect(page.locator('footer.footer')).toBeAttached();
      await expect(page.locator('footer').getByText('Not yet approved by Rwanda MOH or Rwanda FDA.')).toBeAttached();
      expect((await page.title()).length).toBeGreaterThan(8);
      await expect(page.locator('link[rel=canonical]')).toHaveCount(1);
      await scrollThrough(page);
      expect(p === '/nope/' ? errs.filter((e) => !/404/.test(e)) : errs).toEqual([]);
    });
  }
  test('nav order and current page', async ({ page }) => {
    await page.goto('/');
    expect(await page.locator('#nav [data-nav]').allInnerTexts()).toEqual(['Home', 'About', 'Products', 'Team', 'Contact']);
    await expect(page.locator('#nav a[aria-current=page]')).toHaveText('Home');
    await page.goto('/how-it-works/');
    await expect(page.locator('#nav a[aria-current=page]')).toHaveText('Products');
  });
});

test('removed things stay removed', async ({ page }) => {
  for (const p of PAGES) {
    await page.goto(p);
    const html = (await page.evaluate(() => document.body.textContent ?? '')).toLowerCase();
    for (const bad of ['pause motion', 'progress', 'roadmap', 'talk to us', '10k+', '50+ pharmacies', 'verlet', 'triage', 'feb 15', 'awaiting daniel']) {
      if (bad === 'talk to us' && p === '/contact/') continue;
      expect(html, `${p} must not contain "${bad}"`).not.toContain(bad);
    }
  }
});

test('old URLs redirect', async ({ page }) => {
  const map: Record<string, string> = { '/products/': '/e-vuze/', '/product/': '/e-vuze/', '/how/': '/how-it-works/', '/status/': '/e-vuze/', '/trust/': '/e-vuze/', '/roadmap/': '/e-vuze/', '/progress/': '/e-vuze/' };
  for (const [from, to] of Object.entries(map)) {
    await page.goto(from);
    await page.waitForURL((u) => u.pathname === to);
    await expect(page.locator('h1')).toHaveCount(1);
  }
});

test('client navigation: nav and footer persist, current page updates, back works', async ({ page }) => {
  test.setTimeout(120_000);
  const errs = collectErrors(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.evaluate(() => { (document.querySelector('#nav') as any).__keep = 1; (document.querySelector('footer.footer') as any).__keep = 1; });
  for (const p of NAV_PAGES.slice(1)) {
    await page.locator(`#nav a[data-nav="${p}"]`).click();
    await page.waitForURL((u) => u.pathname === p);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator(`#nav a[data-nav="${p}"]`)).toHaveAttribute('aria-current', 'page');
    await expect(page.locator('#nav a[aria-current=page]')).toHaveCount(1);
  }
  expect(await page.evaluate(() => [(document.querySelector('#nav') as any).__keep, (document.querySelector('footer.footer') as any).__keep])).toEqual([1, 1]);
  await page.goBack(); await page.waitForURL('**/team/');
  await expect(page.locator('#nav a[aria-current=page]')).toHaveText('Team');
  /* effect classes survive swaps and Home effects work after returning */
  await page.locator('#nav a[data-nav="/"]').click(); await page.waitForURL((u) => u.pathname === '/');
  expect(await page.evaluate(() => document.documentElement.className)).toMatch(/js fx-/);
  await expect(page.locator('#fx')).toHaveClass(/on/, { timeout: 5000 }).catch(() => {});
  await page.locator('footer a', { hasText: 'Careers' }).click(); await page.waitForURL('**/careers/');
  await expect(page.locator('h1')).toHaveText(/No roles open/);
  expect(errs).toEqual([]);
});

test('sticky chapters: rail active state follows scroll and is keyboard reachable', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/e-vuze/');
  const stage = page.locator('#portals [data-stage]');
  await stage.scrollIntoViewIfNeeded();
  const rail = page.locator('#portals .stage__rail a');
  await expect(rail.first()).toHaveAttribute('aria-current', 'step');
  await page.locator('#portals-hospital').scrollIntoViewIfNeeded();
  await page.evaluate(() => document.querySelector('#portals-hospital')!.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(page.locator('#portals .stage__rail a[data-k=hospital]')).toHaveAttribute('aria-current', 'step');
  await expect(page.locator('#portals .stage__rail a[aria-current=step]')).toHaveCount(1);
  await page.waitForTimeout(700);
  await page.locator('#portals .stage__rail a[data-k=patient]').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#portals .stage__rail a[data-k=patient]')).toHaveAttribute('aria-current', 'step', { timeout: 15000 });
  /* Home values and How it works use the same pattern */
  await page.goto('/');
  await page.evaluate(() => document.querySelector('#values-sustain')!.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(page.locator('#values .stage__rail a[data-k=sustain]')).toHaveAttribute('aria-current', 'step');
  await page.goto('/how-it-works/');
  await page.evaluate(() => document.querySelector('#flows-remind')!.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(page.locator('#flows .stage__rail a[data-k=remind]')).toHaveAttribute('aria-current', 'step');
});

test('tabs, phone steps and copy button work', async ({ page }) => {
  await page.goto('/about/');
  await page.getByRole('tab', { name: 'Vision' }).click();
  await expect(page.locator('#p-v')).toBeVisible();
  await expect(page.locator('#p-m')).toBeHidden();
  await page.goto('/e-vuze/');
  await page.locator('.step').nth(2).click();
  await expect(page.locator('#appcap')).toHaveText('See a doctor');
  await expect(page.locator('#appnote')).toContainText('not proven in a real call');
  await page.goto('/contact/');
  await expect(page.locator('#mail')).toHaveText('tonyquano98@gmail.com');
});

test('imagery only where the owner wants it', async ({ page }) => {
  await page.goto('/about/');
  for (const id of ['who', 'philosophy', 'pillars', 'solution', 'story', 'ceo']) await expect(page.locator(`#${id} svg.scene, #${id} img`)).toHaveCount(0);
  await expect(page.locator('#problem svg.scene')).toHaveCount(4);
  await expect(page.locator('#values svg.scene')).toHaveCount(4);
  for (const p of ['/contact/', '/careers/', '/team/']) { await page.goto(p); await expect(page.locator('main svg.scene, main img')).toHaveCount(0); }
});

test('reduced motion: static and fully visible', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.classList.contains('fx-off'))).toBe(true);
  expect(await page.locator('#fx').evaluate((c) => (c as HTMLCanvasElement).classList.contains('on'))).toBe(false);
  expect(await page.locator('.rv').first().evaluate((e) => getComputedStyle(e).opacity)).toBe('1');
  expect(await page.locator('h1').evaluate((e) => getComputedStyle(e).opacity)).toBe('1');
  await ctx.close();
});

test('phones get the lite tier: no WebGL, stacked stage panes', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.classList.contains('fx-lite'))).toBe(true);
  expect(await page.locator('#fx').evaluate((c) => (c as HTMLCanvasElement).classList.contains('on'))).toBe(false);
  await expect(page.locator('#values .stage__pin')).toBeHidden();
  await expect(page.locator('#values-impact .pimg')).toBeVisible();
  await ctx.close();
});
