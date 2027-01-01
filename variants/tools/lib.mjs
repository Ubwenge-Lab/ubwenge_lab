import fs from 'node:fs';
import path from 'node:path';
import { ICONS, sprite } from './icons.mjs';
export { ICONS, sprite };
export const here = path.dirname(new URL(import.meta.url).pathname);
export const root = path.resolve(here, '../..');
export const SRC = path.join(root, 'variants/src');
export const MARK = fs.readFileSync(path.join(here, 'mark.svg'), 'utf8');
export const ic = (id, cls = 'ic', extra = '') => `<svg class="${cls}" aria-hidden="true" focusable="false"${extra}><use href="#i-${id}"/></svg>`;
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

/* deterministic contour lines (Kigali hills feel), original */
export function topo(seed = 1, n = 16, op = 0.28, color = '#D8BC7E', W = 1200, H = 500, cls = 'topo') {
  let s = '';
  for (let i = 0; i < n; i++) {
    const r = 40 + i * 34, pts = [];
    for (let a = 0; a <= 64; a++) {
      const t = (a / 64) * Math.PI * 2;
      const k = 1 + 0.18 * Math.sin(3 * t + seed + i * 0.22) + 0.1 * Math.sin(5 * t + seed * 2 - i * 0.15) + 0.05 * Math.sin(9 * t + i * 0.4);
      pts.push([W * (0.3 + seed * 0.05) + Math.cos(t) * r * 1.9 * k, H * 0.7 + Math.sin(t) * r * 0.8 * k]);
    }
    s += `<path d="M${pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L')}Z" fill="none" stroke="${color}" stroke-opacity="${(op * (1 - i / (n * 1.25))).toFixed(3)}" stroke-width="1"/>`;
  }
  return `<svg class="${cls}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${s}</svg>`;
}
export function write(file, txt) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, txt); }
export function copyDir(a, b) { fs.mkdirSync(b, { recursive: true }); for (const f of fs.readdirSync(a)) { const s = path.join(a, f), d = path.join(b, f); fs.statSync(s).isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d); } }
export const words = (html) => html.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').split(/\s+/).filter(Boolean).length;

export function emitShared(assets, fonts = false) {
  copyDir(path.join(SRC, 'shared/vendor'), path.join(assets, 'vendor'));
  for (const f of ['diagrams.css', 'fx.js', 'aurora.js']) fs.copyFileSync(path.join(SRC, 'shared', f), path.join(assets, f));
  const d = fs.readFileSync(path.join(SRC, 'shared/diagrams.js'), 'utf8').replace('/*ICONS*/ {}', JSON.stringify(ICONS));
  fs.writeFileSync(path.join(assets, 'diagrams.js'), d);
  if (fonts) copyDir(path.join(SRC, 'shared/fonts'), path.join(assets, 'fonts'));
}
