/* One network: two lanes per link (requests out, answers back). Dots are transformed HTML (no SVG repaint).
   Paused off-screen; static dots on phones / reduced motion. */
import { NET_NODES } from '../data/products';

type Pt = [number, number];
const NS = 'http://www.w3.org/2000/svg';
const EDGES: [keyof typeof NET_NODES, keyof typeof NET_NODES, string, string][] = [
  ['pat', 'hub', 'Search · reserve · book', 'Stock · status · slots'],
  ['hub', 'ph', 'Orders · prescriptions', 'Stock updates'],
  ['hub', 'ho', 'Booking requests', 'Slots · doctors'],
  ['ad', 'hub', 'Verify', 'Verified'],
];
const LAYOUT: Record<'wide' | 'tall', Record<string, Pt>> = {
  wide: { pat: [11, 48], hub: [50, 48], ph: [89, 22], ho: [89, 74], ad: [50, 90] },
  tall: { pat: [50, 9], hub: [50, 34], ph: [23, 62], ho: [77, 62], ad: [50, 90] },
};
let teardown: (() => void) | null = null;

function start() {
  teardown?.(); teardown = null;
  const el = document.getElementById('nd');
  if (!el) return;
  const root = document.documentElement;
  const animate = root.classList.contains('fx-full');
  let dots: { el: HTMLElement; f: Pt; t: Pt; ph: number; len: number }[] = [];
  let raf = 0; let vis = false;
  const ic = (n: string) => `<svg class="icon" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const place = (t: number) => dots.forEach((d) => {
    const p = animate ? ((t / (d.len / 120 * 1000)) + d.ph) % 1 : 0.18 + d.ph * 0.9 % 0.7;
    d.el.style.transform = `translate3d(${(d.f[0] + (d.t[0] - d.f[0]) * p).toFixed(1)}px,${(d.f[1] + (d.t[1] - d.f[1]) * p).toFixed(1)}px,0)`;
    d.el.style.opacity = animate ? Math.sin(p * Math.PI).toFixed(2) : '1';
  });
  const build = () => {
    el.innerHTML = ''; dots = [];
    const W = el.clientWidth; const H = el.clientHeight; const P = LAYOUT[W < 760 ? 'tall' : 'wide'];
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'lines'); svg.setAttribute('aria-hidden', 'true'); el.appendChild(svg);
    const pos: Record<string, Pt> = {};
    for (const k in P) pos[k] = [P[k]![0] / 100 * W, P[k]![1] / 100 * H];
    EDGES.forEach((e) => {
      const a = pos[e[0]]!; const b = pos[e[1]]!; const dx = b[0] - a[0]; const dy = b[1] - a[1]; const len = Math.hypot(dx, dy); const nx = -dy / len; const ny = dx / len; const off = 11;
      ([[1, 'out', e[2], a, b], [-1, 'back', e[3], b, a]] as const).forEach(([sg, cls, label, f, t]) => {
        const ox = nx * off * sg; const oy = ny * off * sg;
        const ln = document.createElementNS(NS, 'line'); ln.setAttribute('class', cls);
        ln.setAttribute('x1', String(f[0] + ox)); ln.setAttribute('y1', String(f[1] + oy)); ln.setAttribute('x2', String(t[0] + ox)); ln.setAttribute('y2', String(t[1] + oy)); svg.appendChild(ln);
        const lb = document.createElement('span'); lb.className = `lbl ${cls === 'out' ? 'o' : 'b'}`; lb.textContent = label; el.appendChild(lb);
        const sh = Math.abs(nx) * lb.offsetWidth / 2 + Math.abs(ny) * lb.offsetHeight / 2 + 16;
        lb.style.left = `${(f[0] + t[0]) / 2 + nx * sh * sg}px`; lb.style.top = `${(f[1] + t[1]) / 2 + ny * sh * sg}px`;
        for (let i = 0; i < 3; i++) {
          const dt = document.createElement('i'); dt.className = `dot ${cls === 'out' ? 'o' : 'b'}`; el.appendChild(dt);
          dots.push({ el: dt, f: [f[0] + ox, f[1] + oy], t: [t[0] + ox, t[1] + oy], ph: i / 3 + (sg < 0 ? 0.16 : 0), len: Math.hypot(t[0] - f[0], t[1] - f[1]) });
        }
      });
    });
    for (const n of Object.keys(NET_NODES) as (keyof typeof NET_NODES)[]) {
      const [name, sub, icon] = NET_NODES[n];
      const nd = document.createElement('div'); nd.className = `node${n === 'hub' ? ' hub' : ''}`;
      nd.style.left = `${pos[n]![0]}px`; nd.style.top = `${pos[n]![1]}px`;
      nd.innerHTML = `${ic(icon)}<b>${name}</b><span>${sub}</span>`; el.appendChild(nd);
    }
    place(0);
  };
  const loop = (now: number) => { raf = 0; if (!vis || document.hidden) return; place(now); raf = requestAnimationFrame(loop); };
  const go = () => { if (animate && vis && !raf) raf = requestAnimationFrame(loop); };
  build();
  let rt = 0; const onResize = () => { clearTimeout(rt); rt = window.setTimeout(() => { build(); go(); }, 150); };
  addEventListener('resize', onResize);
  const io = new IntersectionObserver((e) => { vis = !!e[0]?.isIntersecting; go(); }); io.observe(el);
  document.addEventListener('visibilitychange', go);
  teardown = () => { io.disconnect(); removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', go); cancelAnimationFrame(raf); };
}
document.addEventListener('astro:before-swap', () => { teardown?.(); teardown = null; });
document.addEventListener('astro:page-load', start);
if (document.readyState !== 'loading') start();
