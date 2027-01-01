/* Site behaviour. Transform and opacity only. One rAF per concern, passive listeners.
   - Pause motion (persisted), header hide/compact, showcase tabs, live-run story scrub, status rail velocity. */
const html = document.documentElement;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const motionOn = () => html.dataset.motion !== 'off';

/* ---------- pause motion ---------- */
function syncPauseLabels() {
  document.querySelectorAll<HTMLElement>('[data-pause-t]').forEach((n) => { n.textContent = motionOn() ? 'Pause motion' : 'Play motion'; });
}
document.querySelectorAll<HTMLButtonElement>('[data-pause]').forEach((b) => b.addEventListener('click', () => {
  html.dataset.motion = motionOn() ? 'off' : 'on';
  try { localStorage.setItem('ul-motion', html.dataset.motion); } catch { /* private mode */ }
  syncPauseLabels();
  document.dispatchEvent(new CustomEvent('ul:motion'));
}));
syncPauseLabels();

/* ---------- header: transparent on top, compact on scroll, hides going down, returns going up ---------- */
const hdr = document.querySelector<HTMLElement>('[data-hdr]');
let lastY = scrollY, ticking = false;
const jobs: Array<() => void> = [];
function frame() { ticking = false; for (const j of jobs) j(); }
function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll, { passive: true });
document.addEventListener('ul:motion', onScroll);
if (hdr) {
  let compact = false, hidden = false;
  jobs.push(() => {
    const y = scrollY, dy = y - lastY;
    const c = y > 24; if (c !== compact) { compact = c; hdr.classList.toggle('is-compact', c); }
    let h = hidden;
    if (y < 120) h = false; else if (dy > 6) h = true; else if (dy < -6) h = false;
    if (h !== hidden) { hidden = h; hdr.classList.toggle('is-hidden', h); }
    if (Math.abs(dy) > 6 || y < 120) lastY = y;
  });
  hdr.addEventListener('focusin', () => { hidden = false; hdr.classList.remove('is-hidden'); });
}

/* ---------- showcase tabs (WAI-ARIA tabs, roving tabindex) ---------- */
document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((root) => {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role=tab]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[role=tabpanel]')];
  const select = (i: number, focus = false) => {
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    panels.forEach((p, k) => { p.hidden = k !== i; });
    if (focus) tabs[i]?.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const k = e.key; let n = -1;
      if (k === 'ArrowRight') n = (i + 1) % tabs.length; else if (k === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
      else if (k === 'Home') n = 0; else if (k === 'End') n = tabs.length - 1;
      if (n >= 0) { e.preventDefault(); select(n, true); }
    });
  });
});

/* ---------- live-run story: real frames, crossfaded by scroll, with a tap overlay ---------- */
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
  const measure = () => {
    top = story.getBoundingClientRect().top + scrollY; total = Math.max(1, story.offsetHeight - innerHeight);
    W = scr.clientWidth; H = scr.clientHeight;
  };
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
  jobs.push(() => {
    if (!mq.matches || !motionOn()) return;
    const p = clamp((scrollY - top) / total);
    const n = frames.length, x = Math.min(p * n, n - 1e-4), i = Math.floor(x), t = x - i;
    setFrame(i);
    const fr = frames[i]!, tx = Number(fr.dataset.tx) / 100 * W, ty = Number(fr.dataset.ty) / 100 * H;
    const m = ease(clamp((t - 0.06) / 0.52));
    const sx = clamp(tx + 0.3 * W, 24, W - 24), sy = clamp(ty + 0.18 * H, 24, H - 24);
    const press = t > 0.6 && t < 0.82;
    const s = press ? 0.82 : 1;
    tap.style.transform = `translate3d(${(sx + (tx - sx) * m).toFixed(1)}px,${(sy + (ty - sy) * m).toFixed(1)}px,0) scale(${s})`;
    tap.style.opacity = String((smooth(0.04, 0.22, t) * (1 - smooth(0.84, 0.97, t))).toFixed(2));
    if (press !== pressed) { pressed = press; tap.classList.toggle('is-press', press); }
  });
  const init = () => { measure(); setFrame(0); onScroll(); };
  addEventListener('resize', () => { measure(); });
  addEventListener('load', init);
  document.fonts?.ready.then(init);
  document.addEventListener('ul:motion', () => { cur = -1; curStep = 0; measure(); onScroll(); });
  init();
}

/* ---------- status rail: the line speeds up with scroll velocity, then settles (idea: velocity marquee, own code) ---------- */
const track = document.querySelector<HTMLElement>('[data-track]');
if (track && typeof track.getAnimations === 'function') {
  let v = 0, lastS = scrollY, run = false;
  const anim = () => track.getAnimations()[0];
  const loop = () => {
    const a = anim(); if (!a) { run = false; return; }
    v *= 0.9; const rate = 1 + v * 0.35;
    a.updatePlaybackRate(rate);
    if (v > 0.02) requestAnimationFrame(loop); else { a.updatePlaybackRate(1); run = false; }
  };
  addEventListener('scroll', () => {
    if (!motionOn()) return;
    const d = Math.abs(scrollY - lastS); lastS = scrollY;
    v = Math.min(12, Math.max(v, d / 14));
    if (!run) { run = true; requestAnimationFrame(loop); }
  }, { passive: true });
}

/* ---------- "how we decide": the path lights up as it scrolls into view ---------- */
const dec = document.querySelector<HTMLElement>('[data-decide]');
if (dec) {
  const li = [...dec.querySelectorAll<HTMLElement>('li')], ln = dec.querySelector<HTMLElement>('.decide__line i')!;
  let last = -1; const vert = matchMedia('(max-width:760px)');
  jobs.push(() => {
    const r = dec.getBoundingClientRect();
    let p = motionOn() ? clamp((innerHeight * 0.8 - r.top) / (r.height * 0.85)) : 1; p = Math.round(p * 40) / 40;
    if (p === last) return; last = p;
    ln.style.transform = vert.matches ? `scale(1,${p})` : `scale(${p},1)`;
    li.forEach((x, i) => x.classList.toggle('is-on', p >= i / li.length + 0.04));
  });
  onScroll();
}
