export {};
// Loads the desktop motion engine (Lenis + GSAP) only when it can help, after first paint:
// motion not paused / not reduced, a fine pointer, and a desktop-width viewport.
const root = document.documentElement;
const mql = matchMedia('(min-width: 1024px) and (pointer: fine)');
let eng: typeof import('./engine') | null = null;
let loading = false;

async function sync() {
  const want = root.dataset.motion !== 'off' && mql.matches;
  if (want) {
    root.classList.add('fx');
    if (!eng && !loading) {
      loading = true;
      try { eng = await import('./engine'); } catch { root.classList.remove('fx'); }
      loading = false;
    }
    if (root.dataset.motion !== 'off' && mql.matches) eng?.start();
  } else {
    eng?.stop();
    root.classList.remove('fx');
  }
}
const idle = (cb: () => void) => ('requestIdleCallback' in window ? (window as any).requestIdleCallback(cb, { timeout: 2500 }) : setTimeout(cb, 400));
const boot = () => idle(() => { void sync(); mql.addEventListener('change', () => void sync()); window.addEventListener('evuze:motion', () => void sync()); });
if (document.readyState === 'complete') boot(); else addEventListener('load', boot, { once: true });
