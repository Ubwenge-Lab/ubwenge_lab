export {};
// Tiny always-on layer (no libraries): menu, pause-motion switch, scroll-linked state for the
// story and the network diagram, route rail, reveals. Everything visual is driven by data
// attributes + CSS, so it is the same on phones and desktops and has no layout cost.
const root = document.documentElement;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ---- mobile menu ---- */
const mb = document.getElementById('menu-btn'), menu = document.getElementById('menu');
if (mb && menu) {
  const set = (open: boolean) => { menu.hidden = !open; mb.setAttribute('aria-expanded', String(open)); mb.textContent = open ? 'Close' : 'Menu'; document.body.style.overflow = open ? 'hidden' : ''; };
  mb.addEventListener('click', () => set(mb.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mb.getAttribute('aria-expanded') === 'true') { set(false); mb.focus(); } });
  menu.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) set(false); });
  matchMedia('(min-width: 1100px)').addEventListener('change', (m) => { if (m.matches) set(false); });
}

/* ---- pause / play motion ---- */
const pauseBtns = $$('[data-pause]');
function paintPause() {
  const off = root.dataset.motion === 'off';
  pauseBtns.forEach((b) => {
    b.setAttribute('aria-pressed', String(off));
    const l = b.querySelector('[data-pause-label]'); if (l) l.textContent = off ? 'Play motion' : 'Pause motion';
    b.querySelector('use')?.setAttribute('href', off ? '#i-play' : '#i-pause');
  });
  $$<SVGSVGElement>('svg').forEach((s) => { try { off ? s.pauseAnimations() : s.unpauseAnimations(); } catch { /* not an animated svg */ } });
}
pauseBtns.forEach((b) => b.addEventListener('click', () => {
  const off = root.dataset.motion !== 'off';
  root.dataset.motion = off ? 'off' : 'on';
  try { localStorage.setItem('evuze-motion', off ? 'off' : 'on'); } catch { /* private mode */ }
  paintPause(); tick(true);
  window.dispatchEvent(new CustomEvent('evuze:motion', { detail: { on: !off } }));
}));
paintPause();

/* ---- scroll-linked state ---- */
const stories = $$('[data-story]');
const net = $$('[data-net]');
const rail = document.querySelector('[data-rail]');
const railLinks = rail ? $$<HTMLAnchorElement>('a[data-sec]', rail) : [];
const railFill = rail?.querySelector<HTMLElement>('[data-rail-fill]');
const secs = railLinks.map((a) => document.getElementById(a.dataset.sec!)).filter(Boolean) as HTMLElement[];
let raf = 0;

function tick(force = false) {
  raf = 0;
  const vh = innerHeight, off = root.dataset.motion === 'off';
  for (const s of stories) {
    const r = s.getBoundingClientRect();
    const p = off ? 1 : clamp(-r.top / Math.max(1, r.height - vh));
    const step = off ? 0 : Math.min(3, Math.floor(p * 4 + 0.0001)) + 1;
    if (force || s.dataset.step !== String(step)) {
      s.dataset.step = String(step || 1);
      $$('.scr', s).forEach((el, i) => el.classList.toggle('is-act', off || i + 1 === step));
      $$('.story__g', s).forEach((el, i) => el.classList.toggle('is-on', i + 1 === step));
    }
    s.style.setProperty('--p', p.toFixed(3));
  }
  for (const n of net) {
    const svg = Array.from(n.querySelectorAll('svg.dia')).find((e) => (e as HTMLElement).offsetParent !== null) as HTMLElement | undefined;
    if (!svg) continue;
    const r = svg.getBoundingClientRect();
    const p = clamp((vh * 0.86 - r.top) / (r.height * 0.95 + vh * 0.05));
    const d = off ? 5 : Math.min(5, Math.floor(p * 5.6));
    if (force || n.dataset.dstep !== String(d)) n.dataset.dstep = String(d);
  }
  if (rail && secs.length) {
    const mid = vh * 0.45;
    let cur = 0;
    secs.forEach((el, i) => { if (el.getBoundingClientRect().top <= mid) cur = i; });
    railLinks.forEach((a, i) => { a.classList.toggle('is-on', i === cur); i === cur ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'); });
    const max = document.documentElement.scrollHeight - vh;
    railFill?.style.setProperty('--rp', '1');
    if (railFill) railFill.style.transform = `scaleY(${max > 0 ? clamp(scrollY / max) : 0})`;
  }
}
const req = () => { if (!raf) raf = requestAnimationFrame(() => tick()); };
addEventListener('scroll', req, { passive: true });
addEventListener('resize', req);
tick(true);
addEventListener('load', () => tick(true));

/* ---- run diagram animation only while it is on screen ---- */
if (net.length && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const t = e.target as HTMLElement;
    if (e.isIntersecting) t.setAttribute('data-live', ''); else t.removeAttribute('data-live');
    t.querySelectorAll<SVGSVGElement>('svg.dia').forEach((sv) => { try { e.isIntersecting && root.dataset.motion !== 'off' ? sv.unpauseAnimations() : sv.pauseAnimations(); } catch { /* ignore */ } });
  }), { rootMargin: '100px 0px' });
  net.forEach((n) => io.observe(n));
}

/* ---- reveals ---- */
const rv = $$('[data-reveal]');
if (rv.length) {
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach((el) => io.observe(el));
  } else rv.forEach((el) => el.classList.add('in'));
}
