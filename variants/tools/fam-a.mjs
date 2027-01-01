// Family A "Current": the approved v4 direction made real. Starts from the committed v4 mocks (mocks/*.html + v3.css) and
// adds working motion, live diagrams, two hero alternates, the Talk-to-us contours, three-column roadmap and the soft-glow cursor.
import fs from 'node:fs';
import path from 'node:path';
import { root, SRC, ic, topo, write, copyDir, MARK, emitShared } from './lib.mjs';
import { TEAM, NAV, mailto, WEBAPP, REG } from './content.mjs';

const OUT = path.join(root, 'variants/a');
const M = path.join(root, 'mocks');
const read = (f) => fs.readFileSync(path.join(M, f), 'utf8');

const menu = (cur) => `<div class="menu" id="menu" hidden><ul>${NAV.map(([h, l], i) => `<li style="--i:${i}"><a href="${h}.html"${h === cur ? ' aria-current="page"' : ''}>${l}</a></li>`).join('')}</ul><a class="btn btn--brass" href="${mailto()}">Request beta ${ic('arrow')}</a></div>`;

function common(html, file, cur) {
  let h = html;
  const name = file.replace('.html', '');
  h = h.replace(/<title>([^<]*?) \(mock\)/, '<title>$1');
  h = h.replace('<link rel="stylesheet" href="assets/mocks.css">', '<link rel="stylesheet" href="assets/mocks.css"><link rel="stylesheet" href="assets/diagrams.css"><link rel="stylesheet" href="assets/a.css">');
  h = h.replace(/<div class="mock-note">[^<]*<\/div>/, '');
  h = h.replace('<button class="pause" type="button"><svg class="ic" aria-hidden="true"><use href="#i-pause"/></svg><span>Pause motion</span></button>',
    '<button class="pause" type="button" data-pause aria-pressed="false"><svg class="ic" aria-hidden="true"><use href="#i-pause"/></svg><span class="pause__t">Pause motion</span></button>');
  h = h.replace('<button class="hdr__menu" type="button">Menu</button>', '<button class="hdr__menu" type="button" data-menu="menu" aria-controls="menu" aria-expanded="false">Menu</button>');
  h = h.replace(/(<main id="main">)/, `${menu(cur)}$1`);
  h = h.replace(/href="mailto:tonyquano98@gmail\.com"/g, `href="${mailto()}"`);
  const scripts = '<script src="assets/vendor/lenis.min.js"></script><script src="assets/diagrams.js"></script><script src="assets/aurora.js"></script><script src="assets/fx.js"></script><script src="assets/a.js"></script>';
  h = h.replace('</body>', scripts + '</body>');
  h = h.replace('<html lang="en" class="js" data-motion="on">', '<html lang="en" class="js" data-motion="on" data-fam="a">');
  return h;
}

const sw = (n) => `<div class="hsw" role="group" aria-label="Prototype control: hero variant"><span>Hero</span>${Array.from({ length: n }, (_, i) => `<button type="button" data-h aria-pressed="${i === 0}" aria-label="Hero ${i + 1}">${i + 1}</button>`).join('')}</div>`;

const hero2 = `<section class="hero2" data-hero hidden aria-label="Hero alternate 2: Kigali contours"><div class="hero2__topo" aria-hidden="true">${topo(1.4, 22, 0.42, '#B08A3E', 1600, 760, 'topo')}</div>
<div class="hero2__body"><p class="hero2__chip"><i></i>In beta</p><h1 class="hero2__h">Find medicine.<br><em>Skip the walk.</em></h1>
<div class="hero2__foot"><p class="hero2__cap">Patients, pharmacies and hospitals, connected.</p><div class="hero__cta"><a class="btn" href="${mailto()}" data-magnet="0.25">Request beta ${ic('arrow')}</a><a class="btn btn--ghost" href="how-it-works.html">How it works ${ic('arrow')}</a></div></div></div>
<div class="hero2__card" aria-hidden="true"><span class="hero2__tag">Sample</span><b>Amoxicillin</b><span>3 pharmacies nearby</span><i></i></div></section>`;

const hero3 = `<section class="hero3" data-hero hidden aria-label="Hero alternate 3: phone first"><div class="hero3__fx" aria-hidden="true"></div>
<div class="hero3__in"><div class="hero3__copy"><p class="hero__chip">In beta</p><h1 class="hero3__h">Find medicine.<br><span>Skip the walk.</span></h1><p class="hero__cap">Patients, pharmacies and hospitals, connected.</p>
<div class="hero__cta"><a class="btn btn--brass" href="${mailto()}" data-magnet="0.25">Request beta ${ic('arrow')}</a><a class="btn btn--line" href="how-it-works.html">How it works ${ic('arrow')}</a></div></div>
<div class="mini" aria-hidden="true"><div class="mini__bar"><span></span></div><div class="mini__q"><svg class="ic"><use href="#i-search"/></svg><em>Amoxicillin</em></div>
<div class="mini__row"><b>Pharmacy A</b><i>In stock</i></div><div class="mini__row"><b>Pharmacy B</b><i>In stock</i></div><div class="mini__row mini__row--x"><b>Pharmacy C</b><i>Out</i></div><span class="mini__s">Sample</span></div></div></section>`;

function home() {
  let h = read('index.html');
  h = h.replace(/#i-cash/g, '#i-clock').replace('class="story is-mock"', 'class="story"').replace('data-step="2"', 'data-step="1"')
    .replace('class="scr scr--2 is-act"', 'class="scr scr--2"').replace('class="scr scr--1"', 'class="scr scr--1 is-act"')
    .replace('<span class="story__g" data-g="1">', '<span class="story__g is-on" data-g="1">').replace('<span class="story__g is-on" data-g="2">', '<span class="story__g" data-g="2">');
  // the hero becomes variant 1 with an optional Aurora light layer
  h = h.replace('<section class="hero" id="hero">', `${sw(3)}<div class="heroes"><section class="hero" id="hero" data-hero data-fx="aurora" data-aurora='{"stops":["#0F2A22","#D8BC7E","#1F5D4C"],"height":0.34,"glow":0.42,"speed":0.3,"brightness":0.9}'>`)
    .replace('<div class="hero__fx" aria-hidden="true"><i class="hero__beam"></i></div>', '<div class="hero__fx" aria-hidden="true"><i class="hero__beam"></i><div class="fx-slot"></div></div>');
  const i = h.indexOf('<section class="story');
  const heroEnd = h.lastIndexOf('</section>', i) + '</section>'.length;
  h = h.slice(0, heroEnd) + hero2 + hero3 + '</div>' + h.slice(heroEnd);
  // live One network (shared diagram library; transform/opacity only, paused off-screen)
  h = h.replace(/<section class="net is-mock"[^>]*id="network".*?<\/section>/s,
    '<section class="net" id="network" aria-labelledby="net-h"><div class="net__in"><div class="net__head"><h2 id="net-h" class="h2">One network.</h2><p class="net__cap">Every flow runs through one platform.</p></div><div class="netdia" data-dg="network" data-theme="dark"></div></div></section>');
  return h;
}

function teamCards() {
  const cards = TEAM.map((t) => `<li><article class="tcard" data-spot><div class="tcard__in"><span class="tcard__mono" aria-hidden="true">${t.ini}</span><h3 class="tcard__name">${t.name}</h3><p class="tcard__role">${t.role}</p><div class="tcard__links"><a href="mailto:${t.email}" aria-label="Email ${t.name}">${ic('mail')}</a><a href="${t.li}" rel="noopener" aria-label="${t.name} on LinkedIn">${ic('in')}</a></div></div></article></li>`).join('');
  return cards;
}

const tabs = `<div class="dtabs" role="tablist" aria-label="Flow"><button role="tab" aria-selected="true" data-k="delivery">Request to delivery</button><button role="tab" aria-selected="false" data-k="visit">Appointment and video</button><button role="tab" aria-selected="false" data-k="remind">Reminders</button></div><div class="dtab" data-dg="flow" data-kind="delivery" data-theme="light" data-flowhost></div>`;

function sub(file) {
  let h = read(file);
  if (file === 'how-it-works.html') {
    h = h.replace('<ul class="lanes">', `<div class="dsec">${tabs}</div><ul class="lanes">`);
  }
  if (file === 'progress.html') {
    h = h.replace('<div class="rm3">', '<div class="dsec dsec--rm"><div data-dg="roadmap" data-theme="light"></div></div><div class="rm3">');
  }
  if (file === 'about.html') {
    h = h.replace(/<ul class="princ">.*?<\/ul>/s, '<div class="dsec dsec--rings"><div data-dg="rings" data-theme="light"></div></div>');
  }
  if (file === 'team.html') {
    h = h.replace(/<ul class="team team--page">(.*?)<article class="tcard" style="border-style:dashed/s, (m, a) => `<ul class="team team--page">${teamCards()}<li><article class="tcard" style="border-style:dashed`)
      .replace('<article class="tcard" style="border-style:dashed;background:transparent"><div class="tcard__in">', '<article class="tcard" style="border-style:dashed;background:transparent"><div class="tcard__in">');
  }
  if (file === 'products.html') h = h.replace('href="#">Open the web app', `href="${WEBAPP}" rel="noopener">Open the web app`);
  return h;
}

export function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  copyDir(path.join(M, 'assets'), path.join(OUT, 'assets'));
  emitShared(path.join(OUT, 'assets'));
  fs.copyFileSync(path.join(SRC, 'a/a.css'), path.join(OUT, 'assets/a.css'));
  fs.copyFileSync(path.join(SRC, 'a/a.js'), path.join(OUT, 'assets/a.js'));
  const pages = { 'index.html': 'home', 'products.html': 'products', 'how-it-works.html': 'how-it-works', 'progress.html': 'progress', 'team.html': 'team', 'about.html': 'about', 'careers.html': 'about', 'contact.html': 'contact', '404.html': '' };
  for (const [f, cur] of Object.entries(pages)) {
    const body = f === 'index.html' ? home() : sub(f);
    write(path.join(OUT, f), common(body, f, cur));
  }
}
