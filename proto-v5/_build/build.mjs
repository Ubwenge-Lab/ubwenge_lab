// Static generator for the v5 prototype. Run: node _build/build.mjs   (writes *.html next to assets/)
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as S from './scenes.mjs';
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..');

const EMAIL = 'tonyquano98@gmail.com'; // the address already on the site (src/config/site.ts). Single source.
const APP = 'https://staging-evuze.vercel.app';
const BETA = `mailto:${EMAIL}?subject=${encodeURIComponent('E-Vuze beta access request')}`;
const U = 'M 6.688 0.704 L -0.124 1.094 0.243 76.797 C 0.573 144.947, 0.783 153.093, 2.341 158.439 C 10.766 187.334, 28.583 204.670, 58.121 212.712 C 68.348 215.496, 93.883 215.212, 105 212.189 C 126.973 206.215, 145.776 190.564, 154.092 171.326 C 160.532 156.428, 160.367 158.784, 160.760 76 L 161.119 0.500 125.809 0.189 C 106.389 0.018, 89.934 0.272, 89.241 0.753 C 88.250 1.442, 88.038 13.210, 88.241 56.064 L 88.500 110.500 96.500 110.500 L 104.500 110.500 104.760 63.797 L 105.020 17.093 121.369 16.797 C 130.360 16.633, 138.474 16.649, 139.398 16.831 C 140.956 17.138, 141.058 22.108, 140.789 84.831 L 140.500 152.500 137.921 159.120 C 128.956 182.135, 110.995 195.005, 85.506 196.676 C 59.332 198.393, 37.268 187.360, 26.716 167.278 C 20.002 154.502, 20.031 154.875, 20.015 82.206 L 20 16.912 27.250 17.206 L 34.500 17.500 34.646 80 L 34.793 142.500 57.646 163.235 C 70.216 174.639, 80.950 183.963, 81.500 183.956 C 82.050 183.949, 85.221 181.369, 88.547 178.222 C 91.873 175.075, 102.110 165.789, 111.297 157.586 L 128 142.671 128.217 93.836 C 128.336 66.976, 128.448 42.188, 128.467 38.750 L 128.500 32.500 120.500 32.500 L 112.500 32.500 112 84.114 L 111.500 135.729 97.147 148.614 C 89.253 155.701, 82.164 161.500, 81.394 161.500 C 80.624 161.500, 73.470 155.703, 65.497 148.617 C 53.839 138.257, 50.998 135.222, 50.989 133.117 C 50.984 131.678, 50.871 101.250, 50.739 65.500 L 50.500 0.500 32 0.407 C 21.825 0.356, 10.435 0.489, 6.688 0.704';
const markSvg = (cls = '') => `<svg class="${cls}" viewBox="0 0 160 215" aria-hidden="true" focusable="false"><path fill="currentColor" d="${U}"/></svg>`;

const ic = (n, c = '') => `<svg class="icon ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="i-home" viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></symbol>
<symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></symbol>
<symbol id="i-box" viewBox="0 0 24 24"><path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5zM3 7.5l9 4.5 9-4.5M12 12v9"/></symbol>
<symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .6 3.2 2.2 3.5 5.2"/></symbol>
<symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
<symbol id="i-ext" viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5"/></symbol>
<symbol id="i-phone" viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></symbol>
<symbol id="i-store" viewBox="0 0 24 24"><path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3M9.5 20v-5h5v5"/></symbol>
<symbol id="i-hosp" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></symbol>
<symbol id="i-leaf" viewBox="0 0 24 24"><path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19c2-5 5-8 9-10"/></symbol>
<symbol id="i-copy" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></symbol>
<symbol id="i-in" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5V16M8 7.5v.01M12 16v-5.5M12 13c0-1.5 1-2.5 2.5-2.5S17 11.5 17 13v3"/></symbol>
<symbol id="i-gh" viewBox="0 0 24 24"><path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.3c0-1 .1-1.5-.5-2.2 2.8-.3 5.5-1.4 5.5-6.100 0-1.300-.5-2.400-1.300-3.300.1-.3.6-1.600-.1-3.300 0 0-1-.3-3.400 1.300a11.700 11.700 0 0 0-6.200 0C6.600 2.400 5.600 2.700 5.600 2.700c-.7 1.700-.2 3-.1 3.300A4.800 4.800 0 0 0 4.200 9.300c0 4.700 2.700 5.800 5.500 6.100-.4.400-.6 1-.5 2.100V21"/></symbol>
<symbol id="i-cal" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></symbol>
<symbol id="i-route" viewBox="0 0 24 24"><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.500 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.500"/></symbol>
<symbol id="i-pill" viewBox="0 0 24 24"><rect x="2.5" y="8.500" width="19" height="7" rx="3.500" transform="rotate(-35 12 12)"/><path d="M9.300 6.800l5.400 7.600" transform="rotate(0)"/></symbol>
<symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20s-8-4.800-8-10.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.200 12 20 12 20z"/></symbol>
<symbol id="i-seed" viewBox="0 0 24 24"><path d="M12 21v-9M12 12c0-4-3-6-7-6 0 4 3 6 7 6zM12 14c0-3.500 2.500-5.500 7-5.500 0 3.500-2.500 5.500-7 5.500z"/></symbol>
<symbol id="i-hand" viewBox="0 0 24 24"><path d="M3 14l4-3 4 1 3-2 4 2 3-1M5 17l3 2h6l5-3"/><circle cx="12" cy="6" r="2.500"/></symbol>
</defs></svg>`;

// ---- seeded hills
function rng(s) { return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)), ((s ^= s >>> 16) >>> 0) / 4294967296); }
function ridge(seed, base, amp) {
  const r = rng(seed); const f = [1, 2, 3, 5].map((k) => [k * (0.0035 + r() * 0.002), r() * 6.28, 1 / k]);
  let d = '';
  for (let x = -20; x <= 1620; x += 16) {
    let y = 0; for (const [k, p, a] of f) y += Math.sin(x * k + p) * a;
    d += `${d ? 'L' : 'M'}${x} ${(base - y * amp).toFixed(1)} `;
  }
  return d + 'L1620 430 L-20 430Z';
}
const hills = (seed = 7) => `<svg class="hills" viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
<g class="ly" data-d="0.1"><path class="l1" d="${ridge(seed, 190, 42)}"/></g><g class="ly" data-d="0.22"><path class="l2" d="${ridge(seed + 3, 250, 46)}"/></g>
<g class="ly" data-d="0.38"><path class="l3" d="${ridge(seed + 8, 310, 40)}"/></g><g class="ly" data-d="0.55"><path class="l4" d="${ridge(seed + 13, 365, 30)}"/></g></svg>`;
const footHills = `<svg viewBox="0 0 1600 200" preserveAspectRatio="none" aria-hidden="true" style="position:absolute;left:0;right:0;top:0;width:100%;height:clamp(60px,9vw,130px);transform:translateY(-99%)" focusable="false"><path fill="#06201b" d="${ridge(21, 120, 40).replace('L1620 430 L-20 430Z', 'L1620 200 L-20 200Z')}"/></svg>`;

const NAV = [['index.html', 'Home', 'home'], ['about.html', 'About', 'info'], ['products.html', 'Products', 'box'], ['team.html', 'Team', 'users'], ['contact.html', 'Contact', 'mail']];
const nav = (act) => `<header class="nav" id="nav"><a class="nav__mark" href="index.html" aria-label="Ubwenge Lab, home">${markSvg()}</a>
<nav aria-label="Main"><ul>${NAV.map(([h, l, i]) => `<li><a href="${h}"${act === h ? ' aria-current="page"' : ''}>${ic(i)}<span>${l}</span></a></li>`).join('')}</ul></nav></header>`;

const footer = `<footer class="footer">${footHills}
<div class="footer__sceneWrap"><div class="footer__scene" aria-hidden="true"><div class="sky"></div><div class="stars"></div><div class="sun"></div>${hills(33)}</div>
<div class="footer__in"><div class="wrap footer__cta"><p class="footer__mission">Connecting every African to the <em>care they need.</em></p><p>Join the E-Vuze beta, or just say hello.</p><a class="btn" href="${BETA}">Request beta ${ic('arrow')}</a></div></div></div>
<div class="footer__base"><div class="wrap"><div class="footer__top"><div><h2>Ubwenge Lab</h2><address>Kigali, Rwanda</address></div>
<div><h2>Contact</h2><a class="footer__mail" href="mailto:${EMAIL}">${EMAIL}</a></div>
<div><h2>More</h2><ul><li><a href="careers.html">Careers</a></li><li><a href="${APP}/privacy" rel="noopener">Privacy (draft)</a></li><li><a href="${APP}/terms" rel="noopener">Terms (draft)</a></li><li><a href="https://github.com/Ubwenge-Lab" rel="noopener">GitHub ${ic('ext')}</a></li></ul></div></div>
<div class="footer__word" aria-hidden="true">Ubwenge Lab</div>
<div class="footer__bar"><span>© 2027 Ubwenge Lab Ltd.</span><span>Not yet approved by Rwanda MOH or Rwanda FDA.</span></div></div></div></footer>`;

const boot = `<script>(function(d){var r=matchMedia('(prefers-reduced-motion: reduce)').matches,l=matchMedia('(max-width:820px)').matches||matchMedia('(pointer:coarse)').matches||(navigator.hardwareConcurrency||8)<=2||(navigator.deviceMemory||8)<=2;d.classList.add('js',r?'fx-off':l?'fx-lite':'fx-full');try{if(sessionStorage.getItem('uw-nav')&&!r&&!l){d.classList.add('is-entering');sessionStorage.removeItem('uw-nav')}}catch(e){}})(document.documentElement)</script>`;

function page({ file, title, desc, body, extraJs = [], dock = true }) {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title><meta name="description" content="${desc}"><meta name="theme-color" content="#06201b">
<link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="icon" href="favicon-32.png" sizes="32x32" type="image/png"><link rel="icon" href="favicon-16.png" sizes="16x16" type="image/png"><link rel="shortcut icon" href="favicon.ico"><link rel="apple-touch-icon" href="apple-touch-icon.png"><link rel="manifest" href="site.webmanifest">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:image" content="og.png"><meta name="twitter:card" content="summary_large_image">
<script>if(location.protocol!=="file:"){["instrument-serif-latin-400-normal","geist-latin-wght-normal"].forEach(function(f){var l=document.createElement("link");l.rel="preload";l.as="font";l.type="font/woff2";l.crossOrigin="";l.href="assets/fonts/"+f+".woff2";document.head.appendChild(l)})}</script>
<link rel="stylesheet" href="assets/site.css"><link rel="stylesheet" href="assets/pages.css">${boot}</head>
<body data-page="${file}"><a class="skip" href="#main">Skip to content</a>${sprite}${nav(body.active)}
<main id="main">${body.html}</main>${footer}<div class="curtain" aria-hidden="true">${markSvg()}</div><div class="toast" role="status" aria-live="polite" id="toast"></div>
<script src="assets/site.js" defer></script>${extraJs.map((s) => `<script src="assets/${s}" defer></script>`).join('')}</body></html>`;
  writeFileSync(join(OUT, file), html);
}

const lines = (seed = 3) => `<svg class="bgl" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">${[0, 1, 2, 3].map((i) => `<path d="${ridge(seed + i * 5, 260 + i * 80, 46).replace(/L1620 430 L-20 430Z$/, '')}" fill="none" stroke="currentColor" stroke-width="1.5"/>`).join('')}</svg>`;
// sticky-scroll pattern: a pinned preview on the left, chapters on the right, a rail of links that follows the chapter in view
const stageSec = ({ id, dark = false, eyebrow, title, items, view, pane, cta, tail = '' }) => `<section class="sec stg ${dark ? 'dark2' : 'paper'}" id="${id}" aria-labelledby="${id}-h"><div class="wrap">
<div class="chap-head"><span class="chap-num rv">${eyebrow}</span><h2 class="h2" id="${id}-h" data-split>${title}</h2></div>
<div class="stage${dark ? ' stage--dark' : ''}" data-stage2><div class="stage__pin"><nav class="stage__rail" aria-label="${eyebrow}"><ol>${items.map((it, i) => `<li><a href="#${id}-${it.key}" data-k="${it.key}"${i === 0 ? ' aria-current="step"' : ''}><b>0${i + 1}</b>${it.name}</a></li>`).join('')}</ol></nav>
<div class="stage__view" aria-hidden="true">${view(items)}</div></div>
<div class="stage__chs">${items.map((it, i) => `<article class="ch${i === 0 ? ' act' : ''}" id="${id}-${it.key}" data-k="${it.key}" data-name="${it.pname || it.name}" aria-labelledby="${id}-${it.key}-t"><span class="n" aria-hidden="true">0${i + 1}</span>${it.tag ? `<div><span class="chip chip--paper ${it.beta ? 'chip--beta' : ''}">${it.tag}</span></div>` : ''}<h3 class="h3" id="${id}-${it.key}-t">${it.name}</h3><p class="lede">${it.line}</p><ul>${it.bl.map((x) => `<li>${ic('check')}${x}</li>`).join('')}</ul><div class="pimg">${pane(it, i)}</div>${i < items.length - 1 ? `<a class="hint" href="#${id}-${items[i + 1].key}">Scroll to see next: 0${i + 2} ${items[i + 1].name} ${ic('arrow')}</a>` : cta || ''}</article>`).join('')}${tail}</div></div></div></section>`;
const bg = (seed, cls = '') => `<div class="hero__bg" aria-hidden="true"><div class="sky"></div><div class="stars"></div><div class="sun"></div>${cls === 'fx' ? '<canvas class="fx" id="fx"></canvas>' : ''}${hills(seed)}</div>`;
const pageHero = (cls, h1, sub, seed = 5) => `<section class="hero hero--page hero--${cls}">${bg(seed)}<div class="hero__in"><h1 data-split>${h1}</h1><p class="hero__sub rv">${sub}</p></div></section>`;

// ===================== HOME =====================
const values = [['Impact-driven', 'Does this improve a patient’s life? That is the only test.', 'heart'], ['Innovation', 'Technology only when it solves a real problem.', 'seed'], ['Collaboration', 'Built with providers, patients and partners.', 'hand'], ['Sustainability', 'Made to last, not to fade when funding does.', 'shield']];
const home = `
<section class="hero" aria-labelledby="h1">${bg(9, 'fx')}<div class="hero__in">
<h1 id="h1" data-split>Connecting every African to the <em>care they need.</em></h1>
<p class="hero__sub rv" style="--d:6">Welcome to Ubwenge Lab. We build technology that brings patients, pharmacies and hospitals into one connected system, starting in Rwanda.</p>
<a class="btn rv" style="--d:8" href="#who">Discover who we are ${ic('arrow')}</a></div></section>

<section class="sec fs paper" id="who" aria-labelledby="who-h"><div class="quiet" aria-hidden="true">${lines(3)}</div><div class="wrap split">
<div class="split__t"><div class="chap-head"><span class="chap-num rv">01</span><h2 class="h2" id="who-h" data-split>Who we are</h2></div>
<p class="who__lead rv">A technology company in Kigali. We don’t just build apps, we design the <em>digital infrastructure</em> that healthcare runs on.</p>
<p class="lede rv">Founded in Rwanda, built for real-world conditions: limited access, long distances, fragmented care.</p>
<p class="rv"><a class="link" href="about.html">Our full story ${ic('arrow')}</a></p></div>
<ul class="facts3"><li class="rv">${ic('leaf')}<div><b>Founded in Rwanda</b><span>Made for the conditions people live in.</span></div></li><li class="rv" style="--d:1">${ic('users')}<div><b>Five people, one city</b><span>A small team in Kigali. <a class="link" href="team.html">Meet the team</a></span></div></li><li class="rv" style="--d:2">${ic('route')}<div><b>Platforms, not patches</b><span>Long-term systems that last and scale.</span></div></li></ul></div></section>

<section class="fs fs--scene dark" id="about-us" aria-labelledby="ab-h"><div class="quiet" aria-hidden="true">${lines(11)}</div><div class="wrap"><div class="chap-head"><span class="chap-num rv">02</span><h2 class="h2" id="ab-h" data-split>What we’re about</h2></div>
<p class="philo rv">We build systems for scale, sustainability, and real-world impact.”</p></div></section>

${stageSec({ id: 'values', dark: true, eyebrow: 'Our values', title: 'Four things we <em>hold to.</em>', items: [{ key: 'impact', name: 'Impact-driven', line: 'Does this improve a patient’s life? That is the only test.', bl: ['Outcomes over features shipped', 'Real-world results are the measure', 'If it does not help a patient, it waits'] }, { key: 'innovation', name: 'Innovation', line: 'Technology only when it solves a real problem.', bl: ['Tools serve patients’ wellbeing', 'Cutting-edge only where it earns its place', 'Checked before it is promised'] }, { key: 'collab', name: 'Collaboration', line: 'Built with providers, patients and partners.', bl: ['Co-created with the communities we serve', 'Listening comes before building', 'Solutions that reflect real needs'] }, { key: 'sustain', name: 'Sustainability', line: 'Made to last, not to fade when funding does.', bl: ['Systems designed to last and scale', 'Long-term value for communities', 'Not short-lived interventions'], }], view: () => `<div class="art art--stage">${S.valueScenes.map((f, k) => `<div class="pv${k === 0 ? ' on' : ''}" data-k="${['impact', 'innovation', 'collab', 'sustain'][k]}">${f()}</div>`).join('')}</div>`, pane: (it, k) => `<div class="art">${S.valueScenes[k]()}</div>`, cta: `<a class="link hint" href="about.html#values">All four, in full ${ic('arrow')}</a>` })}

<section class="fs fs--type dark" id="mission" aria-labelledby="mi-h"><div class="quiet" aria-hidden="true">${lines(5)}</div><div class="wrap">
<div class="chap-head"><span class="chap-num rv">03</span><h2 class="h2" id="mi-h" data-split>Our mission</h2></div>
<p class="mission__t mission__t--xl" data-lit>To advance healthcare access through innovative technology that connects patients, healthcare providers, and pharmacies into one connected ecosystem.</p>
<ul class="trio rv" aria-label="Who the mission connects"><li>Patients</li><li>Providers</li><li>Pharmacies</li></ul></div></section>

<section class="fs fs--type dark2" id="vision" aria-labelledby="vi-h"><div class="quiet" aria-hidden="true">${lines(9)}</div><div class="wrap">
<div class="chap-head"><span class="chap-num rv">04</span><h2 class="h2" id="vi-h" data-split>Our vision</h2></div>
<p class="vision__t rv">Healthcare for <em>every African.</em></p>
<p class="lede vision__l rv">A future where every person in Africa has seamless access to quality healthcare services through intelligent, connected digital infrastructure.</p></div></section>

<section class="sec fs paper" id="products" aria-labelledby="pr-h"><div class="wrap">
<div class="chap-head"><span class="chap-num rv">05</span><h2 class="h2" id="pr-h" data-split>Our products</h2></div>
<a class="prodcard rv" href="products.html"><div class="prodcard__t"><div><h3>E-Vuze</h3><p>One platform linking patients, pharmacies and hospitals in Rwanda.</p></div><span class="btn">Explore E-Vuze ${ic('arrow')}</span></div>
<div class="prodcard__art" aria-hidden="true"><i></i><i></i><i></i><span class="prodcard__leaf"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19c2-5 5-8 9-10"/></svg></span></div></a>
<h3 class="label soon-h rv">Coming soon</h3>
<div class="soon"><article class="soonc rv">${ic('seed')}<h3>Agri AI</h3><p>AI support for farmers. Early prototype.</p><span class="chip chip--paper">Coming soon</span></article>
<article class="soonc rv" style="--d:1">${ic('hand')}<h3>Project partners</h3><p>Healthcare providers and technology partners who share our vision.</p><span class="chip chip--paper">Coming soon</span></article></div></div></section>`;
page({ file: 'index.html', title: 'Ubwenge Lab | Connecting every African to the care they need', desc: 'Ubwenge Lab is a technology company in Kigali, Rwanda, building connected healthcare technology for patients, pharmacies and hospitals.', body: { active: 'index.html', html: home }, extraJs: ['fx.js'] });

// ===================== ABOUT =====================
const barriers = [['Long wait times', 'Patients often wait hours, sometimes days, for appointments and consultations, leading to delayed treatment and worsened health outcomes.'], ['Fragmented systems', 'Hospitals, pharmacies, and clinics operate in silos, creating massive inefficiencies and making care navigation unnecessarily complex.'], ['Medicine access', 'Finding consistent medication availability requires visiting multiple pharmacies, wasting valuable time and transportation costs for patients.'], ['Information gaps', 'Patients lack guidance on when they need hospital care versus pharmacy support, leading to unnecessary emergency visits or untreated conditions.']];
const story = [['Dec 2025', 'E-Vuze design work begins', 'The first E-Vuze workflow repository is created.'], ['Jan 2026', 'Back end and pharmacy web app', 'Code starts for the platform and the pharmacy tools.'], ['Feb 2026', 'Hospital workflow', 'Design of appointments and doctor flows.'], ['Aug 2026', 'Patient app', 'The mobile app for patients is started.'], ['Now', 'Beta on staging', 'Patient app in beta. Everything runs on staging; nothing is in production yet.']];
const chaps = [['who', 'Who we are'], ['philosophy', 'Philosophy'], ['pillars', 'Mission and vision'], ['problem', 'The problem'], ['solution', 'Our solution'], ['values', 'Values'], ['story', 'Our story'], ['ceo', 'From our CEO'], ['decide', 'How we decide']];
const about = `${pageHero('about', 'A lab built for <em>smarter</em> healthcare in Africa.', 'A technology company creating scalable platforms that change how healthcare is delivered across Rwanda and Africa.', 11)}
<div class="paper"><div class="wrap about"><aside class="rail" aria-label="Chapters"><ol>${chaps.map(([id, l], i) => `<li><a href="#${id}" data-rail="${id}"><b>${String(i + 1).padStart(2, '0')}</b>${l}</a></li>`).join('')}</ol></aside>
<div class="chapters">
<section class="chap" id="who" aria-labelledby="c1"><div class="chap-head" style="margin:0"><span class="chap-num">01 · Who we are</span><h2 class="h2" id="c1">Technology with a <em>systemic</em> mindset.</h2></div>
<p class="big">Ubwenge Lab is a technology company focused on creating scalable platforms that drive real-world impact in healthcare. We don’t just create applications. We design complete digital infrastructure.</p>
<p class="txt">Founded in Rwanda, we understand the unique challenges facing African healthcare systems. Our solutions are built to work in real-world conditions, addressing issues like limited healthcare access, geographical barriers, and fragmented delivery.</p>
<ul class="facts3 facts3--row"><li>${ic('leaf')}<div><b>Founded in Rwanda</b><span>Made for the conditions people live in.</span></div></li><li>${ic('users')}<div><b>Five people</b><span>Based in Kigali.</span></div></li><li>${ic('route')}<div><b>Platforms, not patches</b><span>Built to last and to scale.</span></div></li></ul></section>

<section class="chap chap--dark chap--bg" id="philosophy" aria-labelledby="c2"><div class="quiet" aria-hidden="true">${lines(31)}</div><span class="chap-num" id="c2">02 · Our philosophy</span><p class="quote">We build systems for scale, sustainability, and real-world impact.”</p></section>

<section class="chap" id="pillars" aria-labelledby="c3"><div class="chap-head" style="margin:0"><span class="chap-num">03 · Our pillars</span><h2 class="h2" id="c3">Mission, vision and approach.</h2></div>
<div data-tabs><div class="tabs" role="tablist" aria-label="Pillars"><button class="tab" role="tab" id="t-m" aria-controls="p-m" aria-selected="true">Mission</button><button class="tab" role="tab" id="t-v" aria-controls="p-v" aria-selected="false" tabindex="-1">Vision</button><button class="tab" role="tab" id="t-a" aria-controls="p-a" aria-selected="false" tabindex="-1">Approach</button></div>
<div class="mva" style="margin-top:28px"><div role="tabpanel" id="p-m" aria-labelledby="t-m" tabindex="0" class="panel"><p class="kicker">Advance healthcare access</p><p class="big">To advance healthcare access through innovative technology that connects patients, healthcare providers, and pharmacies into one connected ecosystem.</p></div>
<div role="tabpanel" id="p-v" aria-labelledby="t-v" tabindex="0" class="panel" hidden><p class="kicker">Healthcare for every African</p><p class="big">A future where every person in Africa has seamless access to quality healthcare services through intelligent, connected digital infrastructure.</p></div>
<div role="tabpanel" id="p-a" aria-labelledby="t-a" tabindex="0" class="panel" hidden><p class="kicker">Long-term platforms, not patches</p><p class="big">We build long-term platforms, not short-term solutions. Every system we create is designed for sustainability, scalability, and meaningful impact on people’s lives.</p></div></div></div></section>

<section class="chap" id="problem" aria-labelledby="c4"><div class="chap-head" style="margin:0"><span class="chap-num">04 · The problem</span><h2 class="h2" id="c4">The barriers we’re <em>breaking.</em></h2></div>
<p class="txt">Healthcare is fundamental to human wellbeing, yet many people across Africa face barriers to accessing quality care. Patients struggle to find available medications, and hospitals are overwhelmed with non-urgent cases.</p>
<div class="barr">${barriers.map(([t, d], i) => `<article class="barrc"><div class="art art--barr">${S.barrierScenes[i]()}</div><div class="barrc__t"><span class="n">0${i + 1}</span><h3>${t}</h3><p>${d}</p></div></article>`).join('')}</div></section>

<section class="chap" id="solution" aria-labelledby="c5"><div class="chap-head" style="margin:0"><span class="chap-num">05 · Our solution</span><h2 class="h2" id="c5">One connected place for <em>care.</em></h2></div>
<p class="big">E-Vuze creates a unified digital ecosystem where patients find the pharmacy that has their medicine, and hospitals manage appointments and patient flow efficiently, saving time and improving outcomes.</p>
<p class="txt">We measure success not by downloads or revenue, but by the number of people whose healthcare experience we improve.</p><p><a class="link" href="products.html">See the product ${ic('arrow')}</a></p></section>

<section class="chap" id="values" aria-labelledby="c6"><div class="chap-head" style="margin:0"><span class="chap-num">06 · Our values</span><h2 class="h2" id="c6">What drives us.</h2></div>
<p class="txt">Every decision, every feature, every line of code is shaped by these four principles.</p>
<ul class="vals">${[['Impact-driven','Every decision is guided by the question: “Does this improve a patient’s life?” We measure success in real-world outcomes, not features shipped.'],['Innovation','We embrace cutting-edge technology, but only when it solves real problems. Technology is a tool; patients’ wellbeing is the goal.'],['Collaboration','We work closely with healthcare providers, patients, and stakeholders to co-create solutions that truly reflect the needs of the communities we serve.'],['Sustainability','We build systems designed to last and scale, creating long-term value for communities rather than short-lived interventions that fade when funding does.']].map(([t,d],i)=>`<li class="v"><div class="art art--val">${S.valueScenes[i]()}</div><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul></section>

<section class="chap" id="story" aria-labelledby="c7"><div class="chap-head" style="margin:0"><span class="chap-num">07 · Our story</span><h2 class="h2" id="c7">From a workflow to a <em>beta.</em></h2></div>
<ol class="tl">${story.map(([w, t, d], i) => `<li class="${i === story.length - 1 ? 'now' : ''}"><span class="when">${w}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></section>

<section class="chap chap--dark chap--ceo" id="ceo" aria-labelledby="c8"><span class="chap-num" id="c8">08 · From our Chief Executive Officer</span>
<blockquote class="quote"><p>I founded Ubwenge Lab because I saw firsthand how technology could transform lives, but I also saw how most tech solutions don’t address the real challenges people face daily.</p><p>We’re building systems that work for African contexts: systems that are intelligent, reliable, and designed to scale. E-Vuze is just the beginning of what we believe is possible when technology truly serves people’s needs.”</p></blockquote>
<div class="by"><span class="av" aria-hidden="true">DN</span><span><b>Daniel Gakumba Ntwali</b><span>Chief Executive Officer, Ubwenge Lab</span></span></div>
<!-- NEEDS DANIEL'S APPROVAL BEFORE LAUNCH: text is from the organisation's first website. -->
<span class="proto-flag" data-proto>Prototype note: awaiting Daniel’s approval</span></section>

<section class="chap chap--dark" id="decide" aria-labelledby="c9" style="background:var(--night)"><div class="chap-head" style="margin:0"><span class="chap-num">09 · How we decide</span><h2 class="h2" id="c9">Four questions, <em>in order.</em></h2></div>
<ol class="decide"><li><h3>Is it safe?</h3><p>If unsure, it waits.</p></li><li><h3>Can we check it?</h3><p>If not, we say so.</p></li><li><h3>Does it save a trip?</h3><p>If not, it is not first.</p></li><li><h3>Then we build it.</h3><p>In beta first.</p></li></ol></section>

<div class="tiles"><div class="tile">${ic('info')}<h3>Kigali, Rwanda</h3><p>Not yet approved by Rwanda MOH or Rwanda FDA.</p></div><a class="tile" href="team.html">${ic('users')}<h3>Meet the team</h3><p>Five people.</p></a><a class="tile" href="careers.html">${ic('arrow')}<h3>Careers</h3><p>No roles open yet.</p></a></div>
</div></div></div>`;
page({ file: 'about.html', title: 'About | Ubwenge Lab', desc: 'Ubwenge Lab is a lab built for smarter healthcare in Africa: a small team in Kigali building platforms that connect patients, pharmacies and hospitals.', body: { active: 'about.html', html: about } });

// ===================== PRODUCTS =====================
const portals = [
  ['patient', 'Patient', 'Beta', 'Find stock nearby, reserve, book, remember.', ['Search pharmacies by medicine and distance', 'Pickup or delivery orders', 'Visit booking and reminders'], 'w-patient', 'Patient portal dashboard: orders, nearby pharmacies on a map and a next appointment, with sample data'],
  ['pharmacy', 'Pharmacy', 'Staging', 'Keep stock right and serve orders.', ['Stock with reorder levels and prices', 'Order queue and prescriptions', 'Staff attendance and leave'], 'w-pharmacy', 'Pharmacy staff portal inventory table with stock bars and states, with sample data'],
  ['hospital', 'Hospital', 'Staging', 'Run the doctor’s day from one calendar.', ['Weekly and monthly doctor calendar', 'Consultations and patient list', 'Prescriptions and messages'], 'w-doctor', 'Doctor portal weekly calendar with scheduled in-person and online visits, with sample data'],
];
const frames = { home: 'Patient app home with a search bar, next appointment and an order ready for pickup', find: 'Search results for amoxicillin showing distance, stock and price at nearby pharmacies', branch: 'Pharmacy page with opening hours, map and an Order here button', delivery: 'Order screen to choose pickup at the pharmacy or delivery', doctors: 'List of doctors at a sample hospital with specialities', slots: 'Day and time slots for a visit, in Kigali time', video: 'Join your video visit screen with an audio-only option', reminder: 'Medicine reminder with a Mark as taken button' };
const steps = [['Find', 'See who has it in stock, and how far.', ['200 in stock', '0 km', '2,500 RWF'], ['home', 'find'], ''], ['Reserve or deliver', 'Pick it up, or have it brought.', ['Pickup: no fee', 'Delivery: about 2,000 RWF'], ['branch', 'delivery'], ''], ['See a doctor', 'Book a slot, or join by video.', ['09:00 Kigali time', 'Audio-only option'], ['doctors', 'slots', 'video'], 'Video: not proven in a real call'], ['Remember', 'Reminders for every dose.', ['8:00 AM and 8:00 PM', 'Taken or skipped'], ['reminder'], '']];
const prodSub = (cur) => `<nav class="subnav rv" aria-label="Products"><a href="products.html"${cur === 'p' ? ' aria-current="page"' : ''}>E-Vuze</a><a href="how-it-works.html"${cur === 'h' ? ' aria-current="page"' : ''}>How it works</a></nav>`;
const products = `
<section class="hero hero--prod" aria-labelledby="h1">${bg(15)}<div class="hero__in"><div class="copy">${prodSub('p')}
<h1 id="h1" data-split>E-Vuze. <em>Medicine and care,</em> in one place.</h1>
<p class="hero__sub rv">A patient app, a pharmacy portal and a hospital portal on one network. The patient app is in beta; everything runs on staging.</p>
<div class="acts rv"><a class="btn" href="${BETA}">Request beta ${ic('arrow')}</a></div>
<p class="note rv">Staging only. Nothing is in production yet.</p></div>
<div class="comp" aria-hidden="false"><figure class="web" style="margin:0"><div class="bar"><i></i><i></i><i></i></div><img src="assets/cap/w-patient.webp" width="1100" height="688" alt="E-Vuze patient portal dashboard with sample data" fetchpriority="high"></figure>
<figure class="ph" style="margin:0"><img src="assets/cap/m-home.webp" width="560" height="1213" alt="E-Vuze patient app home screen with sample data"></figure><span class="sample tag">Sample data</span></div></div></section>

${stageSec({ id: 'portals', eyebrow: '01 · The portals', title: 'Three portals, <em>one platform.</em>', items: portals.map(([id, name, st, line, bl, img]) => ({ key: id, name, pname: name + ' portal', tag: st === 'Beta' ? 'Patient app in beta' : 'Staging', beta: st === 'Beta', line, bl })), view: () => `<div class="pframe"><div class="bar"><i></i><i></i><i></i><span data-pname>Patient portal</span><em class="sample">Sample data</em></div><div class="stack">${portals.map(([id, , , , , img], k) => `<img class="pv${k === 0 ? ' on' : ''}" data-k="${id}" src="assets/cap/${img}.webp" width="1100" height="688" alt="" loading="lazy" decoding="async">`).join('')}</div></div>`, pane: (it, k) => `<div class="pframe"><div class="bar"><i></i><i></i><i></i><span>${it.pname}</span><em class="sample">Sample data</em></div><img src="assets/cap/${portals[k][5]}.webp" width="1100" height="688" alt="${portals[k][6]}" loading="lazy" decoding="async"></div>`, cta: `<a class="btn" href="${BETA}">Ask for beta access ${ic('arrow')}</a>` })}

<section class="sec fs dark2" id="app" aria-labelledby="ap-h"><div class="wrap">
<div class="chap-head"><span class="chap-num rv">02 · The patient app</span><h2 class="h2" id="ap-h" data-split>In your pocket, <em>screen by screen.</em></h2><p class="lede rv">Real screens from the beta. Sample data.</p></div>
<div class="app" data-app><div class="steps" role="tablist" aria-label="App steps" aria-orientation="vertical">${steps.map(([t, b], i) => `<button class="step" role="tab" type="button" aria-selected="${i === 0}" data-i="${i}" tabindex="${i === 0 ? 0 : -1}"><b><small>0${i + 1}</small>${t}</b><span>${b}</span></button>`).join('')}</div>
<div class="phone"><div class="scr">${Object.keys(frames).map((k, i) => `<img data-f="${k}" class="${i === 0 ? 'on' : ''}" src="assets/cap/m-${k}.webp" width="560" height="1213" alt="${frames[k]}" loading="lazy" decoding="async">`).join('')}</div></div>
<div class="app__info" aria-live="polite"><p class="cap" id="appcap">Find</p><div class="chips" id="appchips"></div><p class="lede" id="appnote" style="font-size:1rem"></p><div class="dots" role="tablist" aria-label="Screens" id="appdots"></div><span class="sample" style="justify-self:start">Sample data</span></div></div>
<script type="application/json" id="appdata">${JSON.stringify(steps.map(([t, b, ch, fr, note]) => ({ t, ch, fr, note })))}</script></div></section>

<section class="net dark" id="network" aria-labelledby="ne-h"><div class="wrap"><div class="net__head"><div><span class="chap-num">03 · The network</span><h2 class="h2" id="ne-h" data-split>One <em>network.</em></h2></div><p class="legend" aria-hidden="true"><span><i></i>Out: requests</span><span class="bk"><i></i>Back: answers</span></p></div></div>
<div class="nd" id="nd" role="img" aria-label="Diagram. The patient app sends requests to E-Vuze and gets answers back. E-Vuze does the same with pharmacies and hospitals. Admin verifies pharmacies and hospitals."></div>
<div class="wrap"><p class="net__alt">Every request goes out on one lane and the answer comes back on the other: search, reserve and book from the patient app; orders and stock with pharmacies; visits with hospitals; verification by admin.</p></div></section>

<section class="sec paper" aria-label="Next"><div class="wrap"><a class="bridge rv" href="how-it-works.html"><div class="quiet quiet--on" aria-hidden="true">${lines(51)}</div><div><span class="label" style="color:var(--mint)">How it works</span><h2>See how one request <em>travels.</em></h2></div><span class="go" aria-hidden="true">${ic('arrow')}</span></a></div></section>`;
page({ file: 'products.html', title: 'Products | Ubwenge Lab', desc: 'E-Vuze connects patients, pharmacies and hospitals in Rwanda. The patient app is in beta; pharmacy and hospital tools run on staging. Nothing is in production yet.', body: { active: 'products.html', html: products }, extraJs: ['net.js', 'products.js'] });

// ===================== HOW IT WORKS =====================
const cols = ['Setup', 'Find', 'Reserve', 'Collect', 'Book', 'Visit', 'Remember'];
const lanes = [['Patient', 'phone', { 1: 'Searches stock', 2: 'Reserves', 3: 'Picks up or receives', 4: 'Books a slot', 5: 'Joins the visit', 6: 'Gets reminders' }], ['Pharmacy', 'store', { 2: 'Reviews the order', 3: 'Hands over or sends out' }], ['Hospital', 'hosp', { 4: 'Confirms the slot', 5: 'Doctor sees the patient' }], ['Admin', 'shield', { 0: 'Verifies both sides' }]];
const flows = [['order', 'Request to delivery', [['Patient', 'Searches'], ['Patient', 'Picks a pharmacy'], ['Pharmacy', 'Reviews the order'], ['Pharmacy', 'Hands over or sends'], ['Patient', 'Receives it']]], ['visit', 'Appointment and video', [['Patient', 'Picks doctor and slot'], ['Hospital', 'Confirms the slot'], ['Patient', 'Gets a reminder'], ['Patient', 'Joins the room', 'Opens 15 minutes before'], ['Hospital', 'Doctor sees patient', 'Video not proven in a real call']]], ['remind', 'Reminders', [['Patient', 'Sets a reminder'], ['Phone', 'Alerts at the time', 'Not yet on real devices'], ['Patient', 'Taken or skipped'], ['E-Vuze', 'Keeps a private log', '12 months, then purged']]]];
const days = [['Setup', [['Admin', 'Verifies pharmacies and hospitals']]], ['Find', [['Patient', 'Searches stock by medicine and distance']]], ['Reserve', [['Patient', 'Reserves, for pickup or delivery'], ['Pharmacy', 'Reviews the order']]], ['Collect', [['Pharmacy', 'Hands over or sends it out'], ['Patient', 'Picks up or receives']]], ['Book', [['Patient', 'Books a doctor and a slot'], ['Hospital', 'Confirms the slot']]], ['Visit', [['Patient', 'Joins the visit'], ['Hospital', 'Doctor sees the patient']]], ['Remember', [['Patient', 'Gets a reminder, marks taken or skipped']]]];
const how = `${`<section class="hero hero--page hero--how">${bg(23)}<div class="hero__in"><div class="subnav rv" role="navigation" aria-label="Products"><a href="products.html">E-Vuze</a><a href="how-it-works.html" aria-current="page">How it works</a></div><h1 data-split>How E-Vuze <em>works.</em></h1><p class="hero__sub rv">One day, four sides, one platform.</p></div></section>`}
<section class="sec paper" aria-labelledby="j-h"><div class="quiet" aria-hidden="true">${lines(23)}</div><div class="wrap"><div class="chap-head"><span class="chap-num rv">01 · The journey</span><h2 class="h2" id="j-h" data-split>One <em>day.</em></h2><p class="lede rv">Seven moments, four sides, one platform.</p></div>
<ol class="days">${days.map(([t, rows], k) => `<li class="day rv" style="--d:${k % 4}"><span class="n" aria-hidden="true">0${k + 1}</span><h3>${t}</h3><ul>${rows.map(([w, a]) => `<li><b>${w}</b>${a}</li>`).join('')}</ul></li>`).join('')}</ol>
<p class="jr__note">Samples. Video visits are not proven in a real call.</p></div></section>
${stageSec({ id: 'flows', eyebrow: '02 · Three requests', title: 'Follow a <em>request.</em>', items: [{ key: 'order', name: 'Request to delivery', line: 'A medicine, from search to your hands.', bl: ['The patient searches nearby stock and picks a pharmacy', 'The pharmacy reviews the order and hands it over or sends it', 'The patient receives it'] }, { key: 'visit', name: 'Appointment and video', line: 'A doctor visit, in person or online.', bl: ['The patient picks a doctor and a slot; the hospital confirms', 'A reminder arrives before the visit', 'The video room opens 15 minutes before (not proven in a real call)'] }, { key: 'remind', name: 'Reminders', line: 'Every dose, remembered.', bl: ['The patient sets a reminder', 'The phone alerts at the time (not yet on real devices)', 'Taken or skipped goes to a private log, kept 12 months, then purged'] }], view: () => `<div class="flowcard">${flows.map(([id, t, st], k) => `<div class="pv${k === 0 ? ' on' : ''}" data-k="${id}"><p class="label">${t}</p><ol class="flow flow--v">${st.map((s, n) => `<li class="fl"><span class="dot">${n + 1}</span><span class="who">${s[0]}</span><b>${s[1]}</b>${s[2] ? `<p>${s[2]}</p>` : ''}</li>`).join('')}</ol></div>`).join('')}</div>`, pane: (it, k) => `<div class="flowcard"><ol class="flow flow--v">${flows[k][2].map((s, n) => `<li class="fl"><span class="dot">${n + 1}</span><span class="who">${s[0]}</span><b>${s[1]}</b>${s[2] ? `<p>${s[2]}</p>` : ''}</li>`).join('')}</ol></div>`, cta: `<a class="link hint" href="products.html">Back to the product ${ic('arrow')}</a>` })}
</section>`;
page({ file: 'how-it-works.html', title: 'How it works | E-Vuze | Ubwenge Lab', desc: 'One day across four sides: patient, pharmacy, hospital and admin, and how a request travels from search to delivery, visit and reminder.', body: { active: 'products.html', html: how } });

// ===================== TEAM =====================
const team = [['Daniel Gakumba Ntwali', 'Chief Executive Officer', 'DN', 'd.gakumban@alustudent.com', 'https://linkedin.com/in/daniel-ntwali-b39abb216', '#ffd89a', '#f6b36b'], ['Bwiza Annie Pierre', 'Chief Operating Officer', 'BP', 'a.bwiza1@alustudent.com', 'https://rw.linkedin.com/in/bwiza-annie-0457a131a', '#a9e0c6', '#5fbf98'], ['Samantha Umuhire Ineza', 'Chief Financial Officer', 'SU', 's.umuhirei@alustudent.com', 'https://www.linkedin.com/in/samantha-umuhire-ineza-083338356', '#f6c1a3', '#e8926a'], ['Robert Mitali Tony Niyonkuru', 'Chief Product Officer', 'RN', 'r.niyonkuru@alustudent.com', 'https://www.linkedin.com/in/robert-tony-mitali-niyonkuru-59036030b', '#cfe7a8', '#8fbf5f'], ['Butera Teta Nelly', 'Chief Technology Officer', 'BN', 't.nelly@alustudent.com', 'https://www.linkedin.com/in/teta-butera-nelly/', '#b8d8e8', '#6fa6c4']];
const teamPg = `${pageHero('team', 'The people behind <em>Ubwenge Lab.</em>', 'Five people, based in Kigali, building connected healthcare.', 31)}
<section class="sec fs paper" aria-label="Team members"><div class="wrap"><ul class="team">${team.map(([n, r, i, e, l, a, b], k) => `<li class="mem rv" style="--d:${k % 3}"><div class="tileav" style="--a:${a};--b:${b}" aria-hidden="true">${lines(k * 3 + 2)}<span>${i}</span></div><div><h2>${n}</h2><p class="role">${r}</p></div><div class="links"><a class="ib" href="mailto:${e}" aria-label="Email ${n}">${ic('mail')}</a><a class="ib" href="${l}" rel="noopener" aria-label="${n} on LinkedIn">${ic('in')}</a></div></li>`).join('')}
<li class="mem mem--join rv" style="--d:2"><div class="tileav" aria-hidden="true"><span>+</span></div><div><h2>Join us</h2><p class="role">No roles open yet</p><p style="margin-top:8px">We will post them first on Careers.</p></div><div class="links"><a class="ib" href="careers.html" aria-label="Careers" style="color:var(--dawn);box-shadow:inset 0 0 0 1px rgba(244,238,225,.3)">${ic('arrow')}</a></div></li></ul></div></section>`;
page({ file: 'team.html', title: 'Team | Ubwenge Lab', desc: 'The five people behind Ubwenge Lab and E-Vuze, based in Kigali, Rwanda.', body: { active: 'team.html', html: teamPg } });

// ===================== CONTACT =====================
const roles = [['Patient', 'phone', 'Find and reserve medicine'], ['Pharmacy', 'store', 'Manage stock and orders'], ['Hospital', 'hosp', 'Run visits and prescriptions'], ['Partner', 'users', 'Build together']];
const contact = `${pageHero('contact', 'Talk to <em>us.</em>', 'We reply by email. A person writes back.', 41)}
<section class="sec fs paper" aria-label="Contact"><div class="wrap contact"><div><h2 class="label rv">Email</h2><a class="mailbig rv" id="mail" href="mailto:${EMAIL}" style="margin-top:18px">${EMAIL}</a><p style="margin-top:22px" class="rv"><button class="copybtn" type="button" id="copybtn">${ic('copy')}<span>Copy address</span></button></p>
<ul class="good rv"><li>${ic('info')}Kigali, Rwanda</li><li>${ic('mail')}We reply by email</li><li>${ic('check')}English only, for now</li></ul></div>
<div><h2 class="label rv" style="margin-bottom:18px">Write to us as</h2><div class="roles">${roles.map(([r, i, d], k) => `<a class="role-card rv" style="--d:${k}" href="mailto:${EMAIL}?subject=${encodeURIComponent('Hello from a ' + r.toLowerCase())}">${ic(i)}<b>${r}</b><span>${d}</span></a>`).join('')}</div></div></div></section>`;
page({ file: 'contact.html', title: 'Contact | Ubwenge Lab', desc: 'Write to Ubwenge Lab in Kigali, Rwanda. We reply by email.', body: { active: 'contact.html', html: contact } });

// ===================== CAREERS / 404 =====================
page({ file: 'careers.html', title: 'Careers | Ubwenge Lab', desc: 'No roles are open at Ubwenge Lab yet. Write to us and we will tell you first when that changes.', body: { active: '', html: `${pageHero('careers', 'No roles open <em>yet.</em>', 'We will post them here first.', 51)}<section class="sec fs paper"><div class="quiet" aria-hidden="true">${lines(8)}</div><div class="wrap"><div class="empty empty--c rv">${ic('mail')}<h2 class="h2">Want to hear first?</h2><p class="lede">Write to us and say what you do.</p><a class="btn btn--ghost" style="--fg:var(--ink);box-shadow:inset 0 0 0 1.5px var(--ink)" href="mailto:${EMAIL}?subject=${encodeURIComponent('Careers at Ubwenge Lab')}">Write to us ${ic('arrow')}</a></div></div></section>` } });
page({ file: '404.html', title: 'Page not found | Ubwenge Lab', desc: 'This page does not exist.', body: { active: '', html: `${pageHero('careers', 'This page <em>wandered off.</em>', 'Head back home and try again.', 61)}<section class="sec paper"><div class="wrap"><a class="btn btn--ghost" style="--fg:var(--ink);box-shadow:inset 0 0 0 1.5px var(--ink)" href="index.html">Back to Home ${ic('arrow')}</a></div></section>` } });

// favicon svg + manifest
const favSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b3a30"/><stop offset="1" stop-color="#06201b"/></linearGradient><radialGradient id="s" cx=".5" cy="1" r=".8"><stop offset="0" stop-color="#f6b36b" stop-opacity=".9"/><stop offset="1" stop-color="#f6b36b" stop-opacity="0"/></radialGradient></defs><rect width="96" height="96" rx="24" fill="url(#g)"/><rect width="96" height="96" rx="24" fill="url(#s)"/><g transform="translate(24.2 16) scale(0.2977)"><path fill="#f4eee1" d="${U}"/></g></svg>`;
writeFileSync(join(OUT, 'favicon.svg'), favSvg);
writeFileSync(join(OUT, 'site.webmanifest'), JSON.stringify({ name: 'Ubwenge Lab', short_name: 'Ubwenge Lab', start_url: 'index.html', display: 'browser', background_color: '#06201b', theme_color: '#06201b', icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png' }] }, null, 1));
console.log('built');
