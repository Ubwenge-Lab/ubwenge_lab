/**
 * Pinned scene driver (lazy chunk, wide screens only). Pinning itself is plain CSS `position: sticky`;
 * this only reports which step is in the middle of the viewport and the scroll progress. No scroll hijacking.
 */
export function startScene(): () => void {
  const root = document.querySelector<HTMLElement>('[data-scene]');
  const stage = root?.querySelector<HTMLElement>('[data-stage]');
  if (!root || !stage) return () => {};
  const steps = Array.from(root.querySelectorAll<HTMLElement>('.scene-step'));
  const bar = stage.querySelector<HTMLElement>('.scene-bar span');
  const set = (i: number) => {
    stage.dataset.active = String(i);
    steps.forEach((s, n) => (n === i ? s.setAttribute('data-on', '') : s.removeAttribute('data-on')));
  };
  set(0);
  const io = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) set(steps.indexOf(e.target as HTMLElement));
  }, { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach((s) => io.observe(s));
  let raf = 0;
  const progress = () => {
    raf = 0;
    const r = root.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (innerHeight * 0.55 - r.top) / (r.height - innerHeight * 0.1)));
    if (bar) bar.style.transform = `scaleX(${p.toFixed(3)})`;
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(progress); };
  addEventListener('scroll', onScroll, { passive: true });
  progress();
  return () => { io.disconnect(); removeEventListener('scroll', onScroll); steps.forEach((s) => s.removeAttribute('data-on')); };
}
