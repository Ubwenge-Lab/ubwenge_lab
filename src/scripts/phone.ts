/* Patient app steps: a vertical tab list drives the phone screens. */
import { APP_STEPS } from '../data/products';

function start() {
  const app = document.querySelector<HTMLElement>('[data-app]');
  if (!app || app.dataset.ready) return;
  app.dataset.ready = '1';
  const q = <T extends HTMLElement>(s: string) => app.querySelector<T>(s)!;
  const steps = Array.from(app.querySelectorAll<HTMLButtonElement>('.step'));
  const shots = Array.from(app.querySelectorAll<HTMLImageElement>('.phone img'));
  const cap = q('#appcap'); const chips = q('#appchips'); const note = q('#appnote'); const dots = q('#appdots');
  const show = (i: number, j = 0) => {
    const s = APP_STEPS[i]!;
    steps.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
    const f = s.fr[j];
    shots.forEach((im) => im.classList.toggle('on', im.dataset.f === f));
    cap.textContent = s.t;
    chips.innerHTML = s.ch.map((c) => `<span class="chip chip--beta">${c}</span>`).join('');
    note.textContent = s.note;
    dots.innerHTML = s.fr.length > 1 ? s.fr.map((_, k) => `<button type="button" role="tab" aria-selected="${k === j}" aria-label="Screen ${k + 1} of ${s.fr.length}"></button>`).join('') : '';
    Array.from(dots.querySelectorAll('button')).forEach((b, k) => b.addEventListener('click', () => show(i, k)));
  };
  steps.forEach((b, i) => {
    b.addEventListener('click', () => show(i, 0));
    b.addEventListener('keydown', (e) => {
      const n = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
      if (n) { const t = (i + n + steps.length) % steps.length; show(t, 0); steps[t]!.focus(); e.preventDefault(); }
    });
  });
  show(0, 0);
}
document.addEventListener('astro:page-load', start);
if (document.readyState !== 'loading') start();
