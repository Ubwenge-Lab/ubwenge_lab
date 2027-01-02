// @ts-nocheck: generator ported from the approved prototype; pure functions returning SVG strings.
// Original SVG illustration set (no photographs, no third-party artwork). Used across the v5 prototype.
function rng(s) { return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)), ((s ^= s >>> 16) >>> 0) / 4294967296); }
export function ridge(seed, base, amp, W = 800, H = 600, step = 10) {
  const r = rng(seed); const f = [1, 2, 3, 5].map((k) => [k * (0.0035 + r() * 0.002) * (1600 / W), r() * 6.28, 1 / k]);
  let d = '';
  for (let x = -10; x <= W + 10; x += step) { let y = 0; for (const [k, p, a] of f) y += Math.sin(x * k + p) * a; d += `${d ? 'L' : 'M'}${x} ${(base - y * amp).toFixed(1)} `; }
  return d + `L${W + 10} ${H + 10} L-10 ${H + 10}Z`;
}
const P = { night: ['#04150f', '#0b3a30', '#1a5a47'], day: ['#fbe9cf', '#f9d2a1', '#f6b36b'] };
const wrap = (inner, { w = 800, h = 600, label = '', id = 'x', theme = 'night', sun = [400, 430, 150] } = {}) => {
  const [a, b, c] = P[theme]; const night = theme === 'night';
  return `<svg class="scene" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} focusable="false"><defs><linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient><radialGradient id="su${id}"><stop offset="0" stop-color="#ffd89a" stop-opacity="${night ? 1 : .95}"/><stop offset=".3" stop-color="#f6b36b" stop-opacity=".55"/><stop offset="1" stop-color="#e8754a" stop-opacity="0"/></radialGradient></defs><rect width="${w}" height="${h}" fill="url(#sk${id})"/>${sun ? `<circle cx="${sun[0]}" cy="${sun[1]}" r="${sun[2] * 2.2}" fill="url(#su${id})"/><circle cx="${sun[0]}" cy="${sun[1]}" r="${sun[2] * .32}" fill="#ffe7bd"/>` : ''}${inner}</svg>`;
};
const hill = (seed, base, amp, fill, W = 800, H = 600) => `<path d="${ridge(seed, base, amp, W, H)}" fill="${fill}"/>`;
const person = (x, y, s = 1, fill = '#0b2e27') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}"><circle cy="-36" r="7.5"/><path d="M-9 0v-19q0-9 9-9t9 9v19z"/></g>`;
const house = (x, y, w, h, fill, roof, win = '#ffd89a') => `<g><rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${fill}"/><path d="M${x - 4} ${y - h}L${x + w / 2} ${y - h - w * .32}L${x + w + 4} ${y - h}z" fill="${roof}"/><rect x="${x + w * .36}" y="${y - h * .62}" width="${w * .26}" height="${h * .34}" fill="${win}"/></g>`;
const cross = (x, y, s = 1, bg = '#f4eee1', fg = '#1f5d4c') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-18" y="-18" width="36" height="36" rx="9" fill="${bg}"/><path d="M-3.5-11h7v7.5h7.500v7h-7.500v7.500h-7v-7.500h-7.500v-7h7.500z" fill="${fg}"/></g>`;
const node = (x, y, r = 5, c = '#ffd89a') => `<circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="${c}" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const line = (x1, y1, x2, y2, c = '#a9e0c6', o = .5, w = 1.6, dash = '') => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-opacity="${o}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ''} fill="none" stroke-linecap="round"/>`;
const arc = (x1, y1, x2, y2, lift, c = '#ffd89a', o = .7, dash = '') => `<path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.min(y1, y2) - lift} ${x2} ${y2}" stroke="${c}" stroke-opacity="${o}" stroke-width="2" fill="none" ${dash ? `stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`;

// ---- HOME / ABOUT: who we are (a connected town at dawn)
export const who = () => wrap(`${hill(3, 330, 40, '#2a7a62')}${hill(7, 390, 36, '#1d5e4b')}
${house(110, 392, 54, 44, '#e9dcc2', '#a33f1c')}${house(190, 380, 44, 36, '#efe5cf', '#8a3a1c')}${house(560, 380, 56, 46, '#e9dcc2', '#a33f1c')}${house(640, 392, 48, 38, '#efe5cf', '#8a3a1c')}
<g><rect x="330" y="316" width="140" height="74" fill="#f4eee1"/><rect x="330" y="308" width="140" height="10" fill="#1f5d4c"/>${cross(400, 352, .9)}</g>
${hill(12, 450, 30, '#12443a')}${arc(140, 380, 400, 330, 100)}${arc(400, 330, 600, 370, 90)}${arc(215, 370, 560, 360, 150, '#a9e0c6', .5, '3 7')}
${node(140, 380)}${node(400, 330, 6)}${node(600, 370)}${node(215, 370, 4, '#a9e0c6')}
${person(300, 470, 1.3, '#06201b')}${person(500, 485, 1.1, '#06201b')}${hill(19, 520, 20, '#0a2d26')}`, { id: 'who', sun: [400, 300, 70] });

// ---- mission: sunrise with radiating rings
export const mission = () => wrap(`${[1, 2, 3, 4, 5].map((i) => `<circle cx="400" cy="420" r="${i * 70}" fill="none" stroke="#ffd89a" stroke-opacity="${.34 - i * .05}" stroke-width="1.5"/>`).join('')}
${hill(5, 440, 30, '#1d5e4b')}${hill(9, 490, 30, '#12443a')}${hill(14, 545, 24, '#0a2d26')}
${[[180, 460], [290, 450], [520, 448], [640, 462]].map(([x, y]) => node(x, y, 4, '#a9e0c6') + line(x, y, 400, 420, '#ffd89a', .35)).join('')}`, { id: 'mi', sun: [400, 420, 64], h: 600 });

// ---- vision: constellation of connected points over the hills
export const vision = () => {
  const r = rng(77), pts = Array.from({ length: 26 }, () => [60 + r() * 680, 50 + r() * 330]);
  let l = ''; pts.forEach((p, i) => { const q = pts.slice(i + 1).map((o) => [Math.hypot(o[0] - p[0], o[1] - p[1]), o]).sort((a, b) => a[0] - b[0]).slice(0, 2); q.forEach(([d, o]) => { if (d < 190) l += line(p[0], p[1], o[0], o[1], '#a9e0c6', .32, 1.2); }); });
  return wrap(`${l}${pts.map((p, i) => node(p[0], p[1], i % 5 === 0 ? 5 : 3, i % 5 === 0 ? '#ffd89a' : '#a9e0c6')).join('')}${hill(4, 470, 34, '#12443a')}${hill(8, 520, 26, '#0a2d26')}`, { id: 'vi', sun: [640, 470, 40] });
};

// ---- values (night scenes)
export const valueScenes = [
  // impact: a person walking up a lit path to a cross
  () => wrap(`${hill(2, 380, 40, '#1d5e4b')}<path d="M90 560Q300 470 420 420T640 330" stroke="#ffd89a" stroke-opacity=".55" stroke-width="16" fill="none" stroke-linecap="round"/>${hill(6, 520, 30, '#0a2d26')}${cross(650, 290, 1.5)}${person(250, 470, 1.6, '#06201b')}${node(650, 290, 6)}`, { id: 'v1', sun: [650, 290, 60] }),
  // innovation: a seedling grown from a circuit line
  () => wrap(`${hill(3, 470, 30, '#12443a')}<path d="M120 520H330V400H400" stroke="#a9e0c6" stroke-opacity=".6" stroke-width="3" fill="none"/><path d="M680 520H470V430H400" stroke="#a9e0c6" stroke-opacity=".6" stroke-width="3" fill="none"/>${node(120, 520, 6, '#a9e0c6')}${node(680, 520, 6, '#a9e0c6')}<path d="M400 440V270" stroke="#3fa37f" stroke-width="8" stroke-linecap="round"/><path d="M400 330C330 330 300 290 300 240C360 240 400 280 400 330zM400 300C470 300 510 260 510 200C440 200 400 240 400 300z" fill="#3fa37f"/>${node(400, 440, 8, '#ffd89a')}${hill(10, 540, 20, '#0a2d26')}`, { id: 'v2', sun: [400, 200, 60] }),
  // collaboration: three overlapping circles with people
  () => wrap(`<circle cx="330" cy="290" r="130" fill="#3fa37f" fill-opacity=".42"/><circle cx="470" cy="290" r="130" fill="#f6b36b" fill-opacity=".42"/><circle cx="400" cy="400" r="130" fill="#a9e0c6" fill-opacity=".42"/>${person(300, 300, 1.3, '#06201b')}${person(500, 300, 1.3, '#06201b')}${person(400, 430, 1.3, '#06201b')}${node(400, 330, 7)}${hill(11, 540, 24, '#0a2d26')}`, { id: 'v3', sun: [400, 120, 40] }),
  // sustainability: tree rings and a sapling
  () => wrap(`${[1, 2, 3, 4, 5, 6].map((i) => `<ellipse cx="400" cy="340" rx="${i * 42}" ry="${i * 36}" fill="none" stroke="#ffd89a" stroke-opacity="${.5 - i * .06}" stroke-width="2"/>`).join('')}<path d="M400 400V290" stroke="#3fa37f" stroke-width="9" stroke-linecap="round"/><path d="M400 330C350 330 325 300 325 260C375 260 400 290 400 330zM400 310C450 310 480 280 480 235C430 235 400 265 400 310z" fill="#3fa37f"/>${hill(13, 500, 26, '#12443a')}${hill(17, 550, 20, '#0a2d26')}`, { id: 'v4', sun: [400, 340, 44] }),
];

// ---- barriers (day scenes, alt text carries the example)
export const barrierScenes = [
  // long wait times
  () => wrap(`${hill(4, 400, 20, '#7fbf9f')}<rect x="520" y="230" width="190" height="180" fill="#f4eee1"/><rect x="520" y="218" width="190" height="14" fill="#1f5d4c"/>${cross(615, 276, .9)}<rect x="590" y="330" width="44" height="80" fill="#a33f1c"/><g stroke="#0f1c19" stroke-width="3" fill="none"><circle cx="430" cy="150" r="42" fill="#fffcf6"/><path d="M430 150V120M430 150L452 162"/></g>${[60, 140, 210, 280, 350, 420].map((x, i) => person(x + 10, 440 + (i % 2) * 6, 1.5, i % 2 ? '#1f5d4c' : '#0b2e27')).join('')}${hill(9, 520, 14, '#1d5e4b')}`, { id: 'b1', theme: 'day', sun: null, label: 'A long queue of people waiting outside a clinic, with a clock above them.' }),
  // fragmented systems: three islands not connected
  () => wrap(`${hill(5, 470, 16, '#7fbf9f')}${[[150, 330, '#a33f1c'], [400, 290, '#1f5d4c'], [650, 340, '#8a6a1f']].map(([x, y, c], i) => `<ellipse cx="${x}" cy="${y + 70}" rx="110" ry="22" fill="#1d5e4b"/>${house(x - 40, y + 60, 80, 70, '#fffcf6', c)}${i === 1 ? cross(x, y - 10, .8) : ''}`).join('')}${line(250, 390, 290, 360, '#a33f1c', .9, 3, '4 10')}${line(510, 360, 540, 380, '#a33f1c', .9, 3, '4 10')}<text x="400" y="180" font-size="90" font-family="Instrument Serif,serif" fill="#a33f1c" text-anchor="middle">?</text>${hill(8, 545, 12, '#1d5e4b')}`, { id: 'b2', theme: 'day', sun: null, label: 'Three separate buildings, a pharmacy, a clinic and a hospital, with broken links between them.' }),
  // medicine access: a long road to a far pharmacy
  () => wrap(`${hill(6, 300, 34, '#a8d4b5')}${hill(10, 370, 34, '#7fbf9f')}<path d="M110 580Q230 470 380 450T560 360T650 300" stroke="#fffcf6" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M110 580Q230 470 380 450T560 360T650 300" stroke="#c9b592" stroke-width="3" stroke-dasharray="14 16" fill="none"/>${cross(655, 276, .8)}${cross(400, 424, .55, '#f4eee1', '#a33f1c')}${person(170, 530, 1.7, '#0b2e27')}<path d="M188 505q20-6 26 6" stroke="#a33f1c" stroke-width="6" fill="none"/>${hill(14, 560, 16, '#1d5e4b')}`, { id: 'b3', theme: 'day', sun: [120, 110, 46], label: 'A person on a long winding road, walking to a distant pharmacy, with another closed pharmacy on the way.' }),
  // information gaps: signpost
  () => wrap(`${hill(7, 440, 26, '#7fbf9f')}<rect x="392" y="190" width="16" height="300" fill="#6b4a2b"/><g font-family="Geist,sans-serif" font-weight="700" font-size="30"><path d="M408 210h190l30 30-30 30H408z" fill="#1f5d4c"/><text x="428" y="251" fill="#f4eee1">Hospital?</text><path d="M392 300H200l-30 30 30 30h192z" fill="#a33f1c"/><text x="200" y="341" fill="#f4eee1">Pharmacy?</text></g>${person(300, 500, 1.8, '#0b2e27')}<text x="340" y="420" font-size="80" font-family="Instrument Serif,serif" fill="#a33f1c">?</text><text x="250" y="150" font-size="60" font-family="Instrument Serif,serif" fill="#8a6a1f">?</text>${hill(15, 560, 14, '#1d5e4b')}`, { id: 'b4', theme: 'day', sun: [680, 120, 46], label: 'A person at a signpost pointing to a hospital and a pharmacy, unsure which way to go.' }),
];

// ---- dawn hills (generic panels for contact, team, how it works, bridges)
export const dawn = (seed = 3, sx = 520) => wrap(`${hill(seed, 360, 40, '#2a7a62')}${hill(seed + 4, 420, 38, '#1d5e4b')}${hill(seed + 9, 480, 32, '#12443a')}${hill(seed + 14, 540, 24, '#0a2d26')}`, { id: 'd' + seed, sun: [sx, 350, 80] });

// ---- letter / road scene for Contact
export const letter = () => wrap(`${hill(5, 400, 36, '#1d5e4b')}${hill(9, 470, 30, '#12443a')}<g transform="translate(400 250) rotate(-8)"><rect x="-120" y="-76" width="240" height="152" rx="16" fill="#f4eee1"/><path d="M-120-60L0 22 120-60" stroke="#1f5d4c" stroke-width="5" fill="none" stroke-linejoin="round"/></g>${house(140, 500, 60, 50, '#e9dcc2', '#a33f1c')}${house(590, 510, 70, 56, '#efe5cf', '#8a3a1c')}${arc(170, 470, 400, 300, 60, '#ffd89a', .7, '3 8')}${node(170, 470, 5)}${hill(14, 560, 20, '#0a2d26')}`, { id: 'le', sun: [400, 280, 60] });

// ---- team: a circle of five connected points
export const crew = () => {
  const pts = [0, 1, 2, 3, 4].map((i) => [400 + 170 * Math.cos(-1.57 + i * 1.2566), 280 + 150 * Math.sin(-1.57 + i * 1.2566)]);
  let l = ''; pts.forEach((p, i) => { pts.slice(i + 1).forEach((q) => { l += line(p[0], p[1], q[0], q[1], '#a9e0c6', .32, 1.3); }); });
  return wrap(`${l}${pts.map((p, i) => node(p[0], p[1], 9, ['#ffd89a', '#a9e0c6', '#f6c1a3', '#cfe7a8', '#b8d8e8'][i])).join('')}${hill(3, 480, 30, '#12443a')}${hill(8, 535, 22, '#0a2d26')}`, { id: 'cr', sun: [400, 280, 50] });
};
