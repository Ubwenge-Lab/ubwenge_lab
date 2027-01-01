import { test, expect, type Page } from '@playwright/test';

const SIZES: Array<[number, number]> = [[1280, 720], [1366, 768], [1440, 900], [1536, 864], [1858, 995], [1920, 1080], [2560, 1440], [360, 640], [390, 844], [412, 915], [844, 390]];
type R = { l: number; t: number; r: number; b: number };

async function boxes(page: Page) {
  return page.evaluate(() => {
    const q = (s: string) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; };
    const hdrPill = document.querySelector('.hdr__in') ?? document.querySelector('[data-hdr]');
    const h = hdrPill!.getBoundingClientRect();
    return {
      header: { l: h.left, t: h.top, r: h.right, b: h.bottom },
      chip: q('.hero__chip .chip'), h1: q('.hero__h'), cta: q('.hero__cta'),
      ticker: q('.rail__vp'), railHead: q('.rail__head'), dock: q('#dock'), vh: innerHeight,
    };
  });
}
const hit = (a: R, b: R) => a.l < b.r - 0.5 && a.r > b.l + 0.5 && a.t < b.b - 0.5 && a.b > b.t + 0.5;

for (const [w, h] of SIZES) {
  test(`hero has no overlaps at ${w}x${h}`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto('/');
    await page.waitForTimeout(1200);
    const b = await boxes(page);
    const parts: Array<[string, R | null]> = [['header', b.header], ['chip', b.chip], ['headline', b.h1], ['buttons', b.cta], ['ticker', b.railHead ?? b.ticker], ['dock', b.dock]];
    for (const [n, r] of parts) expect(r, n).not.toBeNull();
    for (let i = 0; i < parts.length; i++) for (let j = i + 1; j < parts.length; j++) {
      expect(hit(parts[i]![1]!, parts[j]![1]!), `${parts[i]![0]} overlaps ${parts[j]![0]} at ${w}x${h}`).toBe(false);
    }
    const tk = b.ticker!;
    /* landscape phones (390 px tall) cannot hold header + hero + dock: there the ticker may sit wholly below the fold */
    if (h > 640) expect(tk.b, 'ticker ends above the dock').toBeLessThanOrEqual(b.dock!.t + 0.5);
    else expect(tk.b <= b.dock!.t + 0.5 || tk.t >= b.vh, 'ticker above dock or below fold').toBe(true);
  });
}

/* browser zoom 125 / 150 % = a smaller CSS viewport */
for (const [z, w, h] of [[125, 1536, 730], [150, 1280, 610], [125, 1152, 576], [150, 960, 497]] as const) {
  test(`hero has no overlaps at zoom ${z}% (${w}x${h} css px)`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto('/'); await page.waitForTimeout(1200);
    const b = await boxes(page);
    const list: Array<[string, R]> = [['header', b.header], ['chip', b.chip!], ['h1', b.h1!], ['cta', b.cta!], ['ticker', b.railHead ?? b.ticker!], ['dock', b.dock!]];
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      if (list[i]![0] === 'ticker' && list[j]![0] === 'dock' && list[i]![1].t >= b.vh) continue; /* below the fold on very short screens */
      expect(hit(list[i]![1], list[j]![1]), `${list[i]![0]} x ${list[j]![0]}`).toBe(false);
    }
  });
}
