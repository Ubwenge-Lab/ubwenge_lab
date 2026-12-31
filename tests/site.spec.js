import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const PAGES = ['/', '/e-vuze/', '/how-it-works/', '/status/', '/about/', '/contact/', '/404.html'];
const WIDTHS = [360, 390, 768, 1280];

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

test.describe('build output', () => {
  const files = walk('dist').filter((f) => /\.(html|xml|txt|js|css)$/.test(f));
  const all = files.map((f) => readFileSync(f, 'utf8')).join('\n');
  test('no real hospital or sample-data personal names', () => {
    for (const bad of ['CHUK', 'Kigali University Teaching Hospital', 'Dr Robert', 'Alice M', 'MedPlus', 'Kacyiru Health', 'Verlet']) {
      expect(all, bad).not.toContain(bad);
    }
  });
  test('team contacts come only from the record, none invented', () => {
    const emails = [...new Set(all.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? [])];
    const allowed = new Set(['tonyquano98@gmail.com', 'd.gakumban@alustudent.com', 'a.bwiza1@alustudent.com', 's.umuhirei@alustudent.com', 'r.niyonkuru@alustudent.com', 't.nelly@alustudent.com']);
    for (const e of emails) expect(allowed.has(e), e).toBe(true);
  });
  test('no heavy motion libraries or Google runtime calls', () => {
    expect(all).not.toMatch(/gsap|ScrollTrigger|lenis|fonts\.googleapis|fonts\.gstatic/i);
  });
  test('robots, sitemap and canonical point at the Vercel site', () => {
    expect(readFileSync('dist/robots.txt', 'utf8')).toContain('https://ubwenge-lab.vercel.app/sitemap-index.xml');
    expect(readFileSync('dist/index.html', 'utf8')).toContain('rel="canonical" href="https://ubwenge-lab.vercel.app/"');
    expect(readFileSync('dist/sitemap-0.xml', 'utf8')).toContain('https://ubwenge-lab.vercel.app/status/');
  });
  test('no invented claims', () => {
    for (const bad of ['AI triage guides', 'AI-powered', '10K+', 'Launch: Feb', 'Real-time medication']) expect(all, bad).not.toContain(bad);
  });
});

for (const path of PAGES) {
  test.describe(path, () => {
    test('loads, has one h1, no console errors, no failed requests', async ({ page }) => {
      const errors = [];
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
      page.on('pageerror', (e) => errors.push(String(e)));
      const bad = [];
      page.on('response', (r) => r.status() >= 400 && !r.url().endsWith('/404.html') && bad.push(r.url()));
      await page.goto(path);
      await expect(page.locator('h1')).toHaveCount(1);
      await page.waitForLoadState('networkidle');
      expect(errors).toEqual([]);
      if (path !== '/404.html') expect(bad).toEqual([]);
    });
    for (const w of WIDTHS) {
      test(`no horizontal scroll at ${w}`, async ({ page }) => {
        await page.setViewportSize({ width: w, height: 800 });
        await page.goto(path);
        const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(over).toBeLessThanOrEqual(0);
      });
    }
    for (const [name, size] of [['desktop', { width: 1280, height: 800 }], ['phone', { width: 390, height: 800 }]]) {
      test(`axe: no serious or critical issues (${name})`, async ({ page }) => {
        await page.setViewportSize(size);
        await page.goto(path);
        await page.waitForTimeout(300);
        const r = await new AxeBuilder({ page }).analyze();
        const hard = r.violations.filter((v) => ['serious', 'critical'].includes(v.impact));
        expect(hard.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
      });
    }
    test('internal links resolve', async ({ page, request }) => {
      await page.goto(path);
      const hrefs = await page.$$eval('a[href^="/"]', (as) => [...new Set(as.map((a) => a.getAttribute('href').split('#')[0]))]);
      for (const h of hrefs) expect((await request.get(h)).status(), h).toBeLessThan(400);
    });
  });
}

test('navigation reaches every page and marks the current one', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  for (const [label, path] of [['E-Vuze', '/e-vuze/'], ['How it works', '/how-it-works/'], ['Status', '/status/'], ['About', '/about/'], ['Contact', '/contact/'], ['Home', '/']]) {
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(path.replace(/\//g, '\\/') + '$'));
    await expect(page.getByRole('navigation', { name: 'Primary' }).locator('[aria-current="page"]')).toHaveText(label);
  }
});

test('phone shows bottom navigation with 44px targets', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Quick navigation' });
  await expect(nav).toBeVisible();
  for (const a of await nav.getByRole('link').all()) expect((await a.boundingBox()).height).toBeGreaterThanOrEqual(44);
  await nav.getByRole('link', { name: 'Status' }).click();
  await expect(page).toHaveURL(/\/status\/$/);
});

test('status chips: staging, no "Live", payments off', async ({ page }) => {
  await page.goto('/status/');
  const rows = page.locator('[data-part]');
  expect(await rows.count()).toBeGreaterThanOrEqual(8);
  await expect(page.locator('[data-part="patient-app"] .chip')).toHaveText('Beta');
  await expect(page.locator('[data-part="pharmacy"] .chip')).toHaveText('Staging');
  await expect(page.locator('[data-part="admin"] .chip')).toHaveText('Staging');
  await expect(page.locator('[data-part="payments"] .chip')).toHaveText('Off');
  await expect(page.locator('[data-part="ai"] .chip')).toHaveText('Planned');
  await expect(page.locator('.board .chip', { hasText: /^Live$/ })).toHaveCount(0);
});

test('home says staging, three honest numbers, sample labels', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-chip .chip')).toHaveText('Staging');
  const nums = page.getByRole('group', { name: 'Three honest numbers' });
  await expect(nums).toContainText('3');
  await expect(nums).toContainText('Cash');
  await expect(nums).toContainText('0');
  await expect(page.getByText('Illustration with sample data').first()).toBeVisible();
});

test('flow diagram: four flows, tab switching', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/how-it-works/');
  const tabs = page.locator('[data-flow-tabs] button');
  await expect(tabs).toHaveCount(4);
  await expect(page.locator('[data-flow-panel]:not([hidden])')).toHaveCount(1);
  await expect(page.locator('#flow-pickup')).toBeVisible();
  await tabs.nth(2).click();
  await expect(page.locator('#flow-video')).toBeVisible();
  await expect(page.locator('#flow-pickup')).toBeHidden();
  await expect(page.locator('#flow-video .step')).toHaveCount(5);
  await tabs.nth(3).click();
  await expect(page.locator('#flow-reminders')).toBeVisible();
});

test('pause motion: toggles, remembers, stops the Aurora backdrop', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-motion', 'on');
  await expect(page.locator('.hero-live canvas')).toHaveCount(1);
  const btn = page.locator('.site-header [data-motion-toggle]');
  await expect(btn).toHaveText(/Pause motion/);
  await btn.click();
  await expect(html).toHaveAttribute('data-motion', 'off');
  await expect(btn).toHaveText(/Play motion/);
  await expect(btn).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.hero-live canvas')).toHaveCount(0);
  await expect(html).not.toHaveClass(/scene-on/);
  await page.reload();
  await expect(html).toHaveAttribute('data-motion', 'off');
  await page.locator('.site-header [data-motion-toggle]').click();
  await expect(html).toHaveAttribute('data-motion', 'on');
});

test('motion is off on phones and under reduced motion, and the control stays visible', async ({ browser }) => {
  const phone = await browser.newPage({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true });
  await phone.goto('/');
  await expect(phone.locator('html')).toHaveAttribute('data-motion', 'off');
  await expect(phone.locator('.hero-live canvas')).toHaveCount(0);
  await expect(phone.locator('.site-footer [data-motion-toggle]')).toBeVisible();
  await phone.close();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const rm = await ctx.newPage();
  await rm.goto('/');
  await expect(rm.locator('html')).toHaveAttribute('data-motion', 'off');
  await expect(rm.locator('.hero-live canvas')).toHaveCount(0);
  await expect(rm.locator('.site-header [data-motion-toggle]')).toBeVisible();
  await ctx.close();
});

test('pinned scene follows the steps on desktop, stacks on phone', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/scene-on/);
  const stage = page.locator('[data-stage]');
  await expect(stage).toBeVisible();
  await page.locator('.scene-step').nth(1).scrollIntoViewIfNeeded();
  await page.evaluate(() => document.querySelectorAll('.scene-step')[1].scrollIntoView({ block: 'center' }));
  await expect(stage).toHaveAttribute('data-active', '1');
  await page.evaluate(() => document.querySelectorAll('.scene-step')[2].scrollIntoView({ block: 'center' }));
  await expect(stage).toHaveAttribute('data-active', '2');
  await page.setViewportSize({ width: 390, height: 800 });
  await expect(stage).toBeHidden();
  await expect(page.locator('.scene-step').first()).toBeVisible();
});

test('team: full names and titles from the old record, contact links labelled and 44px', async ({ page }) => {
  await page.goto('/about/');
  const people = page.locator('.member');
  await expect(people).toHaveCount(5);
  for (const t of ['Daniel Gakumba Ntwali', 'Chief Executive Officer', 'Bwiza Annie Pierre', 'Chief Operating Officer', 'Samantha Umuhire Ineza', 'Chief Financial Officer', 'Butera Teta Nelly', 'Chief Technology Officer', 'Robert Mitali Tony Niyonkuru', 'Chief Product Officer & HR']) {
    await expect(page.locator('.team')).toContainText(t);
  }
  for (const gone of ['Terance', 'Tresor', 'Uwera']) await expect(page.locator('body')).not.toContainText(gone);
  for (const l of await page.locator('.member .ico').all()) {
    expect(await l.getAttribute('aria-label')).toBeTruthy();
    const b = await l.boundingBox();
    expect(b.width).toBeGreaterThanOrEqual(44);
    expect(b.height).toBeGreaterThanOrEqual(44);
  }
  for (const l of await page.locator('a[href*="linkedin.com"]').all()) expect(await l.getAttribute('rel')).toContain('noopener');
});

test('React Bits effects load lazily on desktop: velocity strip, rotating word, portal stack', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('.rot .rot-main')).toHaveCount(1, { timeout: 15000 });
  await page.locator('.strip').scrollIntoViewIfNeeded();
  await expect(page.locator('.vel')).toHaveCount(1, { timeout: 15000 });
  await expect(page.locator('html')).toHaveClass(/rb-stack/, { timeout: 15000 });
  await expect(page.locator('.scroll-stack-card')).toHaveCount(3);
  await page.locator('[data-motion-toggle]').first().click();
  await expect(page.locator('html')).not.toHaveClass(/rb-stack/);
  await expect(page.locator('.door-list')).toBeVisible();
  await expect(page.locator('.strip-static li')).toHaveCount(4);
});

test('404 page is served for unknown paths', async ({ page }) => {
  const r = await page.goto('/does-not-exist/');
  expect(r.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('could not find');
});
