// Generates static HTML mocks for org site v4 (phase 1). Run: node mocks/build.mjs  (needs dist/ from a v3 build)
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dist = fs.readFileSync(path.join(root, 'dist/index.html'), 'utf8');
const sprite = dist.match(/<svg width="0" height="0".*?<\/svg>/s)[0];
const brand = dist.match(/<a class="hdr__brand".*?<\/a>/s)[0].replace('href="/"', 'href="index.html"');
const mark = brand.match(/<svg.*?<\/svg>/s)[0];
let story = dist.match(/<section[^>]*id="story".*?<\/section>/s)[0];
let net = dist.match(/<section[^>]*id="network".*?<\/section>/s)[0];
// mock state of the pinned story: step 2, not pinned; payment wording removed from the phone screen (Home says nothing about payments)
story = story.replace('class="story"', 'class="story is-mock"').replace('data-step="1"', 'data-step="2"')
  .replace('class="scr scr--2"', 'class="scr scr--2 is-act"').replace('class="story__g is-on" data-g="1"', 'class="story__g" data-g="1"').replace('class="story__g" data-g="2"', 'class="story__g is-on" data-g="2"')
  .replace('>Cash<', '>Today<').replace('Pay cash on pickup or delivery.', 'Pick up, or have it brought.')
  .replace('See which pharmacies have it.', 'Nearby pharmacies with stock.').replace('Book a visit, or join by video.', 'Book a visit, or join by video.')
  .replace(/Reminders for doses and visits\./, 'Reminders for doses and visits.');
story = story.replace('Pay cash on pickup or delivery.', 'Pick up, or have it brought.');
net = net.replace('class="net"', 'class="net is-mock"').replace('data-dstep="0"', 'data-dstep="5" data-live');

const NAV = [['products', 'Products'], ['how-it-works', 'How it works'], ['progress', 'Progress'], ['team', 'Team'], ['about', 'About'], ['contact', 'Contact']];
const MAIL = 'mailto:tonyquano98@gmail.com';
const ic = (id, cls = 'ic') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
const fontPre = '';
const head = (t, extra = '') => `<!doctype html><html lang="en" class="js" data-motion="on"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t} (mock) · Ubwenge Lab</title><link rel="stylesheet" href="assets/v3.css"><link rel="stylesheet" href="assets/mocks.css">${extra}</head>`;
const header = (cur) => `<a class="skip" href="#main">Skip to content</a><header class="hdr" id="hdr">${brand}
<nav class="hdr__nav" aria-label="Primary">${NAV.map(([h, l]) => `<a href="${h}.html"${h === cur ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
<div class="hdr__tools"><button class="pause" type="button">${ic('i-pause')}<span>Pause motion</span></button><a class="btn btn--sm hdr__cta" href="${MAIL}">Request beta</a><button class="hdr__menu" type="button">Menu</button></div></header>`;
const footer = () => `<footer class="ftr"><div class="ftr__in"><a class="ftr__brand" href="index.html">${mark.replace('width="22" height="30"', 'width="26" height="34"')}<span>Ubwenge Lab</span></a>
<p class="ftr__line">Working towards Rwanda MOH and Rwanda FDA alignment.</p>
<ul class="ftr__links"><li><a href="products.html">Products</a></li><li><a href="how-it-works.html">How it works</a></li><li><a href="progress.html">Progress</a></li><li><a href="team.html">Team</a></li><li><a href="about.html">About</a></li><li><a href="careers.html">Careers</a></li><li><a href="contact.html">Contact</a></li><li><a href="#">Privacy (draft)</a></li><li><a href="#">Terms (draft)</a></li></ul>
<p class="ftr__fine">Kigali, Rwanda · © 2027 Ubwenge Lab</p></div></footer>`;
const page = (file, title, cur, body, opts = {}) => {
  fs.writeFileSync(path.join(root, 'mocks', file), `${head(title)}<body>${sprite}${header(cur)}<main id="main">${body}</main>${opts.nofooter ? '' : footer()}<div class="mock-note">Mock · ${title}</div></body></html>`);
};

/* contour lines (Kigali hills feel): deterministic, brass hairlines */
function topo(seed = 1, n = 16, op = 0.28) {
  let s = '';
  const W = 1200, H = 500;
  for (let i = 0; i < n; i++) {
    const r = 40 + i * 34, pts = [];
    for (let a = 0; a <= 64; a++) {
      const t = (a / 64) * Math.PI * 2;
      const k = 1 + 0.18 * Math.sin(3 * t + seed + i * 0.22) + 0.1 * Math.sin(5 * t + seed * 2 - i * 0.15) + 0.05 * Math.sin(9 * t + i * 0.4);
      pts.push([W * (0.3 + seed * 0.05) + Math.cos(t) * r * 1.9 * k, H * 0.7 + Math.sin(t) * r * 0.8 * k]);
    }
    s += `<path d="M${pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L')}Z" fill="none" stroke="#D8BC7E" stroke-opacity="${(op * (1 - i / (n * 1.25))).toFixed(3)}" stroke-width="1"/>`;
  }
  return `<svg class="topo" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
}

const btnMail = (t, s = 'E-Vuze beta access request', cls = 'btn') => `<a class="${cls}" href="${MAIL}?subject=${encodeURIComponent(s)}">${t} ${ic('i-arrow')}</a>`;
const heroSub = (label, h1, cap) => `<section class="pg-hero"><div class="pg-hero__in"><span class="label" style="color:var(--brass-lt)">${label}</span><h1>${h1}</h1><p class="pg-hero__cap">${cap}</p></div></section>`;
const roadmapData = {
  done: ['Medicine search', 'Reserve, pickup or delivery', 'Pharmacy and hospital verification', 'Visit booking', 'Hospital consent codes'],
  now: ['Patient app in beta', 'Video visits', 'Phone alerts on real devices', 'French and Kinyarwanda review'],
  next: ['Pharmacy pilot', 'Doctor and pharmacist apps', 'Rwanda MOH and FDA alignment', 'Email to real users'],
};

/* =========================== HOME =========================== */
const homeRm = `<div class="rm3"><div class="rcol rcol--done"><div class="rcol__h"><i class="rcol__dot"></i><h3>Built and tested</h3></div>${['Medicine search', 'Reserve or delivery', 'Pharmacy verification'].map((x) => `<div class="ritem ritem--sm"><b>${x}</b></div>`).join('')}</div>
<div class="rcol rcol--now"><div class="rcol__h"><i class="rcol__dot"></i><h3>In progress</h3></div>${['Patient app beta', 'Video visits', 'Phone alerts'].map((x) => `<div class="ritem ritem--sm"><b>${x}</b></div>`).join('')}</div>
<div class="rcol rcol--next"><div class="rcol__h"><i class="rcol__dot"></i><h3>Coming next</h3></div>${['Pharmacy pilot', 'Doctor apps', 'Regulator alignment'].map((x) => `<div class="ritem ritem--sm"><b>${x}</b></div>`).join('')}</div></div>`;
page('index.html', 'Home', '', `
<section class="hero" id="hero"><div class="hero__fx" aria-hidden="true"><i class="hero__beam"></i></div>
<div class="hero__body"><p class="hero__chip">In beta</p>
<h1 class="hero__h"><span class="hl">Find medicine.</span><span class="hl hl--brass">Skip the walk.</span></h1>
<div class="hero__foot"><p class="hero__cap">Patients, pharmacies and hospitals, connected.</p><div class="hero__cta">${btnMail('Request beta', 'E-Vuze beta access request', 'btn btn--brass')}<a class="btn btn--line" href="how-it-works.html">How it works ${ic('i-arrow')}</a></div></div></div></section>
${story}${net}
<section class="sec home-after-net" id="products"><div class="sec__in">
<div class="sec__head"><span class="label">Products</span><h2 class="h2">One product, in beta.</h2></div>
<div class="prod"><article class="pcard pcard--lead"><div class="pcard__top"><span class="tag" style="background:rgba(216,188,126,.14);color:var(--brass-lt);border-color:rgba(216,188,126,.4)">Beta</span></div><h3>E-Vuze</h3><p>Healthcare access for Rwanda.</p><div class="link-row"><a class="btn btn--brass btn--sm" href="products.html">See E-Vuze ${ic('i-arrow')}</a></div></article>
<article class="pcard pcard--soon"><h3>Next product</h3><p>Not announced.</p></article></div></div></section>
<section class="sec sec--tint" id="roadmap"><div class="sec__in"><div class="sec__head"><span class="label">Roadmap</span><h2 class="h2">Where we are.</h2></div>${homeRm}<div><a class="linkarrow" href="progress.html">Full progress ${ic('i-arrow')}</a></div></div></section>
<section class="sec" id="who"><div class="sec__in"><div class="sec__head"><span class="label">Who we are</span><p class="mission">A small team in Kigali.</p></div><div><a class="linkarrow" href="team.html">Meet the team ${ic('i-arrow')}</a></div></div></section>
<section class="contact calm" id="contact"><div class="contact__fx" style="display:none"></div>${topo(1, 18, 0.3)}<div class="contact__in"><h2 class="h1">Talk to us.</h2>${btnMail('Write to us', 'Hello from the Ubwenge Lab website', 'btn btn--brass btn--lg')}</div></section>`);

/* =========================== PRODUCTS =========================== */
const surf = [['i-phone', 'Patient app', 'Beta'], ['i-pharm', 'Pharmacy tools', 'Staging'], ['i-hosp', 'Hospital tools', 'Staging'], ['i-shield', 'Admin console', 'Staging']];
page('products.html', 'Products', 'products', `${heroSub('Products', 'One product, in beta.', 'E-Vuze runs on staging. Nothing is in production yet.')}
<section class="pg-sheet"><div class="pg-in">
<div class="prod"><article class="pcard pcard--lead"><div class="pcard__top"><span class="chip chip--dark">Patient app in beta</span></div><h3 style="font-size:2.25rem">E-Vuze</h3><p>Find medicine, reserve it, book visits, get reminders.</p>
<ul class="surf">${surf.map(([i, n, s]) => `<li>${ic(i)}<b>${n}</b><small>${s}</small></li>`).join('')}</ul>
<div class="link-row">${btnMail('Request beta', 'E-Vuze beta access request', 'btn btn--brass btn--sm')}<a class="btn btn--line btn--sm" href="#">Open the web app ${ic('i-arrow')}</a></div></article>
<div class="pcards"><article class="pcard"><span class="label">Built for</span><ul class="miniflow"><li>Patients</li><li>Pharmacies</li><li>Hospitals</li></ul><p>English only for now.</p></article>
<article class="pcard"><span class="label">Where it lives</span><p>The product has its own site inside the web app.</p><a class="linkarrow" href="#">E-Vuze web app ${ic('i-arrow')}</a></article></div></div>
<div class="sec__head" style="margin-top:8px"><span class="label">Later</span></div>
<div class="pcards pcards--2"><article class="pcard pcard--soon"><span class="chip chip--off">Coming soon</span><h3>Next product</h3><p>Not announced.</p></article><article class="pcard pcard--soon"><span class="chip chip--off">Coming soon</span><h3>Partner projects</h3><p>Write to us if you want to build together.</p></article></div>
</div></section>`);

/* =========================== HOW IT WORKS =========================== */
const flow = [['i-search', 'Find', 'Search nearby pharmacies.'], ['i-bag', 'Reserve or deliver', 'Pickup or delivery.'], ['i-video', 'See a doctor', 'Book, or join by video.'], ['i-bell', 'Remember', 'Dose and visit reminders.']];
const lanes = [['i-phone', 'Patient', ['Search stock', 'Order', 'Book a visit', 'Get reminders']], ['i-pharm', 'Pharmacy', ['Manage stock', 'Review orders', 'Serve the counter']], ['i-hosp', 'Hospital', ['Book appointments', 'Video visits', 'Prescribe']], ['i-shield', 'Admin', ['Verify pharmacies', 'Verify hospitals']]];
page('how-it-works.html', 'How it works', 'how-it-works', `${heroSub('How it works', 'How E-Vuze works.', 'Four sides, one platform.')}
<section class="pg-sheet"><div class="pg-in">
<ol class="flow flow--compact">${flow.map(([i, t, c]) => `<li><span class="flow__i">${ic(i)}</span><p class="flow__t">${t}</p><p class="flow__c">${c}</p></li>`).join('')}</ol>
<ul class="lanes">${lanes.map(([i, t, l], k) => `<li class="lane${k === 3 ? ' lane--dark' : ''}"><div class="lane__h">${ic(i)}<h3>${t}</h3></div><ul>${l.map((x) => `<li>${ic('i-check')}${x}</li>`).join('')}</ul></li>`).join('')}</ul>
<ul class="links3"><li class="link3">${ic('i-search')}<b>Stock search</b><span>Open, no account.</span></li><li class="link3">${ic('i-shield')}<b>Consent code</b><span>Patient approves a hospital.</span></li><li class="link3">${ic('i-check')}<b>Verification</b><span>Admin checks documents.</span></li></ul>
<p class="sec__cap">Screens shown are samples. Video visits are not proven in a real call.</p>
</div></section>`);

/* =========================== PROGRESS =========================== */
const col = (cls, h, items, n) => `<div class="rcol ${cls}"><div class="rcol__h"><i class="rcol__dot"></i><h3>${h}</h3><span class="rcol__n">${n}</span></div>${items.map(([b, s]) => `<div class="ritem"><b>${b}</b>${s ? `<span>${s}</span>` : ''}</div>`).join('')}</div>`;
const D = [['Medicine search', 'Nearby pharmacies, no account'], ['Reserve, pickup or delivery', ''], ['Pharmacy and hospital verification', 'Admin review'], ['Visit booking', 'In person and video'], ['Hospital consent codes', '']];
const N = [['Patient app in beta', ''], ['Video visits', 'Not proven in a real call'], ['Phone alerts', 'Not yet tested on real devices'], ['French and Kinyarwanda', 'Waiting for native review']];
const X = [['Pharmacy pilot', 'One pharmacy first'], ['Doctor and pharmacist apps', ''], ['Email to real users', 'Needs our own sending domain'], ['Online payments', 'Built, switched off'], ['Rwanda MOH and FDA', 'Working towards alignment']];
const facts = [['Staging only', 'Where it runs'], ['0', 'In production'], ['Beta', 'Patient app'], ['Not proven', 'Video in a real call'], ['English', 'Only, for now']];
page('progress.html', 'Progress', 'progress', `${heroSub('Progress', 'What is built, and what is next.', 'All of it is on staging. Updated 1 January 2027.')}
<section class="pg-sheet"><div class="pg-in">
<div class="rm3">${col('rcol--done', 'Built and tested', D, 5)}${col('rcol--now', 'In progress', N, 4)}${col('rcol--next', 'Coming next', X, 5)}</div>
<ul class="facts">${facts.map(([b, s], i) => `<li class="${i === 3 ? 'is-warn' : ''}"><b>${b}</b><span>${s}</span></li>`).join('')}</ul>
</div></section>`);

/* =========================== TEAM =========================== */
const TEAM = [['Daniel Gakumba Ntwali', 'Chief Executive Officer', 'DN'], ['Bwiza Annie Pierre', 'Chief Operating Officer', 'BP'], ['Samantha Umuhire Ineza', 'Chief Financial Officer', 'SU'], ['Robert Mitali Tony Niyonkuru', 'Chief Product Officer', 'RN'], ['Butera Teta Nelly', 'Chief Technology Officer', 'BN']];
page('team.html', 'Team', 'team', `${heroSub('Team', 'The people behind it.', 'Five people, based in Kigali.')}
<section class="pg-sheet"><div class="pg-in"><ul class="team team--page">${TEAM.map(([n, r, i]) => `<li><article class="tcard"><div class="tcard__in"><span class="tcard__mono" aria-hidden="true">${i}</span><h3 class="tcard__name">${n}</h3><p class="tcard__role">${r}</p><div class="tcard__links"><a href="#" aria-label="Email ${n}">${ic('i-mail')}</a><a href="#" aria-label="${n} on LinkedIn">${ic('i-in')}</a></div></div></article></li>`).join('')}
<li><article class="tcard" style="border-style:dashed;background:transparent"><div class="tcard__in"><span class="tcard__mono" aria-hidden="true" style="background:transparent;color:var(--brass)">+</span><h3 class="tcard__name">Join us</h3><p class="tcard__role">No roles open yet.</p><div class="tcard__links"><a href="careers.html" aria-label="Careers">${ic('i-arrow')}</a></div></div></article></li></ul></div></section>`);

/* =========================== ABOUT =========================== */
page('about.html', 'About', 'about', `${heroSub('About', 'Built in Kigali.', 'Making care easier to reach.')}
<section class="pg-sheet"><div class="pg-in">
<p class="mission">We build tools that connect patients, pharmacies and hospitals.</p>
<ul class="princ"><li>${ic('i-check')}<b>We say where things stand</b><span>Staging, beta, or planned.</span></li><li>${ic('i-shield')}<b>Careful with health data</b><span>Consent first.</span></li><li>${ic('i-home')}<b>Built for Rwanda</b><span>English now, more later.</span></li></ul>
<div class="where">${topo(2, 14, 0.34)}<span class="pin-k">Where we work</span><h3>Kigali, Rwanda</h3><p>Working towards Rwanda MOH and Rwanda FDA alignment.</p></div>
<div class="link-row"><a class="linkarrow" href="team.html">Meet the team ${ic('i-arrow')}</a><a class="linkarrow" href="careers.html">Careers ${ic('i-arrow')}</a></div>
</div></section>`);

/* =========================== CAREERS =========================== */
page('careers.html', 'Careers', 'about', `${heroSub('Careers', 'No roles open yet.', 'We will post them here first.')}
<section class="pg-sheet"><div class="pg-in"><div class="empty-state">${ic('i-leaf')}<h2>Want to hear first?</h2><p class="sec__cap">Write to us and say what you do.</p>${btnMail('Write to us', 'Careers at Ubwenge Lab', 'btn')}</div>
<ul class="miniflow"><li>Kigali</li><li>Small team</li><li>English</li></ul></div></section>`);

/* =========================== CONTACT =========================== */
page('contact.html', 'Contact', 'contact', `${heroSub('Contact', 'Talk to us.', 'We reply by email.')}
<section class="pg-sheet pg-sheet--dark calm">${topo(3, 16, 0.22)}<div class="pg-in"><a class="mailbig" href="${MAIL}">tonyquano98@gmail.com</a>
<div class="contact-grid"><div class="ctile"><h3 style="color:var(--brass-lt)">Request beta as</h3><div class="pills">${['Patient', 'Pharmacy', 'Hospital', 'Partner'].map((r) => `<a href="${MAIL}">${r}</a>`).join('')}</div></div>
<div class="ctile"><h3 style="color:var(--brass-lt)">Good to know</h3><ul class="kv"><li>${ic('i-home')}Kigali, Rwanda</li><li>${ic('i-mail')}We reply by email</li><li>${ic('i-leaf')}English only, for now</li></ul></div></div></div></section>`);

/* =========================== 404 =========================== */
page('404.html', '404', '', `<section class="pg-hero" style="min-height:100svh;display:grid;align-items:center"><div class="pg-hero__in"><p class="err-num" aria-hidden="true">404</p><h1>Lost the way.</h1><p class="pg-hero__cap">That page does not exist.</p><div class="link-row"><a class="btn btn--brass" href="index.html">Go home</a><a class="btn btn--line" href="products.html">See products</a></div></div></section>`, { nofooter: true });

/* =========================== ALTERNATIVES =========================== */
const altShell = (title, body) => `${head(title)}<body style="background:var(--canvas)"><style>html{background:var(--canvas)}</style>${sprite}<main style="padding:28px;max-width:1280px;margin:auto">${body}</main></body></html>`;
fs.writeFileSync(path.join(root, 'mocks/alt-talk.html'), altShell('Alt: Talk to us', `<div class="alt-grid">
<figure class="frame"><div class="talk talk--topo">${topo(1, 18, 0.3)}<div><h2>Talk to us.</h2>${btnMail('Write to us', 'Hello', 'btn btn--brass')}</div></div><figcaption class="frame__cap"><b>A · Contour lines (recommended).</b> Kigali hills as brass hairlines. Custom SVG, or React Bits Topography. No WebGL needed when static; slow drift only while on screen.</figcaption></figure>
<figure class="frame"><div class="talk talk--aurora"><div><h2>Talk to us.</h2>${btnMail('Write to us', 'Hello', 'btn btn--brass')}</div></div><figcaption class="frame__cap"><b>B · Soft aurora.</b> React Bits SoftAurora / Aurora (OGL WebGL). Greens and one brass glow, slow, 0.5 resolution, paused off screen. Livelier, costs one WebGL context.</figcaption></figure></div>`));
fs.writeFileSync(path.join(root, 'mocks/alt-cursor.html'), altShell('Alt: cursor', `<div class="alt-grid">
<figure class="frame"><div class="cur-demo"><div class="glow"></div><div class="tile"><b>Pharmacy tools</b><p>Stock, orders, counter.</p></div><svg class="ptr" viewBox="0 0 24 24"><path d="M3 2l7 18 2.6-7.4L20 10z" fill="#1B211C" stroke="#fff" stroke-width="1.5"/></svg></div><figcaption class="frame__cap"><b>A · Restore the earlier glow.</b> One soft brass light (360px, 22% at centre) eased behind the native arrow. Transform-only, runs only while the pointer moves. React Bits GlowCursor is the free equivalent.</figcaption></figure>
<figure class="frame"><div class="cur-demo"><div class="tile"><div class="spot"></div><b>Pharmacy tools</b><p>Stock, orders, counter.</p></div><div class="ringc"></div></div><figcaption class="frame__cap"><b>B · Lighter: no global cursor.</b> Native arrow stays. Cards get a brass spotlight on hover (React Bits SpotlightCard, already in v3) and buttons pull slightly (Magnet). Zero always-on work.</figcaption></figure></div>`));
fs.writeFileSync(path.join(root, 'mocks/alt-roadmap.html'), altShell('Alt: roadmap', `<div class="alt-grid" style="grid-template-columns:1fr">
<figure class="frame" style="padding:24px"><div class="rm3">${col('rcol--done', 'Built and tested', D.slice(0, 3), 5)}${col('rcol--now', 'In progress', N.slice(0, 3), 4)}${col('rcol--next', 'Coming next', X.slice(0, 3), 5)}</div><figcaption class="frame__cap" style="border:0;padding-left:0"><b>A · Three columns (recommended).</b> Fastest to scan; the same shape on Home and Progress. Stacks to one column on phones.</figcaption></figure>
<figure class="frame" style="padding:24px"><div class="rstep"><div><h3>Built and tested</h3><ul>${D.slice(0, 3).map(([b]) => `<li>${b}</li>`).join('')}</ul></div><div><h3>In progress</h3><ul>${N.slice(0, 3).map(([b]) => `<li>${b}</li>`).join('')}</ul></div><div><h3>Coming next</h3><ul>${X.slice(0, 3).map(([b]) => `<li>${b}</li>`).join('')}</ul></div></div><figcaption class="frame__cap" style="border:0;padding-left:0"><b>B · Stepper line.</b> Reads as a journey and draws itself on scroll; less room per item, so it suits the short Home version best.</figcaption></figure></div>`));
console.log('mocks built');
