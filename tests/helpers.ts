import type { Page } from '@playwright/test';
export const PAGES = ['/', '/about/', '/e-vuze/', '/how-it-works/', '/team/', '/contact/', '/careers/'];
export const NAV_PAGES = ['/', '/about/', '/e-vuze/', '/team/', '/contact/'];
export const VIEWPORTS: [string, number, number, number?][] = [
  ['1280x720', 1280, 720], ['1366x768', 1366, 768], ['1440x900', 1440, 900], ['1536x864', 1536, 864], ['1858x995', 1858, 995],
  ['1920x1080', 1920, 1080], ['2560x1440', 2560, 1440], ['360x640', 360, 640], ['390x844', 390, 844], ['412x915', 412, 915], ['844x390', 844, 390],
  /* browser zoom 125 and 150 percent on a 1920x1080 screen: CSS viewport shrinks */
  ['zoom125', 1536, 864], ['zoom150', 1280, 720],
];
export function collectErrors(page: Page) {
  const errs: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('pageerror', (e) => errs.push(String(e)));
  return errs;
}
/** Scroll through the page so every reveal has fired, then back to the top. */
export async function scrollThrough(page: Page) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  const vh = await page.evaluate(() => innerHeight);
  for (let y = 0; y < h; y += vh * 0.8) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(60); }
  await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(150);
}
