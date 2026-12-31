/**
 * The site's own JavaScript (a few KB): motion switch, reveals, flow tabs, pinned scene.
 * The effects (Aurora, DotGrid, ScrollStack, ...) are React Bits islands in src/components/fx, gated by the same switch.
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
