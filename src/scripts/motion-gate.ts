// Tiny gate (<1 KB). The heavy motion layer is only downloaded when ALL hold:
//   - prefers-reduced-motion: no-preference
//   - a fine pointer (mouse/trackpad), not touch
//   - viewport >= 1024 px
// It listens for changes, so resizing or toggling the OS setting starts/stops it.
// To disable the whole layer, delete the <script> import of this file in Base.astro.
const mql = window.matchMedia(
  '(prefers-reduced-motion: no-preference) and (pointer: fine) and (min-width: 1024px)'
);
let layer: typeof import('./motion') | null = null;
let loading = false;

const root = document.documentElement;

async function sync() {
  if (mql.matches) {
    root.classList.add('scene-on'); // also set pre-paint by an inline script in Base.astro
    if (!layer && !loading) {
      loading = true;
      try {
        layer = await import('./motion');
      } catch {
        root.classList.remove('scene-on'); // offline / blocked: fall back to the stacked rows
      }
      loading = false;
    }
    if (mql.matches) layer?.start();
  } else {
    layer?.stop();
    root.classList.remove('scene-on');
  }
}

const idle = (cb: () => void) =>
  'requestIdleCallback' in window ? (window as any).requestIdleCallback(cb, { timeout: 2000 }) : setTimeout(cb, 300);

const boot = () => idle(() => { sync(); mql.addEventListener('change', sync); });
if (document.readyState === 'complete') boot(); else window.addEventListener('load', boot, { once: true });
