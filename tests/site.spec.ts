import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { PAGES, ALLOWED_EMAILS } from './helpers';

test.describe('navigation and pages', () => {
  test('primary nav reaches every page', async ({ page }) => {
    await page.goto('/');
    for (const [label, path] of [['E-Vuze', '/e-vuze/'], ['How it works', '/how-it-works/'], ['Status', '/status/'], ['About', '/about/'], ['Contact', '/contact/']]) {
      await page.locator('.hdr__nav').getByRole('link', { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(path.replace(/\//g, '\\/') + '$'));
      await expect(page.locator('h1')).toBeVisible();
    }
  });

  test('phone menu opens, lists every page, closes with Escape', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    const page = await ctx.newPage();
    await page.goto('/');
    await page.getByRole('button', { name: 'Menu' }).click();
    const menu = page.locator('#menu');
    await expect(menu).toBeVisible();
    for (const l of ['Home', 'E-Vuze', 'How it works', 'Status', 'About', 'Contact']) await expect(menu.getByRole('link', { name: l, exact: true })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await ctx.close();
  });

  test('404 page', async ({ page }) => {
    const r = await page.goto('/404/');
    expect(r?.status()).toBe(200);
    await expect(page.getByRole('heading', { name: 'Lost the way.' })).toBeVisible();
  });

  test('old and alias URLs redirect', async ({ page }) => {
    for (const [from, to] of [['/team/', '/about/'], ['/product/', '/e-vuze/'], ['/how/', '/how-it-works/'], ['/trust/', '/status/']]) {
      await page.goto(from);
      await page.waitForURL(new RegExp(to.replace(/\//g, '\\/') + '$'), { timeout: 5000 });
    }
  });

  test('internal links resolve and mailto links use approved addresses only', async ({ page, request }) => {
    const seen = new Set<string>();
    for (const p of PAGES) {
      await page.goto(p);
      const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => (a as HTMLAnchorElement).href));
      for (const h of hrefs) {
        if (h.startsWith('mailto:')) {
          const addr = decodeURIComponent(h.slice(7).split('?')[0] ?? '');
          expect(ALLOWED_EMAILS.has(addr), `unapproved email ${addr}`).toBe(true);
        } else if (h.startsWith(new URL(page.url()).origin)) {
          const u = h.split('#')[0]!;
          if (seen.has(u)) continue; seen.add(u);
          const res = await request.get(u);
          expect(res.status(), u).toBe(200);
        }
      }
    }
  });

  test('visible text has no emails outside the approved list and no banned wording', async ({ page }) => {
    for (const p of PAGES) {
      await page.goto(p);
      const t = await page.evaluate(() => document.body.innerText);
      for (const m of t.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? []) expect(ALLOWED_EMAILS.has(m), m).toBe(true);
      expect(t).not.toMatch(/verlet/i);
      expect(t).not.toMatch(/\bAI\b|triage/i);
    }
  });
});

test.describe('honest status', () => {
  test('Status page states the real position', async ({ page }) => {
    await page.goto('/status/');
    const t = await page.locator('main').innerText();
    for (const s of ['Production', 'Staging', 'In beta', 'Cash first', 'not proven in a real call', 'English only', 'Working towards Rwanda MOH and Rwanda FDA alignment']) expect(t).toContain(s);
  });
  test('Home strip carries the same claims', async ({ page }) => {
    await page.goto('/');
    const t = await page.locator('#today').innerText();
    for (const s of ['Staging only', '0 in production', 'Cash first', 'Patient app in beta', 'not proven in a real call']) expect(t).toContain(s);
  });
});

test.describe('diagram', () => {
  test('four parties are labelled and nodes light up as it scrolls in', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const net = page.locator('#network');
    for (const l of ['Patient app', 'Pharmacy', 'Hospital', 'Admin', 'E-Vuze']) await expect(net.locator('svg.dia--wide').getByText(l, { exact: true })).toBeVisible();
    const step = () => net.evaluate((e) => Number((e as HTMLElement).dataset.dstep));
    await page.evaluate(() => document.getElementById('network')!.scrollIntoView({ block: 'start' }));
    await page.evaluate(() => window.scrollBy(0, -400));
    await page.waitForTimeout(500);
    const a = await step();
    await page.evaluate(() => window.scrollBy(0, 700));
    await page.waitForTimeout(800);
    const b = await step();
    expect(b).toBeGreaterThan(a);
    expect(b).toBeGreaterThanOrEqual(4);
    const lit = await net.locator('.node__box').evaluateAll((els) => els.filter((e) => getComputedStyle(e).stroke.includes('216')).length);
    expect(lit).toBeGreaterThanOrEqual(4);
  });
});

test.describe('pause motion', () => {
  test('visible, toggles, persists, and shows the static story layout', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const btn = page.getByRole('button', { name: 'Pause motion' });
    await expect(btn).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
    await btn.click();
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
    await expect(page.getByRole('button', { name: 'Play motion' })).toHaveAttribute('aria-pressed', 'true');
    // static layout: story is no longer a tall pinned stage and all four steps are visible
    const h = await page.locator('#story').evaluate((e) => e.getBoundingClientRect().height);
    expect(h).toBeLessThan(3000);
    await expect(page.locator('.step:visible')).toHaveCount(4);
    await expect(page.locator('.hero__rays')).toHaveCount(0);
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
    await page.getByRole('button', { name: 'Play motion' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  });
  test('prefers-reduced-motion starts paused', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
    await ctx.close();
  });
  test('phone shows Pause motion too', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Pause motion' })).toBeVisible();
    await ctx.close();
  });
});

test.describe('layout', () => {
  for (const w of [360, 390, 768, 1280]) {
    test(`no horizontal scroll at ${w}px`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: w, height: 800 }, hasTouch: w < 1000, isMobile: w < 1000 });
      const page = await ctx.newPage();
      for (const p of [...PAGES, '/404/']) {
        await page.goto(p);
        await page.waitForTimeout(300);
        const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, bw: document.body.scrollWidth }));
        expect(o.sw, `${p} @${w}`).toBeLessThanOrEqual(o.cw);
        expect(o.bw, `${p} body @${w}`).toBeLessThanOrEqual(o.cw);
      }
      await ctx.close();
    });
  }
  test('tap targets are at least 44px on phone', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    const page = await ctx.newPage();
    for (const p of PAGES) {
      await page.goto(p);
      const small = await page.evaluate(() => Array.from(document.querySelectorAll<HTMLElement>('a, button')).filter((e) => {
        const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
        return r.width > 0 && cs.visibility !== 'hidden' && !e.closest('[hidden]') && !e.classList.contains('skip') && (r.height < 43.5 || r.width < 43.5);
      }).map((e) => `${e.tagName} ${e.textContent?.trim().slice(0, 20)} ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`));
      expect(small, p).toEqual([]);
    }
    await ctx.close();
  });
});

test.describe('quality', () => {
  for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }]] as const) {
    test(`axe: 0 serious/critical on every page (${name})`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: vp, hasTouch: name === 'phone', isMobile: name === 'phone' });
      const page = await ctx.newPage();
      for (const p of [...PAGES, '/404/']) {
        await page.goto(p);
        await page.waitForTimeout(2500);
        const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        const bad = r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
        expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(' | ')}`), `${p} ${name}`).toEqual([]);
      }
      await ctx.close();
    });
  }
  test('no console errors or failed requests on any page', async ({ page }) => {
    const errs: string[] = [];
    page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    page.on('pageerror', (e) => errs.push(String(e)));
    page.on('requestfailed', (r) => errs.push(`failed ${r.url()}`));
    for (const p of [...PAGES, '/404/']) { await page.goto(p); await page.waitForTimeout(1500); }
    expect(errs).toEqual([]);
  });
});
