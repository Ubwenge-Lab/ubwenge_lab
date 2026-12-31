/**
 * The whole site's JavaScript (a few KB). Everything here is decoration or a convenience:
 * the site is complete without it. Order: motion switch, reveals, flow tabs, spotlight, dot field.
 * The dot field is our own small canvas effect, inspired by the "DotGrid" idea on reactbits.dev (no code copied; see NOTICE.md).
 */
const root = document.documentElement;
const isOn = () => root.dataset.motion === 'on';

/* 1. "Pause motion": one switch for every effect. The choice is remembered on this device. */
const buttons = document.querySelectorAll<HTMLButtonElement>('[data-motion-toggle]');
function paintButtons() {
  buttons.forEach((b) => {
    const on = isOn();
    b.setAttribute('aria-pressed', String(!on));
    const l = b.querySelector('[data-motion-label]');
    if (l) l.textContent = on ? 'Pause motion' : 'Play motion';
  });
}
buttons.forEach((b) => b.addEventListener('click', () => {
  root.dataset.motion = isOn() ? 'off' : 'on';
  try { localStorage.setItem('uw-motion', root.dataset.motion); } catch { /* private mode */ }
  paintButtons();
  dots.sync();
  revealAll(!isOn());
}));
paintButtons();

/* 2. Scroll reveals: elements slide up a little. Text never fades, so contrast is always real. */
const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
function revealAll(force: boolean) { if (force) items.forEach((el) => el.classList.add('in')); }
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { (e.target as HTMLElement).classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach((el) => io.observe(el));
} else revealAll(true);

/* 3. Flow diagram: pick one of the flows. Without JavaScript every flow is shown in turn. */
document.querySelectorAll<HTMLElement>('[data-flow]').forEach((flow) => {
  const tabs = Array.from(flow.querySelectorAll<HTMLButtonElement>('[data-flow-tabs] button'));
  const panels = Array.from(flow.querySelectorAll<HTMLElement>('[data-flow-panel]'));
  if (!tabs.length) return;
  const show = (id: string) => {
    tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.flowId === id)));
    panels.forEach((p) => { p.hidden = p.id !== `flow-${id}`; });
  };
  tabs.forEach((t) => t.addEventListener('click', () => show(t.dataset.flowId!)));
  show(tabs[0]!.dataset.flowId!);
});

/* 4. Spotlight cards: a soft glow follows the pointer (only while motion is on). */
document.addEventListener('pointermove', (e) => {
  if (!isOn() || e.pointerType !== 'mouse') return;
  const card = (e.target as HTMLElement).closest?.<HTMLElement>('[data-spot]');
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - r.left}px`);
  card.style.setProperty('--my', `${e.clientY - r.top}px`);
}, { passive: true });

/* 5. Dot field in the hero: brass dots that swell and drift away from the pointer. Desktop mouse only. */
const dots = (() => {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-dots]');
  const fx = canvas?.parentElement;
  const ctx = canvas?.getContext('2d');
  const desktop = matchMedia('(pointer: fine) and (min-width: 1024px)');
  let w = 0, h = 0, raf = 0, active = false, px = -999, py = -999, dpr = 1, visible = true;
  const GAP = 28, R = 150;
  function size() {
    if (!canvas || !fx) return;
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = fx.clientWidth; h = fx.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
  }
  function draw() {
    if (!ctx || !canvas) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    for (let y = GAP / 2; y < h; y += GAP) {
      const fade = Math.max(0, 1 - y / (h * 0.92));
      if (fade <= 0) continue;
      for (let x = GAP / 2; x < w; x += GAP) {
        const dx = x - px, dy = y - py, d = Math.hypot(dx, dy);
        const k = d < R ? 1 - d / R : 0;
        const ox = k ? (dx / (d || 1)) * k * 10 : 0, oy = k ? (dy / (d || 1)) * k * 10 : 0;
        ctx.globalAlpha = Math.min(1, (0.42 + k * 0.5) * fade);
        ctx.fillStyle = k > 0.05 ? '#e9dcc0' : '#b08a3e';
        ctx.beginPath(); ctx.arc(x + ox, y + oy, 1.3 + k * 2.2, 0, 6.2832); ctx.fill();
      }
    }
    raf = 0;
  }
  const queue = () => { if (!raf && active && visible) raf = requestAnimationFrame(draw); };
  function onMove(e: PointerEvent) {
    if (!fx) return;
    const r = fx.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; queue();
  }
  function onLeave() { px = py = -999; queue(); }
  function start() {
    if (active || !canvas || !fx || !ctx) return;
    active = true; size(); fx.classList.add('has-canvas'); draw();
    const host = fx.parentElement!;
    host.addEventListener('pointermove', onMove, { passive: true }); host.addEventListener('pointerleave', onLeave);
    addEventListener('resize', onResize);
  }
  function stop() {
    if (!active || !canvas || !fx) return;
    active = false; cancelAnimationFrame(raf); raf = 0;
    fx.classList.remove('has-canvas');
    const host = fx.parentElement!;
    host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave);
    removeEventListener('resize', onResize);
  }
  function onResize() { size(); queue(); }
  if (canvas && 'IntersectionObserver' in window) {
    new IntersectionObserver((es) => { visible = es[0]!.isIntersecting; if (visible) queue(); }).observe(canvas.parentElement!);
  }
  const sync = () => (isOn() && desktop.matches ? start() : stop());
  desktop.addEventListener?.('change', sync);
  return { sync };
})();
dots.sync();

/* 6. Pinned scene: loaded on demand, only where it can be shown (wide screen). */
const wide = matchMedia('(min-width: 900px)');
let stopScene: (() => void) | null = null;
function syncScene() {
  const want = wide.matches && !!document.querySelector('[data-scene]');
  root.classList.toggle('scene-on', want && isOn());
  if (want && isOn() && !stopScene) import('./scene').then((m) => { if (!stopScene && root.classList.contains('scene-on')) stopScene = m.startScene(); });
  else if ((!want || !isOn()) && stopScene) { stopScene(); stopScene = null; }
}
wide.addEventListener?.('change', syncScene);
buttons.forEach((b) => b.addEventListener('click', syncScene));
syncScene();
// If the visitor has motion on, reveals run normally; if off, show everything at once.
revealAll(!isOn());
