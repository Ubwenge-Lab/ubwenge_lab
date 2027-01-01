import type { Page } from '@playwright/test';
export const PAGES = ['/', '/e-vuze/', '/how-it-works/', '/status/', '/about/', '/contact/'];
export const ALLOWED_EMAILS = new Set([
  'tonyquano98@gmail.com', 'd.gakumban@alustudent.com', 'a.bwiza1@alustudent.com', 's.umuhirei@alustudent.com',
  'r.niyonkuru@alustudent.com', 't.nelly@alustudent.com',
]);

/** Visible-word counter. Excludes header, footer, team names/titles and aria-hidden illustrations
 *  (the phone UI drawings). Counts in static mode so that every story step is visible at once. */
export async function countWords(page: Page, opts: { includeHidden?: boolean } = {}) {
  return page.evaluate((o) => {
    document.documentElement.dataset.motion = 'off';
    const main = document.getElementById('main')!;
    const skipSel = '.tcard__name, .tcard__role, [data-skip-words]';
    const words: string[] = [];
    const w = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    let n: Node | null;
    while ((n = w.nextNode())) {
      const t = (n.textContent ?? '').replace(/\s+/g, ' ').trim();
      if (!t) continue;
      const el = n.parentElement!;
      if (el.closest(skipSel)) continue;
      if (!o.includeHidden && el.closest('[aria-hidden="true"]')) continue;
      if (el.closest('script,style,noscript,title,desc')) continue;
      if (el.tagName === 'title' || el.closest('svg title')) continue;
      const cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || cs.display === 'none') continue;
      if (el.getClientRects().length === 0) continue;
      words.push(...t.split(' '));
    }
    return words;
  }, opts);
}
