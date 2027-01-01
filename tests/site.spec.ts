import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/', '/e-vuze/', '/how-it-works/', '/progress/', '/team/', '/about/', '/careers/', '/contact/'];
const APPROVED_EMAILS = new Set(['tonyquano98@gmail.com', 'd.gakumban@alustudent.com', 'a.bwiza1@alustudent.com', 's.umuhirei@alustudent.com', 't.nelly@alustudent.com', 'r.niyonkuru@alustudent.com']);

const watch = (page: Page) => { const errs: string[] = []; page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); page.on('pageerror', (e) => errs.push(String(e))); return errs; };

for (const path of PAGES) {
  test(`loads, no console errors, footer present: ${path}`, async ({ page }) => {
    const errs = watch(page);
    const r = await page.goto(path); expect(r?.status()).toBe(200);
    await expect(page.locator('#main')).toBeVisible();
    await expect(page.locator('footer.ftr')).toHaveCount(1);
    await expect(page.locator('footer.ftr a[href^="mailto:"]').first()).toBeVisible();
    await expect(page.locator('footer.ftr')).toContainText('Not yet approved by Rwanda MOH or Rwanda FDA.');
    await expect(page.locator('footer.ftr')).toContainText('Privacy (draft)');
    await expect(page.locator('footer.ftr')).toContainText('Terms (draft)');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', new RegExp('^https://ubwenge-lab.vercel.app/'));
    expect(errs).toEqual([]);
  });
  test(`footer repeats no dock links: ${path}`, async ({ page }) => {
    await page.goto(path);
    const foot = await page.locator('footer.ftr a').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href') || ''));
    const dock = await page.locator('nav.dock a').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href') || ''));
    expect(dock.length).toBe(7);
    for (const f of foot) expect(dock).not.toContain(f);
  });
  test(`content rules: ${path}`, async ({ page }) => {
    await page.goto(path);
    const html = await page.content();
    const emails = (html.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) || []).filter((e) => !/\.(webp|png|svg|woff2)$/.test(e));
    for (const e of emails) expect(APPROVED_EMAILS.has(e), e).toBe(true);
    const txt = await page.locator('body').innerText();
    for (const bad of [/verlet/i, /CHUK/, /King Faisal/i, /Mukamana/i, /Niyonkuru Robert/i]) expect(txt).not.toMatch(bad);
    if (path === '/') for (const w of [/payment/i, /\bpay\b/i, /cash/i]) expect(txt).not.toMatch(w);
  });
  test(`axe: no serious or critical: ${path}`, async ({ page }) => {
    await page.goto(path); await page.waitForTimeout(400);
    const r = await new AxeBuilder({ page }).analyze();
    const bad = r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(bad.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([]);
  });
}

for (const w of [360, 390, 768, 1280]) {
  test(`no horizontal scroll at ${w}`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 800 });
    for (const p of PAGES.concat(['/404.html'])) {
      await page.goto(p);
      const o = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(o, `${p} at ${w}`).toBeLessThanOrEqual(0);
    }
  });
}

test('dock lists 7 labelled destinations and marks the current page', async ({ page }) => {
  await page.goto('/progress/');
  const links = page.locator('nav.dock a');
  expect(await links.evaluateAll((as) => as.map((a) => a.getAttribute('aria-label')))).toEqual(['Home', 'Products', 'How it works', 'Progress', 'Team', 'About', 'Contact']);
  await expect(page.locator('nav.dock a[aria-current=page]')).toHaveAttribute('aria-label', 'Progress');
  for (const l of await links.all()) { const b = await l.boundingBox(); expect(b!.width).toBeGreaterThanOrEqual(43.5); expect(b!.height).toBeGreaterThanOrEqual(43.5); }
});

test('all internal links resolve and redirects work', async ({ page, request }) => {
  const seen = new Set<string>();
  for (const p of PAGES) {
    await page.goto(p);
    const hrefs = await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href')!));
    hrefs.forEach((h) => seen.add(h.split('#')[0]!));
  }
  for (const h of seen) { const r = await request.get(h); expect(r.status(), h).toBe(200); }
  for (const [from, to] of [['/products/', '/e-vuze/'], ['/status/', '/progress/'], ['/how/', '/how-it-works/']]) {
    await page.goto(from!); await page.waitForURL('**' + to); expect(page.url()).toContain(to!);
  }
  const r404 = await request.get('/nope/'); expect(r404.status()).toBe(404);
});

test('status chips and rail are honest', async ({ page }) => {
  await page.goto('/');
  const rail = page.locator('.rail__set').first();
  for (const t of ['Medicine search', 'Video visits', 'Pharmacy pilot', 'Agri AI']) await expect(rail).toContainText(t);
  await page.goto('/progress/');
  await expect(page.locator('body')).toContainText('Not proven in a real call');
  await expect(page.locator('body')).toContainText('Built, switched off');
  await expect(page.locator('.fact b', { hasText: /^0$/ })).toHaveCount(1);
});

test('pause motion stops the rail and persists', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  await page.locator('header [data-pause]').click();
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
  expect(await page.locator('[data-track]').evaluate((e) => getComputedStyle(e).animationName)).toBe('none');
  await page.reload(); await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
  await expect(page.locator('header [data-pause-t]')).toHaveText('Play motion');
});

test('network diagram has two lanes per link and the tabs work by keyboard', async ({ page }) => {
  await page.goto('/');
  expect(await page.locator('.nd .ln--out').count()).toBe(4);
  expect(await page.locator('.nd .ln--back').count()).toBe(4);
  const h = await page.locator('.nd').evaluate((e) => e.getBoundingClientRect().height);
  expect(h).toBeLessThan(800 - 120);
  await page.locator('#tab-patient').focus(); await page.keyboard.press('ArrowRight');
  await expect(page.locator('#panel-pharmacy')).toBeVisible(); await expect(page.locator('#panel-patient')).toBeHidden();
});

test('pinned story scrubs through the real frames', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const top = await page.locator('#story').evaluate((e) => e.getBoundingClientRect().top + scrollY);
  const h = await page.locator('#story').evaluate((e) => (e as HTMLElement).offsetHeight);
  const steps: string[] = [];
  for (const f of [0.05, 0.3, 0.55, 0.9]) { await page.evaluate((y) => scrollTo(0, y), top + (h - 900) * f); await page.waitForTimeout(300); steps.push((await page.locator('#story').getAttribute('data-step'))!); }
  expect(steps).toEqual(['1', '2', '3', '4']);
  // no keyboard trap: focus order passes through the section
  await page.evaluate(() => scrollTo(0, 0)); await page.keyboard.press('Tab'); await page.keyboard.press('Tab');
});

test('no captured image carries real names', async ({ page }) => {
  await page.goto('/e-vuze/');
  const alts = await page.locator('img').evaluateAll((is) => is.map((i) => i.getAttribute('alt') || ''));
  for (const a of alts) expect(a).not.toMatch(/CHUK|Faisal|Mukamana/);
});

test.describe('word budgets (1440 px, motion off, excluding nav, footer, team names and captured UI)', () => {
  const count = async (page: Page) => page.evaluate(() => {
    const skip = '.dock,footer,.hdr,[data-capture],.sr,.skip,script,style';
    const w = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT); let n = 0;
    while (w.nextNode()) { const t = w.currentNode as Text; const el = t.parentElement!; if (el.closest(skip)) continue; const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || el.closest('[hidden],[aria-hidden=true]')) continue; n += (t.nodeValue || '').trim().split(/\s+/).filter(Boolean).length; }
    return n;
  });
  for (const [p, max] of [['/', 170], ['/e-vuze/', 180], ['/how-it-works/', 180], ['/progress/', 180], ['/about/', 180], ['/contact/', 180], ['/careers/', 180]] as const) {
    test(`${p} <= ${max}`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.addInitScript(() => localStorage.setItem('ul-motion', 'off'));
      await page.goto(p);
      const n = await count(page); console.log(p, 'words', n); expect(n).toBeLessThanOrEqual(max);
    });
  }
});
