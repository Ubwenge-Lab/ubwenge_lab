// Pinned "Find medicine" scene: a sticky phone whose screen follows the three steps.
// Only imported by motion.ts (desktop, fine pointer, motion allowed). The sticky pinning is
// plain CSS (html.scene-on); ScrollTrigger only reports which step is in the middle of the
// viewport, so scroll position and layout are never altered (no pin-spacer, no layout shift).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let ctx: gsap.Context | null = null;
let off: (() => void) | null = null;

export function startScene(lenis: Lenis) {
  const root = document.querySelector<HTMLElement>('[data-scene="find"]');
  if (!root || ctx) return;
  const steps = Array.from(root.querySelectorAll<HTMLElement>('.step'));
  const screens = Array.from(root.querySelectorAll<HTMLElement>('.screen'));
  const bar = root.querySelector<HTMLElement>('[data-bar]');
  const stage = root.querySelector<HTMLElement>('[data-stage]');
  if (steps.length !== screens.length || !bar) return;

  document.documentElement.classList.add('scene-on', 'scene-live');
  const setActive = (i: number) => {
    steps.forEach((s, n) => (n === i ? s.setAttribute('data-active', '') : s.removeAttribute('data-active')));
    screens.forEach((s, n) => (n === i ? s.setAttribute('data-on', '') : s.removeAttribute('data-on')));
    stage?.setAttribute('data-step', String(i));
  };
  setActive(0);

  const sync = () => ScrollTrigger.update();
  lenis.on('scroll', sync);
  off = () => lenis.off('scroll', sync);

  ctx = gsap.context(() => {
    steps.forEach((step, i) => {
      ScrollTrigger.create({
        trigger: step,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => { if (self.isActive) setActive(i); },
      });
    });
    gsap.to(bar, {
      scaleX: 1, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top 55%', end: 'bottom 55%', scrub: true, onUpdate: (self) => stage?.style.setProperty('--p', self.progress.toFixed(3)) },
    });
  }, root);
  ScrollTrigger.refresh();
}

export function stopScene() {
  off?.(); off = null;
  ctx?.revert(); ctx = null;
  document.documentElement.classList.remove('scene-on', 'scene-live');
  document.querySelectorAll('.step[data-active], .screen[data-on]').forEach((e) => { e.removeAttribute('data-active'); e.removeAttribute('data-on'); });
  const bar = document.querySelector<HTMLElement>('[data-bar]'); if (bar) bar.style.transform = '';
  const st = document.querySelector<HTMLElement>('[data-stage]'); if (st) { st.style.removeProperty('--p'); st.setAttribute('data-step', '0'); }
}
