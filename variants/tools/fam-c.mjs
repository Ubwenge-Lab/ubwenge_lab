// Family C "Route": dark-dominant. Full-screen staggered menu, chaptered horizontal home (pinned), scroll-driven Rwanda route map,
// split-screen sticky-title sub pages. Extra face: JetBrains Mono (OFL) for labels and indices.
import fs from 'node:fs';
import path from 'node:path';
import { root, SRC, ic, topo, write, emitShared, sprite, MARK } from './lib.mjs';
import { TEAM, ROADMAP, STEPS, FACTS, LANES, NAV, mailto, WEBAPP, REG, MAIL } from './content.mjs';

const OUT = path.join(root, 'variants/c');
const btn = (t, h, c = '') => `<a class="btn ${c}" href="${h}">${t} ${ic('arrow')}</a>`;

function shell(title, cur, body, o = {}) {
  const links = [['index', 'Home'], ...NAV].map(([h, l], i) => `<li style="--i:${i}"><a href="${h}.html"${h === cur ? ' aria-current="page"' : ''}><em>0${i + 1}</em><span>${l}</span></a></li>`).join('');
  return `<!doctype html><html lang="en" class="js" data-motion="on" data-fam="c"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · Ubwenge Lab</title><meta name="description" content="Ubwenge Lab builds E-Vuze, connecting patients, pharmacies and hospitals in Rwanda."><link rel="stylesheet" href="assets/diagrams.css"><link rel="stylesheet" href="assets/c.css"></head><body>${sprite()}<a class="skip" href="#main">Skip to content</a>
<header class="top"><a class="top__brand" href="index.html" aria-label="Ubwenge Lab, home">${MARK.replace('<svg ', '<svg width="20" height="27" ')}<span>Ubwenge Lab</span></a><div class="top__r"><button class="pause" type="button" data-pause aria-pressed="false">${ic('pause')}<span class="pause__t">Pause motion</span></button><button class="mbtn" type="button" id="mbtn" aria-expanded="false" aria-controls="menu"><span class="mbtn__t">Menu</span><i></i><i></i></button></div></header>
<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden><div class="menu__l"><ol>${links}</ol></div><div class="menu__r">${topo(5, 20, 0.35, '#D8BC7E', 800, 900, 'topo')}<div class="menu__c"><span class="mono">Contact</span><a class="menu__m" href="${mailto()}">${MAIL}</a>${btn('Request beta', mailto(), 'btn--brass')}<p class="mono">${REG}</p></div></div></div>
<main id="main" class="${o.cls || ''}">${body}</main>${o.nofoot ? '' : footer()}
<script src="assets/vendor/gsap.min.js"></script><script src="assets/vendor/ScrollTrigger.min.js"></script><script src="assets/vendor/lenis.min.js"></script><script src="assets/diagrams.js"></script><script src="assets/aurora.js"></script><script src="assets/fx.js"></script><script src="assets/c.js"></script></body></html>`;
}
const footer = () => `<footer class="ftr"><span class="mono">${REG}</span><span class="ftr__l"><a href="careers.html">Careers</a><a href="${WEBAPP}/privacy" rel="noopener">Privacy (draft)</a><a href="${WEBAPP}/terms" rel="noopener">Terms (draft)</a></span><span class="mono">Kigali, Rwanda · © 2027 Ubwenge Lab</span></footer>`;
const sw = `<div class="hsw" role="group" aria-label="Prototype control: hero variant"><span>Hero</span>${[1, 2, 3].map((n) => `<button type="button" data-h aria-pressed="${n === 1}" aria-label="Hero ${n}">${n}</button>`).join('')}</div>`;

const hero1 = `<section class="hr hr1" id="c-hero" data-hero aria-label="Hero 1: route map"><div class="hr__l"><p class="chip"><i></i>In beta</p><h1 class="hd">Find medicine.<br><em>Skip the walk.</em></h1><p class="cap">Patients, pharmacies and hospitals, connected.</p><div class="cta">${btn('Request beta', mailto(), 'btn--brass')}${btn('How it works', 'how-it-works.html', 'btn--line')}</div></div><div class="hr__map" data-dg="route" data-theme="dark"></div></section>`;
const hero2 = `<section class="hr hr2" data-hero hidden data-fx="aurora" data-aurora='{"stops":["#0F2A22","#D8BC7E","#1F5D4C"],"height":0.6,"glow":0.6,"speed":0.45,"brightness":1}' aria-label="Hero 2: aurora"><div class="fx-slot" aria-hidden="true"></div><div class="hr2__in"><p class="chip"><i></i>In beta</p><h1 class="hd hd--c">Find medicine.<br><em>Skip the walk.</em></h1><p class="cap cap--c">Patients, pharmacies and hospitals, connected.</p><div class="cta cta--c">${btn('Request beta', mailto(), 'btn--brass" data-magnet="0.3')}${btn('How it works', 'how-it-works.html', 'btn--line')}</div></div></section>`;
const hero3 = `<section class="hr hr3" data-hero hidden aria-label="Hero 3: split screen"><div class="hr3__d"><p class="chip"><i></i>In beta</p><h1 class="hd">Find medicine.<br><em>Skip the walk.</em></h1><p class="cap">Patients, pharmacies and hospitals, connected.</p><div class="cta">${btn('Request beta', mailto(), 'btn--brass')}${btn('How it works', 'how-it-works.html', 'btn--line')}</div></div><div class="hr3__l"><span class="mono">A sample day</span><div data-dg="journey" data-theme="light"></div></div></section>`;

function home() {
  const steps = STEPS.map((s, i) => `<article class="stp"><span class="mono">0${i + 1}</span>${ic(s[2], 'ic ic--xl')}<h3>${s[0]}</h3><p>${s[1]}</p></article>`).join('');
  const av = TEAM.map((t) => `<span class="av" title="${t.name}">${t.ini}</span>`).join('');
  return `${sw}${hero1}${hero2}${hero3}
<div class="hz" id="hz"><nav class="rail" aria-label="Chapters"><button type="button" data-go="0"><span>Steps</span></button><button type="button" data-go="1"><span>Network</span></button><button type="button" data-go="2"><span>Progress</span></button><button type="button" data-go="3"><span>Talk</span></button></nav>
<div class="hz__t" id="hzt">
<section class="pn pn--steps" id="c-steps" aria-label="Four steps"><div class="pn__h"><span class="mono">Chapter 01</span><h2>Four steps.</h2><span class="smp">Sample screens</span></div><div class="stps">${steps}</div></section>
<section class="pn pn--net" id="c-net" aria-label="One network"><div class="pn__h"><span class="mono">Chapter 02</span><h2>One network.</h2><p>Every flow runs through one platform.</p></div><div class="pn__map" data-dg="route" data-theme="dark" id="hmap"></div></section>
<section class="pn pn--prog" id="c-prog" aria-label="Progress"><div class="pn__h"><span class="mono">Chapter 03</span><h2>Where we are.</h2></div><div class="cnt"><a class="cnt__i" href="progress.html" data-spot><b>5</b><span>Built and tested</span></a><a class="cnt__i" href="progress.html" data-spot><b>4</b><span>In progress</span></a><a class="cnt__i" href="progress.html" data-spot><b>5</b><span>Coming next</span></a></div><a class="prodl" href="products.html" data-spot><span class="tag">Beta</span><b>E-Vuze</b><span class="soon">Next product, not announced.</span>${ic('arrow')}</a></section>
<section class="pn pn--talk" id="c-talk" aria-label="Team and contact">${topo(6, 22, 0.32, '#D8BC7E', 1200, 700, 'topo')}<div class="pn__h"><span class="mono">Chapter 04</span><h2>Talk to us.</h2><a class="mail" href="${mailto()}" data-magnet="0.2">${MAIL}</a></div><a class="tm" href="team.html"><span class="avs">${av}</span><span>Five people, based in Kigali. Meet the team ${ic('arrow')}</span></a></section>
</div><div class="hz__bar" aria-hidden="true"><i id="hzb"></i></div></div>`;
}

const sp = (label, h1, cap, right, extra = '') => `<div class="sp"><aside class="sp__l"><div class="sp__s"><span class="mono">${label}</span><h1>${h1}</h1><p>${cap}</p>${extra}</div></aside><div class="sp__r">${right}</div></div>`;
const blk = (inner, cls = '') => `<section class="bk ${cls}" data-reveal>${inner}</section>`;

const products = () => sp('Products', 'One product, in beta.', 'E-Vuze runs on staging. Nothing is in production yet.',
  blk(`<span class="tag">Beta</span><h2>E-Vuze</h2><p>Find medicine, reserve it, book visits, get reminders.</p><ul class="surf"><li>Patient app<span class="tag">Beta</span></li><li>Pharmacy tools<span class="tag tag--s">Staging</span></li><li>Hospital tools<span class="tag tag--s">Staging</span></li><li>Admin console<span class="tag tag--s">Staging</span></li></ul><div class="cta">${btn('Request beta', mailto(), 'btn--brass')}<a class="btn btn--line" href="${WEBAPP}" rel="noopener">Open the web app ${ic('arrow')}</a></div>`, 'bk--lead') +
  blk(`<span class="mono">Under the hood</span><div data-dg="layers" data-theme="dark"></div>`) +
  blk(`<span class="mono">Built for</span><p>Patients · Pharmacies · Hospitals</p><span class="smp">English only for now.</span><a class="lnk" href="${WEBAPP}" rel="noopener">E-Vuze web app ${ic('arrow')}</a>`) +
  blk(`<span class="mono">Later</span><p>Next product. Not announced.</p><p>Partner projects: write to us.</p>`, 'bk--dash'));
const how = () => sp('How it works', 'How E-Vuze works.', 'Four sides, one platform.',
  blk(`<span class="mono">A sample day</span><div data-dg="journey" data-theme="dark"></div>`) +
  blk(`<span class="mono">Request to delivery</span><div data-dg="flow" data-kind="delivery" data-theme="dark"></div>`) +
  blk(`<span class="mono">Appointment and video</span><div data-dg="flow" data-kind="visit" data-theme="dark"></div>`) +
  blk(`<span class="mono">Reminders</span><div data-dg="flow" data-kind="remind" data-theme="dark"></div>`) +
  blk(`<ul class="lanes4">${LANES.map((l) => `<li><h3>${ic(l[1])}${l[0]}</h3><ul>${l[2].map((x) => `<li>${x}</li>`).join('')}</ul></li>`).join('')}</ul><p class="smp smp--b">Screens shown are samples. Video visits are not proven in a real call.</p>`));
const progress = () => {
  const col = (k, t) => `<div class="rc"><h3><i class="d d--${k}"></i>${t}<b>${ROADMAP[k].length}</b></h3>${ROADMAP[k].map(([a, b]) => `<p><b>${a}</b>${b ? `<span>${b}</span>` : ''}</p>`).join('')}</div>`;
  return sp('Progress', 'What is built, and what is next.', 'All of it is on staging. Updated 1 January 2027.',
    blk(`<div data-dg="roadmap" data-theme="dark"></div>`) + blk(`<div class="rm3">${col('done', 'Built and tested')}${col('now', 'In progress')}${col('next', 'Coming next')}</div>`),
    `<ul class="facts">${FACTS.map((f) => `<li><b>${f[0]}</b><span>${f[1]}</span></li>`).join('')}</ul>`);
};
const team = () => sp('Team', 'The people behind it.', 'Five people, based in Kigali.',
  `<ul class="dir">${TEAM.map((t, i) => `<li class="dir__r" data-reveal data-spot><em class="mono">0${i + 1}</em><span class="mono2">${t.ini}</span><div><h3>${t.name}</h3><p>${t.role}</p></div><div class="dir__l"><a href="mailto:${t.email}" aria-label="Email ${t.name}">${ic('mail')}</a><a href="${t.li}" rel="noopener" aria-label="${t.name} on LinkedIn">${ic('in')}</a></div></li>`).join('')}<li class="dir__r dir__r--j" data-reveal><em class="mono">+</em><span class="mono2">+</span><div><h3>Join us</h3><p>No roles open yet.</p></div><div class="dir__l"><a href="careers.html" aria-label="Careers">${ic('arrow')}</a></div></li></ul>`);
const about = () => sp('About', 'Built in Kigali.', 'Making care easier to reach.',
  blk(`<p class="mission">We build tools that connect patients, pharmacies and hospitals.</p>`) + blk(`<div data-dg="rings" data-theme="dark"></div>`) +
  blk(`${topo(3, 18, 0.35, '#D8BC7E', 1200, 400, 'topo')}<span class="mono">Where we work</span><h2>Kigali, Rwanda</h2><p>${REG}</p>`, 'bk--topo') + `<div class="cta">${btn('Meet the team', 'team.html', 'btn--line')}${btn('Careers', 'careers.html', 'btn--line')}</div>`);
const careers = () => sp('Careers', 'No roles open yet.', 'We will post them here first.',
  blk(`<h2>Want to hear first?</h2><p>Write to us and say what you do.</p>${btn('Write to us', mailto('Careers at Ubwenge Lab'), 'btn--brass')}`, 'bk--dash') + `<ul class="trio3"><li>Kigali</li><li>Small team</li><li>English</li></ul>`);
const contact = () => `<section class="ct">${topo(4, 20, 0.3, '#D8BC7E', 1200, 700, 'topo')}<div class="ct__in"><span class="mono">Contact</span><h1>Talk to us.</h1><p>We reply by email.</p><a class="mail" href="${mailto()}" data-magnet="0.2">${MAIL}</a><div class="pills"><span class="mono">Request beta as</span>${['Patient', 'Pharmacy', 'Hospital', 'Partner'].map((p) => `<a href="${mailto('Beta request: ' + p)}">${p}</a>`).join('')}</div><ul class="kv"><li>Kigali, Rwanda</li><li>We reply by email</li><li>English only, for now</li></ul></div></section>`;
const e404 = () => `<section class="e4"><p class="e4__n" aria-hidden="true">404</p><h1>Lost the way.</h1><p>That page does not exist.</p><div class="cta">${btn('Go home', 'index.html', 'btn--brass')}${btn('See products', 'products.html', 'btn--line')}</div></section>`;

export function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  emitShared(path.join(OUT, 'assets'), true);
  fs.copyFileSync(path.join(SRC, 'c/c.css'), path.join(OUT, 'assets/c.css'));
  fs.copyFileSync(path.join(SRC, 'c/c.js'), path.join(OUT, 'assets/c.js'));
  const P = [['index', 'Home', 'index', home(), { cls: 'is-home' }], ['products', 'Products', 'products', products()], ['how-it-works', 'How it works', 'how-it-works', how()], ['progress', 'Progress', 'progress', progress()], ['team', 'Team', 'team', team()], ['about', 'About', 'about', about()], ['careers', 'Careers', 'about', careers()], ['contact', 'Contact', 'contact', contact()], ['404', 'Not found', '', e404(), { nofoot: false }]];
  for (const [f, t, cur, body, o] of P) write(path.join(OUT, f + '.html'), shell(t, cur, body, o || {}));
}
