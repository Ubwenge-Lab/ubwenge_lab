// Motion layer: Lenis smooth scroll (desktop, fine pointer, motion allowed).
// Cross-document view transitions (CSS @view-transition) reload the document on
// navigation, so every page gets a fresh module run: no astro:after-swap handling needed.
import Lenis from 'lenis';

let lenis: Lenis | null = null;
let raf = 0;
let shader: typeof import('./hero-shader') | null = null;
let scene: typeof import('./scene') | null = null;
let fx: typeof import('./fx') | null = null;
let onClick: ((e: MouseEvent) => void) | null = null;
let onKey: ((e: KeyboardEvent) => void) | null = null;
let onFocus: (() => void) | null = null;
let restoreScroll: (() => void) | null = null;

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
    lerp: 0.085,           // a touch heavier than 0.1: calmer, still responsive
    wheelMultiplier: 0.95,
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
    const dist = Math.abs((id ? target.getBoundingClientRect().top - HEADER_OFFSET : -scrollY));
    lenis?.scrollTo(id ? (target as HTMLElement) : 0, {
      offset: id ? -HEADER_OFFSET : 0,
      duration: Math.min(1.7, 0.7 + dist / 3200),
      easing: (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)), // easeOutExpo
      lock: false,
      onComplete: () => {
        if (id) {
          history.pushState(null, '', a.hash);
          (target as HTMLElement).focus?.({ preventScroll: true });
        }
      },
    });
  };
  document.addEventListener('click', onClick);

  // --- "snap after wheel" fix -------------------------------------------------------------
  // Lenis keeps lerping toward its own target while a wheel scroll settles. Anything that moves
  // the page natively in that window (PageDown/Space/Home/End, window.scrollTo, focus jumps)
  // was overwritten ~1.5 s later when the stale target caught up. So: keyboard scrolling goes
  // through lenis.scrollTo (smooth and consistent), window.scrollTo/scrollBy are routed to
  // Lenis, and a focus jump re-syncs Lenis to the real position.
  const l0 = lenis;
  const clamp = (v: number) => Math.max(0, Math.min(l0.limit, v));
  onKey = (e) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target as HTMLElement | null;
    if (t?.closest?.('input,textarea,select,[contenteditable],[role="textbox"],[role="listbox"]')) return;
    const page = innerHeight * 0.88;
    let to: number | null = null;
    switch (e.key) {
      case 'PageDown': to = l0.targetScroll + page; break;
      case 'PageUp': to = l0.targetScroll - page; break;
      case ' ': if (t?.closest?.('button,summary,[role="button"],a')) return; to = l0.targetScroll + (e.shiftKey ? -page : page); break;
      case 'ArrowDown': to = l0.targetScroll + 72; break;
      case 'ArrowUp': to = l0.targetScroll - 72; break;
      case 'Home': to = 0; break;
      case 'End': to = l0.limit; break;
      default: return;
    }
    e.preventDefault();
    l0.scrollTo(clamp(to), { duration: 0.85, easing: (x: number) => 1 - Math.pow(1 - x, 4), lock: false });
  };
  document.addEventListener('keydown', onKey);
  onFocus = () => requestAnimationFrame(() => l0.scrollTo(scrollY, { immediate: true, force: true }));
  document.addEventListener('focusin', onFocus);
  const nTo = window.scrollTo.bind(window), nBy = window.scrollBy.bind(window);
  const route = (a: any, b?: any, rel = false) => {
    const o = typeof a === 'object' && a ? a : { left: a, top: b };
    if (o.top == null || o.behavior === 'instant') return false; // 'instant' is what Lenis itself uses
    const top = clamp(rel ? l0.targetScroll + o.top : o.top);
    l0.scrollTo(top, o.behavior === 'smooth' ? { lock: false } : { immediate: true, force: true });
    return true;
  };
  window.scrollTo = function (this: unknown, ...args: any[]) { if (!route(args[0], args[1])) (nTo as any)(...args); } as typeof window.scrollTo;
  window.scrollBy = function (this: unknown, ...args: any[]) { if (!route(args[0], args[1], true)) (nBy as any)(...args); } as typeof window.scrollBy;
  restoreScroll = () => { window.scrollTo = nTo; window.scrollBy = nBy; };

  // Home-only hero backdrop (OGL shader; own chunk; skipped on Save-Data / no WebGL).
  const hero = document.querySelector<HTMLElement>('[data-hero-bg]');
  if (hero) {
    const l = lenis;
    import('./hero-shader').then((m) => { if (lenis === l) { shader = m; m.startHeroShader(hero); } });
  }

  // Pointer polish (glow, magnetic buttons, tilt, chapter index). Small chunk.
  {
    const l = lenis;
    import('./fx').then((m) => { if (lenis === l) { fx = m; m.startFx(l); } });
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
  fx?.stopFx(); fx = null;
  restoreScroll?.(); restoreScroll = null;
  if (onKey) document.removeEventListener('keydown', onKey);
  if (onFocus) document.removeEventListener('focusin', onFocus);
  onKey = null; onFocus = null;
  shader?.stopHeroShader(); shader = null;
  cancelAnimationFrame(raf);
  if (onClick) document.removeEventListener('click', onClick);
  onClick = null;
  lenis.destroy();
  lenis = null;
  document.documentElement.classList.remove('has-lenis');
}
