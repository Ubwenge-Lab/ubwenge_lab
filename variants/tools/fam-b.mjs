// Family B "Sheets": light-dominant. Bottom dock nav (magnetic), bento-grid home, sticky-stacked sheets on sub pages,
// signature interaction = draggable, tilting card stack in the hero. Extra face: Fraunces italic (same family, OFL).
import fs from 'node:fs';
import path from 'node:path';
import { root, SRC, ic, topo, write, emitShared, sprite, MARK } from './lib.mjs';
import { TEAM, ROADMAP, STEPS, FACTS, LANES, mailto, WEBAPP, REG, MAIL } from './content.mjs';

const OUT = path.join(root, 'variants/b');
const DOCK = [['index', 'Home', 'home'], ['products', 'Products', 'box'], ['how-it-works', 'How it works', 'route'], ['progress', 'Progress', 'clock'], ['team', 'Team', 'users'], ['about', 'About', 'info'], ['contact', 'Contact', 'mail']];
const btn = (t, h, c = '') => `<a class="btn ${c}" href="${h}">${t} ${ic('arrow')}</a>`;

function shell(file, title, cur, body, o = {}) {
  const dock = DOCK.map(([h, l, i]) => `<a class="dk" href="${h}.html"${h === cur ? ' aria-current="page"' : ''}>${ic(i)}<span class="dk__l">${l}</span></a>`).join('');
  return `<!doctype html><html lang="en" class="js" data-motion="on" data-fam="b"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · Ubwenge Lab</title><meta name="description" content="Ubwenge Lab builds E-Vuze, connecting patients, pharmacies and hospitals in Rwanda."><link rel="stylesheet" href="assets/diagrams.css"><link rel="stylesheet" href="assets/b.css"></head><body${o.cls ? ` class="${o.cls}"` : ''}>${sprite()}<a class="skip" href="#main">Skip to content</a>
<header class="top"><a class="top__brand" href="index.html" aria-label="Ubwenge Lab, home">${MARK.replace('<svg ', '<svg width="20" height="27" ')}<span>Ubwenge Lab</span></a><div class="top__r"><button class="pause" type="button" data-pause aria-pressed="false">${ic('pause')}<span class="pause__t">Pause motion</span></button><a class="btn btn--sm" href="${mailto()}">Request beta</a></div></header>
<main id="main">${body}</main>${o.nofoot ? '' : footer()}
<nav class="dock" aria-label="Primary" id="dock">${dock}</nav>
<script src="assets/vendor/gsap.min.js"></script><script src="assets/vendor/lenis.min.js"></script><script src="assets/diagrams.js"></script><script src="assets/aurora.js"></script><script src="assets/fx.js"></script><script src="assets/b.js"></script></body></html>`;
}
const footer = () => `<footer class="ftr"><p>${REG}</p><p class="ftr__l"><a href="careers.html">Careers</a><a href="${WEBAPP}/privacy" rel="noopener">Privacy (draft)</a><a href="${WEBAPP}/terms" rel="noopener">Terms (draft)</a></p><p class="ftr__f">Kigali, Rwanda · © 2027 Ubwenge Lab</p></footer>`;
const sheetHead = (label, h1, cap) => `<section class="ph"><span class="lab">${label}</span><h1>${h1}</h1><p>${cap}</p></section>`;

/* ---------------- heroes ---------------- */
const stackCards = [['search', 'Find', 'Nearby pharmacies with stock.'], ['bag', 'Reserve or deliver', 'Pick up, or have it brought.'], ['video', 'See a doctor', 'Book a visit, or join by video.'], ['bell', 'Remember', 'Reminders for doses and visits.']];
const hero1 = `<section class="h h1" data-hero aria-label="Hero 1: card stack"><div class="h__l"><p class="chip"><i></i>In beta</p><h1 class="hd">Find medicine.<br><em>Skip the walk.</em></h1><p class="cap">Patients, pharmacies and hospitals, connected.</p><div class="cta">${btn('Request beta', mailto(), '')}${btn('How it works', 'how-it-works.html', 'btn--ghost')}</div></div>
<div class="stk" id="stk" aria-roledescription="carousel" aria-label="The four steps. Drag a card away to see the next."><ol class="stk__l">${stackCards.map((c, i) => `<li class="stk__c" data-i="${i}"><span class="stk__n">0${i + 1}</span>${ic(c[0], 'ic ic--lg')}<h2>${c[1]}</h2><p>${c[2]}</p></li>`).join('')}</ol><div class="stk__ui"><button type="button" class="stk__b" id="stkn" aria-label="Next card">${ic('arrow')}</button><span class="stk__h">${ic('drag')}Drag</span></div></div></section>`;
const hero2 = `<section class="h h2" data-hero hidden aria-label="Hero 2: ticker"><p class="chip"><i></i>In beta</p><h1 class="hd hd--c">Find medicine.<br><em>Skip the walk.</em></h1><div class="tick" aria-hidden="true"><div class="tick__t">${Array(2).fill(['Find', 'Reserve', 'Deliver', 'Book', 'Remember'].map((w) => `<span>${w}</span><i></i>`).join('')).join('')}${Array(2).fill(['Find', 'Reserve', 'Deliver', 'Book', 'Remember'].map((w) => `<span>${w}</span><i></i>`).join('')).join('')}</div></div><div class="h2__f"><p class="cap">Patients, pharmacies and hospitals, connected.</p><div class="cta">${btn('Request beta', mailto())}${btn('How it works', 'how-it-works.html', 'btn--ghost')}</div></div></section>`;
const hero3 = `<section class="h h3" data-hero hidden aria-label="Hero 3: prescription slip"><div class="h__l"><p class="chip chip--d"><i></i>In beta</p><h1 class="hd hd--l">Find medicine.<br><em>Skip the walk.</em></h1><p class="cap cap--l">Patients, pharmacies and hospitals, connected.</p><div class="cta">${btn('Request beta', mailto(), 'btn--brass')}${btn('How it works', 'how-it-works.html', 'btn--line')}</div></div>
<div class="slip" aria-hidden="true"><span class="slip__s">Sample</span><div class="slip__q">${ic('search')}<b>Amoxicillin</b></div><ul><li style="--d:.5s"><b>Pharmacy A</b><i>In stock</i></li><li style="--d:.9s"><b>Pharmacy B</b><i>In stock</i></li><li style="--d:1.3s" class="x"><b>Pharmacy C</b><i>Out</i></li></ul><div class="slip__b" style="--d:1.8s">${ic('check')}Reserved</div></div></section>`;
const sw = `<div class="hsw" role="group" aria-label="Prototype control: hero variant"><span>Hero</span>${[1, 2, 3].map((n) => `<button type="button" data-h aria-pressed="${n === 1}" aria-label="Hero ${n}">${n}</button>`).join('')}</div>`;

/* ---------------- home (bento) ---------------- */
function home() {
  const av = TEAM.map((t) => `<span class="av" title="${t.name}">${t.ini}</span>`).join('');
  return `${sw}${hero1}${hero2}${hero3}
<section class="bento" aria-label="Overview">
<article class="tl tl--story" data-reveal><span class="lab">How it works</span><h2>Four steps.</h2><ol class="ststeps">${STEPS.map((s, i) => `<li><span class="ststeps__i">${ic(s[2])}</span><div><b>${s[0]}</b><span>${s[1]}</span></div><em>0${i + 1}</em></li>`).join('')}</ol><span class="smp">Sample screens</span></article>
<article class="tl tl--net" data-reveal><h2>One network.</h2><p>Every flow runs through one platform.</p><div data-dg="orbit" data-theme="dark"></div></article>
<article class="tl tl--prod" data-reveal data-spot><span class="tag">Beta</span><h3>E-Vuze</h3><p>Find medicine, book visits.</p><a class="lnk" href="products.html">Products ${ic('arrow')}</a><div class="soon">Next product, not announced.</div></article>
<article class="tl tl--rm" data-reveal data-spot><span class="lab">Progress</span><h3>Where we are.</h3><ul class="rmini"><li><i class="d d--done"></i>Built and tested<b>5</b></li><li><i class="d d--now"></i>In progress<b>4</b></li><li><i class="d d--next"></i>Coming next<b>5</b></li></ul><a class="lnk" href="progress.html">Full progress ${ic('arrow')}</a></article>
<article class="tl tl--team" data-reveal data-spot><span class="lab">Team</span><div class="avs">${av}</div><h3>Five people, based in Kigali.</h3><a class="lnk" href="team.html">Meet the team ${ic('arrow')}</a></article>
<article class="tl tl--talk" data-reveal>${topo(2, 18, 0.35, '#D8BC7E', 1200, 400, 'topo')}<div class="talk"><h2>Talk to us.</h2><a class="mail" href="${mailto()}" data-magnet="0.2">${MAIL}</a></div></article>
</section>`;
}

const pill = (t, cls = '') => `<span class="tag ${cls}">${t}</span>`;
const sheet = (i, inner, cls = '') => `<section class="sh ${cls}" style="--i:${i}"><div class="sh__in">${inner}</div></section>`;

function products() {
  return sheetHead('Products', 'One product, in beta.', 'E-Vuze runs on staging. Nothing is in production yet.') +
    sheet(1, `<div class="lead"><div><span class="tag">Beta</span><h2>E-Vuze</h2><p>Find medicine, reserve it, book visits, get reminders.</p><div class="cta">${btn('Request beta', mailto())}<a class="btn btn--ghost" href="${WEBAPP}" rel="noopener">Open the web app ${ic('arrow')}</a></div></div><ul class="surf"><li>Patient app ${pill('Beta')}</li><li>Pharmacy tools ${pill('Staging', 'tag--s')}</li><li>Hospital tools ${pill('Staging', 'tag--s')}</li><li>Admin console ${pill('Staging', 'tag--s')}</li></ul></div>`) +
    sheet(2, `<span class="lab">Under the hood</span><h2>Three layers.</h2><div data-dg="layers" data-theme="light" class="dsec"></div>`) +
    sheet(3, `<div class="trio"><div class="tl2"><span class="lab">Built for</span><p>Patients · Pharmacies · Hospitals</p><span class="smp">English only for now.</span></div><div class="tl2"><span class="lab">Where it lives</span><p>The product has its own site inside the web app.</p><a class="lnk" href="${WEBAPP}" rel="noopener">E-Vuze web app ${ic('arrow')}</a></div><div class="tl2 tl2--soon"><span class="lab">Later</span><p>Next product. Not announced.</p><p>Partner projects: write to us.</p></div></div>`, 'sh--tint');
}
function how() {
  return sheetHead('How it works', 'How E-Vuze works.', 'Four sides, one platform.') +
    sheet(1, `<span class="lab">A sample day</span><h2>From search to reminder.</h2><div data-dg="journey" data-theme="light" class="dsec"></div>`) +
    sheet(2, `<span class="lab">Follow a request</span><h2>Three flows.</h2><div class="flows"><div><h3>Request to delivery</h3><div data-dg="flow" data-kind="delivery" data-theme="light"></div></div><div><h3>Appointment and video</h3><div data-dg="flow" data-kind="visit" data-theme="light"></div></div><div><h3>Reminders</h3><div data-dg="flow" data-kind="remind" data-theme="light"></div></div></div>`, 'sh--tint') +
    sheet(3, `<span class="lab">Who does what</span><ul class="lanes4">${LANES.map((l) => `<li class="ln"><h3>${ic(l[1])}${l[0]}</h3><ul>${l[2].map((x) => `<li>${x}</li>`).join('')}</ul></li>`).join('')}</ul><p class="smp smp--b">Screens shown are samples. Video visits are not proven in a real call.</p>`);
}
function progress() {
  const col = (k, t, cls) => `<div class="rc ${cls}"><h3><i class="d d--${k}"></i>${t}<b>${ROADMAP[k].length}</b></h3>${ROADMAP[k].map(([a, b]) => `<p><b>${a}</b>${b ? `<span>${b}</span>` : ''}</p>`).join('')}</div>`;
  return sheetHead('Progress', 'What is built, and what is next.', 'All of it is on staging. Updated 1 January 2027.') +
    sheet(1, `<div data-dg="roadmap" data-theme="light" class="dsec"></div>`) +
    sheet(2, `<div class="rm3">${col('done', 'Built and tested', 'rc--done')}${col('now', 'In progress', '')}${col('next', 'Coming next', '')}</div>`, 'sh--tint') +
    sheet(3, `<ul class="facts">${FACTS.map((f) => `<li><b>${f[0]}</b><span>${f[1]}</span></li>`).join('')}</ul>`);
}
function team() {
  return sheetHead('Team', 'The people behind it.', 'Five people, based in Kigali.') +
    sheet(1, `<ul class="tg">${TEAM.map((t) => `<li class="tc" data-spot><span class="mono">${t.ini}</span><h3>${t.name}</h3><p>${t.role}</p><div class="tc__l"><a href="mailto:${t.email}" aria-label="Email ${t.name}">${ic('mail')}</a><a href="${t.li}" rel="noopener" aria-label="${t.name} on LinkedIn">${ic('in')}</a></div></li>`).join('')}<li class="tc tc--join"><span class="mono">+</span><h3>Join us</h3><p>No roles open yet.</p><div class="tc__l"><a href="careers.html" aria-label="Careers">${ic('arrow')}</a></div></li></ul>`);
}
function about() {
  return sheetHead('About', 'Built in Kigali.', 'Making care easier to reach.') +
    sheet(1, `<p class="mission">We build tools that connect patients, pharmacies and hospitals.</p><div data-dg="rings" data-theme="light" class="dsec dsec--plain"></div>`) +
    sheet(2, `<div class="where">${topo(3, 18, 0.35, '#D8BC7E', 1200, 400, 'topo')}<div><span class="lab lab--l">Where we work</span><h2>Kigali, Rwanda</h2><p>${REG}</p></div></div><div class="cta">${btn('Meet the team', 'team.html', 'btn--ghost')}${btn('Careers', 'careers.html', 'btn--ghost')}</div>`, 'sh--tint');
}
function careers() {
  return sheetHead('Careers', 'No roles open yet.', 'We will post them here first.') +
    sheet(1, `<div class="empty"><h2>Want to hear first?</h2><p>Write to us and say what you do.</p>${btn('Write to us', mailto('Careers at Ubwenge Lab'))}</div><ul class="trio3"><li>Kigali</li><li>Small team</li><li>English</li></ul>`);
}
function contact() {
  return `<section class="ct">${topo(4, 20, 0.3, '#D8BC7E', 1200, 700, 'topo')}<div class="ct__in"><span class="lab lab--l">Contact</span><h1>Talk to us.</h1><p>We reply by email.</p><a class="mail" href="${mailto()}" data-magnet="0.2">${MAIL}</a><div class="pills"><span>Request beta as</span>${['Patient', 'Pharmacy', 'Hospital', 'Partner'].map((p) => `<a href="${mailto('Beta request: ' + p)}">${p}</a>`).join('')}</div><ul class="kv"><li>Kigali, Rwanda</li><li>We reply by email</li><li>English only, for now</li></ul></div></section>`;
}
const e404 = () => `<section class="e4"><p class="e4__n" aria-hidden="true">404</p><h1>Lost the way.</h1><p>That page does not exist.</p><div class="cta">${btn('Go home', 'index.html')}${btn('See products', 'products.html', 'btn--ghost')}</div></section>`;

export function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  emitShared(path.join(OUT, 'assets'), true);
  fs.copyFileSync(path.join(SRC, 'b/b.css'), path.join(OUT, 'assets/b.css'));
  fs.copyFileSync(path.join(SRC, 'b/b.js'), path.join(OUT, 'assets/b.js'));
  const P = [['index', 'Home', 'index', home(), {}], ['products', 'Products', 'products', products(), {}], ['how-it-works', 'How it works', 'how-it-works', how(), {}], ['progress', 'Progress', 'progress', progress(), {}], ['team', 'Team', 'team', team(), {}], ['about', 'About', 'about', about(), {}], ['careers', 'Careers', 'about', careers(), {}], ['contact', 'Contact', 'contact', contact(), { nofoot: false }], ['404', 'Not found', '', e404(), {}]];
  for (const [f, t, cur, body, o] of P) write(path.join(OUT, f + '.html'), shell(f, t, cur, body, o));
}
