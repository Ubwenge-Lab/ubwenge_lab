/* Ubwenge Lab: vanilla TypeScript, no libraries. Effects are tiered by an <html> class set before paint:
   fx-full (desktop), fx-lite (phones / low-end), fx-off (reduced motion: everything static and visible).
   Runs once; `init` is re-run on every Astro client navigation (`astro:page-load`) and its listeners are released
   on `astro:before-swap`. Nav and footer persist across navigations. */

const d = document;
const root = d.documentElement;
const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = d): T | null => c.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = d): T[] => Array.from(c.querySelectorAll<T>(s));

let cleanups: Array<() => void> = [];
const on = (t: Window | Document | HTMLElement, type: string, fn: (e: Event) => void, opts?: AddEventListenerOptions) => {
  t.addEventListener(type, fn, opts);
  cleanups.push(() => t.removeEventListener(type, fn, opts));
};
const rafThrottle = (fn: () => void) => {
  let t = false;
  return () => { if (!t) { t = true; requestAnimationFrame(() => { t = false; fn(); }); } };
};

function splitHeadings(full: boolean) {
  const off = root.classList.contains('fx-off');
  $$('[data-split]').forEach((h) => {
    if (h.classList.contains('sp')) return;
    const label = (h.textContent ?? '').replace(/\s+/g, ' ').trim();
    h.setAttribute('aria-label', label);
    if (!off && full) {
      let idx = 0;
      const walk = (node: Node) => {
        Array.from(node.childNodes).forEach((n) => {
          if (n.nodeType === 3) {
            const frag = d.createDocumentFragment();
            (n.textContent ?? '').split(/(\s+)/).forEach((t) => {
              if (!t) return;
              if (/^\s+$/.test(t)) { frag.appendChild(d.createTextNode(' ')); return; }
              const w = d.createElement('span'); w.className = 'w';
              const i = d.createElement('i'); i.textContent = t; i.style.setProperty('--i', String(idx++));
              w.appendChild(i); frag.appendChild(w);
            });
            n.parentNode?.replaceChild(frag, n);
          } else if (n.nodeType === 1) walk(n);
        });
      };
      walk(h);
    }
    h.classList.add('sp');
  });
}

function reveals() {
  const els = $$('.rv,[data-split]');
  if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach((el) => io.observe(el));
  cleanups.push(() => io.disconnect());
  const hero = $('.hero');
  if (hero) requestAnimationFrame(() => setTimeout(() => $$('.rv,[data-split]', hero).forEach((e) => e.classList.add('in')), 120));
}

function tabs() {
  $$('[data-tabs]').forEach((g) => {
    const ts = $$<HTMLButtonElement>('[role=tab]', g);
    const ps = $$('[role=tabpanel]', g);
    const sel = (t: HTMLButtonElement, focus = false) => {
      ts.forEach((x, i) => { const o = x === t; x.setAttribute('aria-selected', String(o)); x.tabIndex = o ? 0 : -1; const p = ps[i]; if (p) p.hidden = !o; });
      if (focus) t.focus();
    };
    ts.forEach((t, i) => {
      t.addEventListener('click', () => sel(t));
      t.addEventListener('keydown', (e) => {
        const n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (e.key === 'Home') { sel(ts[0]!, true); e.preventDefault(); }
        else if (e.key === 'End') { sel(ts[ts.length - 1]!, true); e.preventDefault(); }
        else if (n) { sel(ts[(i + n + ts.length) % ts.length]!, true); e.preventDefault(); }
      });
    });
  });
}

function aboutRail() {
  const rail = $$<HTMLAnchorElement>('[data-rail]');
  if (!rail.length || !('IntersectionObserver' in window)) return;
  const ro = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) rail.forEach((a) => a.setAttribute('aria-current', String(a.dataset.rail === e.target.id)));
  }), { rootMargin: '-35% 0px -55% 0px' });
  rail.forEach((a) => { const t = a.dataset.rail ? d.getElementById(a.dataset.rail) : null; if (t) ro.observe(t); });
  cleanups.push(() => ro.disconnect());
}

/** Scroll-lit words (desktop only). Words are wrapped once; text stays selectable and readable without JS. */
function litWords(full: boolean) {
  const mt = $('[data-lit]');
  if (!mt || !full || mt.dataset.ready) return;
  mt.dataset.ready = '1';
  const words = (mt.textContent ?? '').trim().split(/\s+/);
  mt.innerHTML = words.map((w) => `<span class="lit">${w}</span>`).join(' ');
  const ls = $$('.lit', mt);
  const upd = () => {
    const r = mt.getBoundingClientRect(); const vh = innerHeight;
    const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.55 + r.height * 0.4)));
    const n = Math.round(p * ls.length);
    ls.forEach((l, i) => l.classList.toggle('on', i < n));
  };
  on(window, 'scroll', rafThrottle(upd), { passive: true }); upd();
}

function heroParallax(full: boolean) {
  const hl = $$('.hero .hills .ly');
  const hh = $('.hero');
  if (!full || !hl.length || !hh) return;
  const ph = () => {
    const y = Math.min(scrollY, hh.offsetHeight);
    hl.forEach((g) => { g.style.transform = `translate3d(0,${(y * (0.12 + 0.2 * (1 - Number(g.dataset.d ?? 0))) * 0.6).toFixed(1)}px,0)`; });
  };
  const t = rafThrottle(ph);
  on(window, 'scroll', () => { if (scrollY < hh.offsetHeight) t(); }, { passive: true });
}

function navHide() {
  const nv = $('#nav'); if (!nv) return;
  let ly = scrollY;
  on(window, 'scroll', rafThrottle(() => {
    const y = scrollY; const dn = y > ly + 6; const up = y < ly - 6;
    if (y < 120 || up) nv.classList.remove('is-hidden'); else if (dn) nv.classList.add('is-hidden');
    if (dn || up) ly = y;
  }), { passive: true });
  nv.classList.remove('is-hidden');
}

/** Sticky-scroll stages: pinned preview, chapters on the right, rail follows. */
function stages() {
  $$('[data-stage]').forEach((g) => {
    const chs = $$('.ch', g); const panes = $$('.stage__view .pv', g); const links = $$('.stage__rail a', g); const pn = $('[data-pname]', g);
    if (!chs.length || !('IntersectionObserver' in window)) return;
    const set = (ch: HTMLElement) => {
      const k = ch.dataset.k;
      chs.forEach((c) => c.classList.toggle('act', c === ch));
      panes.forEach((p) => p.classList.toggle('on', p.dataset.k === k));
      links.forEach((a) => { if (a.dataset.k === k) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); });
      if (pn) pn.textContent = ch.dataset.name ?? '';
    };
    const o = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) set(e.target as HTMLElement); }), { rootMargin: '-40% 0px -45% 0px' });
    chs.forEach((c) => o.observe(c));
    cleanups.push(() => o.disconnect());
  });
}

function copyButton() {
  const cb = $<HTMLButtonElement>('#copybtn'); const mail = $('#mail'); const toast = $('#toast');
  if (!cb || !mail) return;
  let tm = 0;
  const say = (m: string) => { if (!toast) return; toast.textContent = m; toast.classList.add('show'); clearTimeout(tm); tm = window.setTimeout(() => toast.classList.remove('show'), 2200); };
  cb.addEventListener('click', () => {
    const label = $('span', cb);
    const done = () => { if (label) label.textContent = 'Copied'; cb.classList.add('done'); say('Address copied'); setTimeout(() => { if (label) label.textContent = 'Copy address'; cb.classList.remove('done'); }, 2200); };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText((mail.textContent ?? '').trim()).then(done, () => say('Select the address and copy it')); else say('Select the address and copy it');
  });
}

/** The nav persists across navigations, so its current page is updated here. */
function navCurrent() {
  const path = location.pathname.replace(/\/+$/, '') || '/';
  const groups: Record<string, string[]> = { '/e-vuze': ['/how-it-works'] };
  $$<HTMLAnchorElement>('#nav [data-nav]').forEach((a) => {
    const h = (a.dataset.nav ?? '').replace(/\/+$/, '') || '/';
    const on = h === path || (groups[h] ?? []).includes(path);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

function footerBase() {
  const fb = $('.footer__base'); const ft = $('.footer');
  if (!fb || !ft || ft.dataset.ready) return;
  ft.dataset.ready = '1';
  const sb = () => ft.style.setProperty('--base-h', `${fb.offsetHeight}px`);
  sb(); addEventListener('resize', sb); d.fonts?.ready.then(sb);
}

const seen = new WeakSet<Element>();
function init() {
  if (seen.has(d.body)) return;
  seen.add(d.body);
  const full = !root.classList.contains('fx-lite');
  splitHeadings(full);
  reveals(); tabs(); aboutRail(); litWords(root.classList.contains('fx-full')); heroParallax(root.classList.contains('fx-full'));
  navHide(); stages(); copyButton(); navCurrent(); footerBase();
}

d.addEventListener('astro:before-swap', () => { cleanups.forEach((f) => f()); cleanups = []; });
d.addEventListener('astro:page-load', init);
if (d.readyState !== 'loading') init();
