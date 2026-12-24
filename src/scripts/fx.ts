// Desktop-only polish, loaded by motion.ts (fine pointer, >= 1024 px, motion allowed):
// cursor glow, magnetic buttons, phone tilt with a moving highlight, and a chapter index.
// Everything is removable: stopFx() undoes all DOM and listeners.
import type Lenis from 'lenis';

let cleanup: (() => void) | null = null;

export function startFx(lenis: Lenis | null) {
  if (cleanup) return;
  const root = document.documentElement;
  const offs: Array<() => void> = [];
  const on = (t: Document | Window, k: string, f: (e: any) => void, o?: AddEventListenerOptions) => {
    t.addEventListener(k, f, o); offs.push(() => t.removeEventListener(k, f, o));
  };

  // --- cursor glow (lerped, one fixed element, transform only)
  const glow = document.createElement('div');
  glow.className = 'cursor-glow'; glow.setAttribute('aria-hidden', 'true');
  document.body.append(glow);
  let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy, raf = 0;
  const loop = () => {
    gx += (tx - gx) * 0.14; gy += (ty - gy) * 0.14;
    glow.style.transform = `translate3d(${gx.toFixed(1)}px, ${gy.toFixed(1)}px, 0)`;
    raf = Math.abs(tx - gx) + Math.abs(ty - gy) > 0.5 ? requestAnimationFrame(loop) : 0;
  };
  offs.push(() => { cancelAnimationFrame(raf); glow.remove(); });

  // --- magnetic buttons
  const magnets = Array.from(document.querySelectorAll<HTMLElement>('.btn:not(.mobile-nav .btn)'));
  magnets.forEach((b) => b.setAttribute('data-magnet', ''));
  offs.push(() => magnets.forEach((b) => { b.removeAttribute('data-magnet'); b.style.removeProperty('--tx'); b.style.removeProperty('--ty'); }));

  // --- gold fill sweep: the CSS circle grows from the edge the pointer came in at and retracts towards where it leaves
  const edge = (el: HTMLElement, e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ex', `${(((e.clientX - r.left) / r.width) * 100).toFixed(0)}%`);
    el.style.setProperty('--ey', `${(((e.clientY - r.top) / r.height) * 100).toFixed(0)}%`);
  };
  const btnAt = (e: Event) => (e.target as Element | null)?.closest?.('.btn') as HTMLElement | null;
  on(document, 'pointerover', (e: PointerEvent) => { const b = btnAt(e); if (b && e.pointerType === 'mouse') edge(b, e); });
  on(document, 'pointerout', (e: PointerEvent) => { const b = btnAt(e); if (b && e.pointerType === 'mouse' && !b.contains(e.relatedTarget as Node)) edge(b, e); });

  // --- card spotlight + tilt (pointer position inside each [data-card])
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-card]'));
  const onCard = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const c = e.currentTarget as HTMLElement, r = c.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width, ny = (e.clientY - r.top) / r.height;
    c.style.setProperty('--mx', `${(nx * 100).toFixed(0)}%`); c.style.setProperty('--my', `${(ny * 100).toFixed(0)}%`);
    c.style.setProperty('--ry', `${((nx - .5) * 5).toFixed(2)}deg`); c.style.setProperty('--rx', `${((.5 - ny) * 4).toFixed(2)}deg`);
  };
  const offCard = (e: Event) => { const c = e.currentTarget as HTMLElement; c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); };
  cards.forEach((c) => { c.addEventListener('pointermove', onCard, { passive: true }); c.addEventListener('pointerleave', offCard); });
  offs.push(() => cards.forEach((c) => { c.removeEventListener('pointermove', onCard); c.removeEventListener('pointerleave', offCard); ['--mx', '--my', '--rx', '--ry'].forEach((k) => c.style.removeProperty(k)); }));

  root.classList.add('fx-on');
  offs.push(() => root.classList.remove('fx-on'));

  // --- phone tilt
  const tilt = document.querySelector<HTMLElement>('[data-tilt]');
  const hero = tilt?.closest<HTMLElement>('.hero') ?? null;
  if (tilt) root.classList.add('tilt-on');
  offs.push(() => root.classList.remove('tilt-on'));

  on(window, 'pointermove', (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    tx = e.clientX; ty = e.clientY; glow.classList.add('is-on');
    if (!raf) raf = requestAnimationFrame(loop);
    for (const b of magnets) {
      const r = b.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const near = Math.hypot(dx, dy) < Math.max(r.width, 120) * 0.75;
      b.style.setProperty('--tx', near ? `${(dx * 0.18).toFixed(1)}px` : '0px');
      b.style.setProperty('--ty', near ? `${(dy * 0.28).toFixed(1)}px` : '0px');
    }
    if (tilt && hero) {
      const r = hero.getBoundingClientRect();
      if (e.clientY >= r.top && e.clientY <= r.bottom) {
        const p = tilt.getBoundingClientRect();
        const nx = Math.max(-1, Math.min(1, (e.clientX - (p.left + p.width / 2)) / (innerWidth / 2)));
        const ny = Math.max(-1, Math.min(1, (e.clientY - (p.top + p.height / 2)) / (innerHeight / 2)));
        tilt.style.setProperty('--ry', `${(nx * 7).toFixed(2)}deg`);
        tilt.style.setProperty('--rx', `${(-ny * 5).toFixed(2)}deg`);
        tilt.style.setProperty('--gx', `${(50 + nx * 40).toFixed(1)}%`);
        tilt.style.setProperty('--gy', `${(30 + ny * 40).toFixed(1)}%`);
      }
    }
  }, { passive: true });
  on(document, 'mouseleave', () => {
    glow.classList.remove('is-on');
    magnets.forEach((b) => { b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px'); });
    tilt?.style.setProperty('--rx', '0deg'); tilt?.style.setProperty('--ry', '0deg');
  });

  // --- chapter index (only on pages with [data-chapter][id])
  const chapters = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter][id]'));
  if (chapters.length > 2) {
    const nav = document.createElement('nav');
    nav.className = 'chapnav'; nav.setAttribute('aria-label', 'Page sections');
    const ol = document.createElement('ol');
    const links = chapters.map((c) => {
      const li = document.createElement('li'); const a = document.createElement('a');
      a.href = `#${c.id}`; const sp = document.createElement('span'); sp.textContent = c.dataset.chapter ?? c.id;
      a.append(sp); li.append(a); ol.append(li); return a;
    });
    nav.append(ol); document.body.append(nav);
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        const i = chapters.indexOf(en.target as HTMLElement);
        links.forEach((a, n) => (n === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
      }
    }, { rootMargin: '-45% 0px -50% 0px' });
    chapters.forEach((c) => io.observe(c));
    const top = document.querySelector<HTMLElement>('.hero, .page-hero');
    if (top) {
      const io2 = new IntersectionObserver((e) => nav.classList.toggle('is-off', (e[0]?.intersectionRatio ?? 0) > 0.35), { threshold: [0, 0.35, 1] });
      io2.observe(top); offs.push(() => io2.disconnect());
    }
    offs.push(() => { io.disconnect(); nav.remove(); });
  }
  void lenis;
  cleanup = () => { offs.forEach((f) => f()); offs.length = 0; cleanup = null; };
}

export function stopFx() { cleanup?.(); }
