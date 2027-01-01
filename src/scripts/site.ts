export {};
/* Site behaviour. Transform and opacity only. Works with Astro's ClientRouter (page transitions):
   global things are bound once (pause, header, dock, scroll loop); page things are (re)bound on
   `astro:page-load` and torn down on `astro:before-swap` through one AbortController per page. */
const html = document.documentElement;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const motionOn = () => html.dataset.motion !== 'off';
const fine = matchMedia('(hover:hover) and (pointer:fine)');

declare global { interface Window { __ul?: { motion: string } } }
window.__ul ??= { motion: html.dataset.motion ?? 'on' };

/* ---------- one scroll loop, global jobs + per-page jobs ---------- */
const globalJobs: Array<() => void> = [];
let pageJobs: Array<() => void> = [];
let ticking = false;
function frame() { ticking = false; for (const j of globalJobs) j(); for (const j of pageJobs) j(); }
function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll, { passive: true });

/* ---------- pause motion (delegated, bound once) ---------- */
function syncPauseLabels() {
  document.querySelectorAll<HTMLElement>('[data-pause-t]').forEach((n) => { n.textContent = motionOn() ? 'Pause motion' : 'Play motion'; });
}
document.addEventListener('click', (e) => {
  if (!(e.target as Element).closest('[data-pause]')) return;
  html.dataset.motion = motionOn() ? 'off' : 'on'; window.__ul!.motion = html.dataset.motion;
  try { localStorage.setItem('ul-motion', html.dataset.motion); } catch { /* private mode */ }
  syncPauseLabels(); document.dispatchEvent(new CustomEvent('ul:motion')); onScroll();
});
/* ClientRouter copies the new page's <html> attributes: put ours back */
document.addEventListener('astro:after-swap', () => { html.classList.add('js'); html.dataset.motion = window.__ul!.motion; });

/* ---------- header: transparent on top, compact on scroll, hides going down, returns going up ---------- */
let lastY = scrollY, compact = false, hidden = false;
globalJobs.push(() => {
  const hdr = document.querySelector<HTMLElement>('[data-hdr]'); if (!hdr) return;
  const y = scrollY, dy = y - lastY;
  const c = y > 24; if (c !== compact) { compact = c; hdr.classList.toggle('is-compact', c); }
  let h = hidden;
  if (y < 120) h = false; else if (dy > 6) h = true; else if (dy < -6) h = false;
  if (h !== hidden) { hidden = h; hdr.classList.toggle('is-hidden', h); }
  if (Math.abs(dy) > 6 || y < 120) lastY = y;
});
document.addEventListener('focusin', (e) => {
  const hdr = (e.target as Element).closest('[data-hdr]'); if (hdr) { hidden = false; hdr.classList.remove('is-hidden'); }
});

/* ---------- dock: active pill slides between items ---------- */
function syncDock() {
  const dock = document.querySelector<HTMLElement>('#dock'); if (!dock) return;
  const path = location.pathname.replace(/\/+$/, '') || '/';
  let active: HTMLElement | null = null;
  dock.querySelectorAll<HTMLAnchorElement>('a.dk').forEach((a) => {
    const on = (new URL(a.href).pathname.replace(/\/+$/, '') || '/') === path;
    if (on) { a.setAttribute('aria-current', 'page'); active = a; } else a.removeAttribute('aria-current');
  });
  const pill = dock.querySelector<HTMLElement>('.dock__pill'); if (!pill) return;
  if (!active) { pill.style.opacity = '0'; return; }
  const a = active as HTMLElement;
  const first = !pill.dataset.ready;
  if (first) pill.style.transition = 'none';
  pill.style.opacity = '1';
  pill.style.width = a.offsetWidth + 'px';
  pill.style.transform = `translate3d(${a.offsetLeft}px,0,0)`;
  if (first) { void pill.offsetWidth; pill.style.transition = ''; pill.dataset.ready = '1'; }
}
addEventListener('resize', syncDock, { passive: true });

/* ---------- pointer niceties on fine pointers only: spotlight cards, magnetic buttons ---------- */
let spotEl: HTMLElement | null = null, spotRaf = 0, spx = 0, spy = 0;
document.addEventListener('pointermove', (e) => {
  if (!fine.matches || !motionOn() || e.pointerType !== 'mouse') return;
  const t = e.target as Element;
  const card = t.closest<HTMLElement>('[data-spot]');
  if (card) { spotEl = card; spx = e.clientX; spy = e.clientY; if (!spotRaf) spotRaf = requestAnimationFrame(() => { spotRaf = 0; if (!spotEl) return; const r = spotEl.getBoundingClientRect(); spotEl.style.setProperty('--mx', (spx - r.left).toFixed(0) + 'px'); spotEl.style.setProperty('--my', (spy - r.top).toFixed(0) + 'px'); }); }
  const mag = t.closest<HTMLElement>('[data-magnet]');
  document.querySelectorAll<HTMLElement>('[data-magnet].is-mag').forEach((m) => { if (m !== mag) { m.classList.remove('is-mag'); m.style.transform = ''; } });
  if (mag) { const r = mag.getBoundingClientRect(); const dx = (e.clientX - (r.left + r.width / 2)) / r.width, dy = (e.clientY - (r.top + r.height / 2)) / r.height; mag.classList.add('is-mag'); mag.style.transform = `translate3d(${(dx * 10).toFixed(1)}px,${(dy * 8).toFixed(1)}px,0)`; }
}, { passive: true });

/* ---------- per page ---------- */
let ac: AbortController | null = null;
document.addEventListener('astro:before-swap', () => { ac?.abort(); pageJobs = []; });

function initPage() {
  ac?.abort(); ac = new AbortController(); const sig = ac.signal; pageJobs = [];
  syncPauseLabels(); syncDock();
  lastY = scrollY; hidden = false; document.querySelector('[data-hdr]')?.classList.remove('is-hidden');
  document.addEventListener('ul:motion', onScroll, { signal: sig });

  /* tabs (WAI-ARIA, roving tabindex) */
  document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((root) => {
    const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role=tab]')];
    const panels = [...root.querySelectorAll<HTMLElement>('[role=tabpanel]')];
    const select = (i: number, focus = false) => {
      tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
      panels.forEach((p, k) => { p.hidden = k !== i; });
      if (focus) tabs[i]?.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i), { signal: sig });
      t.addEventListener('keydown', (e) => {
        const k = e.key; let n = -1;
        if (k === 'ArrowRight') n = (i + 1) % tabs.length; else if (k === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
        else if (k === 'Home') n = 0; else if (k === 'End') n = tabs.length - 1;
        if (n >= 0) { e.preventDefault(); select(n, true); }
      }, { signal: sig });
    });
  });

  /* live-run story */
  const story = document.querySelector<HTMLElement>('[data-story]');
  if (story) {
    const scr = story.querySelector<HTMLElement>('[data-scr]')!;
    const frames = [...scr.querySelectorAll<HTMLImageElement>('img')];
    const tap = scr.querySelector<HTMLElement>('[data-tap]')!;
    const nums = [...story.querySelectorAll<HTMLElement>('[data-num] span')];
    const dots = [...story.querySelectorAll<HTMLElement>('[data-dots] i')];
    const cap = story.querySelector<HTMLElement>('p[data-cap]')!;
    const mq = matchMedia('(min-width:1024px) and (hover:hover)');
    let top = 0, total = 1, W = 0, H = 0, cur = -1, curStep = 0, pressed = false;
    const measure = () => { top = story.getBoundingClientRect().top + scrollY; total = Math.max(1, story.offsetHeight - innerHeight); W = scr.clientWidth; H = scr.clientHeight; };
    const setStep = (n: number) => {
      if (n === curStep) return; curStep = n; story.dataset.step = String(n);
      nums.forEach((e, i) => e.classList.toggle('is-on', i === n - 1));
      dots.forEach((e, i) => e.classList.toggle('is-on', i < n));
    };
    const setFrame = (i: number) => {
      if (i === cur) return; cur = i;
      frames.forEach((f, k) => f.classList.toggle('is-act', k === i));
      cap.textContent = frames[i]?.dataset.cap ?? '';
      setStep(Number(frames[i]?.dataset.step));
    };
    pageJobs.push(() => {
      if (!mq.matches || !motionOn()) return;
      const p = clamp((scrollY - top) / total);
      const n = frames.length, x = Math.min(p * n, n - 1e-4), i = Math.floor(x), t = x - i;
      setFrame(i);
      const fr = frames[i]!, tx = Number(fr.dataset.tx) / 100 * W, ty = Number(fr.dataset.ty) / 100 * H;
      const m = ease(clamp((t - 0.06) / 0.52));
      const sx = clamp(tx + 0.3 * W, 24, W - 24), sy = clamp(ty + 0.18 * H, 24, H - 24);
      const press = t > 0.6 && t < 0.82;
      tap.style.transform = `translate3d(${(sx + (tx - sx) * m).toFixed(1)}px,${(sy + (ty - sy) * m).toFixed(1)}px,0) scale(${press ? 0.82 : 1})`;
      tap.style.opacity = String((smooth(0.04, 0.22, t) * (1 - smooth(0.84, 0.97, t))).toFixed(2));
      if (press !== pressed) { pressed = press; tap.classList.toggle('is-press', press); }
    });
    const init = () => { measure(); setFrame(0); onScroll(); };
    addEventListener('resize', measure, { signal: sig });
    addEventListener('load', init, { signal: sig });
    document.fonts?.ready.then(() => { if (!sig.aborted) init(); });
    document.addEventListener('ul:motion', () => { cur = -1; curStep = 0; measure(); onScroll(); }, { signal: sig });
    init();
  }

  /* status line: speeds up with scroll velocity, then settles */
  const track = document.querySelector<HTMLElement>('[data-track]');
  if (track && typeof track.getAnimations === 'function') {
    let v = 0, lastS = scrollY, run = false;
    const loop = () => {
      const a = track.getAnimations()[0]; if (!a || sig.aborted) { run = false; return; }
      v *= 0.9; a.updatePlaybackRate(1 + v * 0.35);
      if (v > 0.02) requestAnimationFrame(loop); else { a.updatePlaybackRate(1); run = false; }
    };
    addEventListener('scroll', () => {
      if (!motionOn()) return;
      const d = Math.abs(scrollY - lastS); lastS = scrollY; v = Math.min(12, Math.max(v, d / 14));
      if (!run) { run = true; requestAnimationFrame(loop); }
    }, { passive: true, signal: sig });
  }

  /* how we decide: the path lights up */
  const dec = document.querySelector<HTMLElement>('[data-decide]');
  if (dec) {
    const li = [...dec.querySelectorAll<HTMLElement>('li')], ln = dec.querySelector<HTMLElement>('.decide__line i')!;
    let last = -1; const vert = matchMedia('(max-width:760px)');
    pageJobs.push(() => {
      const r = dec.getBoundingClientRect();
      let p = motionOn() ? clamp((innerHeight * 0.8 - r.top) / (r.height * 0.85)) : 1; p = Math.round(p * 40) / 40;
      if (p === last) return; last = p;
      ln.style.transform = vert.matches ? `scale(1,${p})` : `scale(${p},1)`;
      li.forEach((x, i) => x.classList.toggle('is-on', p >= i / li.length + 0.04));
    });
  }

  /* reveal on scroll */
  const rv = [...document.querySelectorAll<HTMLElement>('[data-rv]')];
  if (rv.length) {
    if (!('IntersectionObserver' in window)) rv.forEach((e) => e.classList.add('is-in'));
    else {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
      rv.forEach((e) => io.observe(e)); sig.addEventListener('abort', () => io.disconnect());
    }
  }

  /* count-up numbers */
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count); if (!motionOn()) { el.textContent = String(end); return; }
    el.textContent = '0';
    const io = new IntersectionObserver((es) => { if (!es[0]?.isIntersecting) return; io.disconnect(); const t0 = performance.now(); const step = (n: number) => { const k = clamp((n - t0) / 900); el.textContent = String(Math.round(end * ease(k))); if (k < 1 && !sig.aborted) requestAnimationFrame(step); }; requestAnimationFrame(step); });
    io.observe(el); sig.addEventListener('abort', () => io.disconnect());
  });

  onScroll();
}
document.addEventListener('astro:page-load', initPage);
