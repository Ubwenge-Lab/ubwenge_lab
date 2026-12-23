// Motion layer: Lenis smooth scroll (desktop, fine pointer, motion allowed).
// Cross-document view transitions (CSS @view-transition) reload the document on
// navigation, so every page gets a fresh module run: no astro:after-swap handling needed.
import Lenis from 'lenis';

let lenis: Lenis | null = null;
let raf = 0;
let shader: typeof import('./hero-shader') | null = null;
let scene: typeof import('./scene') | null = null;
let onClick: ((e: MouseEvent) => void) | null = null;

const HEADER_OFFSET = 88; // keep in sync with html { scroll-padding-top } in global.css

function tick(t: number) {
  lenis?.raf(t);
  raf = requestAnimationFrame(tick);
}

export function getLenis() { return lenis; }

export function start() {
  if (lenis) return;
  lenis = new Lenis({
    autoRaf: false,
    smoothWheel: true,
    syncTouch: false,      // never touch-hijack
    lerp: 0.1,
    anchors: false,        // handled below so header offset + focus behave
  });
  document.documentElement.classList.add('has-lenis');
  raf = requestAnimationFrame(tick);

  onClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || a.target || a.origin !== location.origin || a.pathname !== location.pathname) return;
    const id = decodeURIComponent(a.hash.slice(1));
    const target = id ? document.getElementById(id) : document.documentElement;
    if (!target) return;
    e.preventDefault();
    lenis?.scrollTo(id ? (target as HTMLElement) : 0, {
      offset: id ? -HEADER_OFFSET : 0,
      onComplete: () => {
        if (id) {
          history.pushState(null, '', a.hash);
          (target as HTMLElement).focus?.({ preventScroll: true });
        }
      },
    });
  };
  document.addEventListener('click', onClick);

  // Home-only hero backdrop (OGL shader; own chunk; skipped on Save-Data / no WebGL).
  const hero = document.querySelector<HTMLElement>('[data-hero-bg]');
  if (hero) {
    const l = lenis;
    import('./hero-shader').then((m) => { if (lenis === l) { shader = m; m.startHeroShader(hero); } });
  }

  // Home-only pinned scene (separate chunk: GSAP + ScrollTrigger load only where used).
  if (document.querySelector('[data-scene]')) {
    const l = lenis;
    import('./scene').then((m) => { if (lenis === l) { scene = m; m.startScene(l); } });
  }
}

export function stop() {
  if (!lenis) return;
  scene?.stopScene(); scene = null;
  shader?.stopHeroShader(); shader = null;
  cancelAnimationFrame(raf);
  if (onClick) document.removeEventListener('click', onClick);
  onClick = null;
  lenis.destroy();
  lenis = null;
  document.documentElement.classList.remove('has-lenis');
}
