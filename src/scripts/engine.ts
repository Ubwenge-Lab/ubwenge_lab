// Desktop motion engine: Lenis smooth scroll + GSAP/ScrollTrigger/SplitText + brass cursor.
// Loaded lazily by gate.ts. Fully reversible: stop() puts the DOM back exactly as served.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

let lenis: Lenis | null = null;
let ctx: gsap.Context | null = null;
let cleanup: Array<() => void> = [];
const root = document.documentElement;

export function start() {
  if (lenis) return;
  lenis = new Lenis({ autoRaf: false, smoothWheel: true, syncTouch: false, lerp: 0.085, wheelMultiplier: 0.95, anchors: false });
  root.classList.add('has-lenis');
  const onTick = (t: number) => lenis?.raf(t * 1000);
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);
  lenis.on('scroll', ScrollTrigger.update);
  cleanup.push(() => gsap.ticker.remove(onTick));

  // in-page anchors glide (rail, hero cue)
  const onClick = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const a = (e.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || a.origin !== location.origin || a.pathname !== location.pathname || !a.hash) return;
    const el = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!el) return;
    e.preventDefault();
    lenis?.scrollTo(el, { offset: 0, duration: 1.6, easing: (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)) });
    history.pushState(null, '', a.hash);
  };
  document.addEventListener('click', onClick);
  cleanup.push(() => document.removeEventListener('click', onClick));

  ctx = gsap.context(() => {
    const q = <T extends Element = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));

    // hero: light + headline drift away as the story sheet slides over
    const hero = document.getElementById('hero');
    if (hero) {
      gsap.to('.hero__body', { yPercent: -14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero__fx, .hero__rays', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    }

    // headline reveals: letters rise out of a mask
    q('[data-split]').forEach((el) => {
      SplitText.create(el, {
        type: 'words,chars', mask: 'chars', autoSplit: true,
        onSplit: (self) => gsap.from(self.chars, { yPercent: 115, duration: 1.2, ease: 'expo.out', stagger: 0.035, scrollTrigger: { trigger: el, start: 'top 88%', once: true } }),
      });
    });

    // story: the phone turns a little as the chapter scrolls; ghost numeral drifts
    const story = document.querySelector<HTMLElement>('[data-story]');
    if (story) {
      gsap.fromTo('.phone', { '--ry': '-7deg', '--rx': '2deg' }, { '--ry': '6deg', '--rx': '-1deg', ease: 'none', scrollTrigger: { trigger: story, start: 'top top', end: 'bottom bottom', scrub: 1 } });
      gsap.fromTo('.story__ghost', { yPercent: 6 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: story, start: 'top top', end: 'bottom bottom', scrub: true } });
    }

    // diagram nodes drift slightly against the scroll (depth)
    q('.net .node').forEach((n, i) => gsap.fromTo(n, { y: i % 2 ? 10 : -10 }, { y: i % 2 ? -10 : 10, ease: 'none', scrollTrigger: { trigger: '.net', start: 'top bottom', end: 'bottom top', scrub: 1.2 } }));

    // team + cards rise in
    q('.team li').forEach((li, i) => gsap.from(li, { y: 60, opacity: 0, duration: 1, ease: 'expo.out', delay: (i % 5) * 0.07, scrollTrigger: { trigger: li, start: 'top 92%', once: true } }));
    gsap.from('.today__list li', { y: 30, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '.today__list', start: 'top 88%', once: true } });
    q('.card, .row2, .flow li').forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } }));
  });

  // brass cursor ring + magnetic buttons (fine pointer only; gate already guarantees this)
  const cur = document.createElement('div');
  cur.className = 'cursor'; cur.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cur);
  const mx = gsap.quickTo(cur, 'x', { duration: 0.45, ease: 'power3' }), my = gsap.quickTo(cur, 'y', { duration: 0.45, ease: 'power3' });
  const onMove = (e: PointerEvent) => {
    mx(e.clientX); my(e.clientY); cur.classList.add('is-on');
    cur.classList.toggle('is-link', !!(e.target as Element).closest?.('a, button, [role=button]'));
  };
  const onLeave = () => cur.classList.remove('is-on');
  addEventListener('pointermove', onMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);
  cleanup.push(() => { removeEventListener('pointermove', onMove); document.documentElement.removeEventListener('pointerleave', onLeave); cur.remove(); });

  const btns = Array.from(document.querySelectorAll<HTMLElement>('.btn, .pause'));
  btns.forEach((b) => {
    const bx = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'elastic.out(1,0.5)' }), by = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'elastic.out(1,0.5)' });
    const mv = (e: PointerEvent) => { const r = b.getBoundingClientRect(); bx((e.clientX - r.left - r.width / 2) * 0.22); by((e.clientY - r.top - r.height / 2) * 0.3); };
    const lv = () => { bx(0); by(0); };
    b.addEventListener('pointermove', mv); b.addEventListener('pointerleave', lv);
    cleanup.push(() => { b.removeEventListener('pointermove', mv); b.removeEventListener('pointerleave', lv); gsap.set(b, { clearProps: 'x,y' }); });
  });

  requestAnimationFrame(() => ScrollTrigger.refresh());
}

export function stop() {
  if (!lenis) return;
  cleanup.forEach((f) => f()); cleanup = [];
  ctx?.revert(); ctx = null;
  ScrollTrigger.getAll().forEach((t) => t.kill());
  lenis.destroy(); lenis = null;
  root.classList.remove('has-lenis');
}
