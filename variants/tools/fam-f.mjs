// FINAL VIEW: A's approved v4 (original hero, pinned phone story, One network, phone layout) + B's labelled bottom dock as the only navigation
// + C's scroll-drawn route map + Journey on How it works + a "how we decide" path on About. Post-processes variants/a (built first).
import fs from 'node:fs';
import path from 'node:path';
import { root, SRC, ICONS, write, copyDir } from './lib.mjs';
import { mailto } from './content.mjs';

const A = path.join(root, 'variants/a');
const OUT = path.join(root, 'variants/final');
const REG_OLD = 'Working towards Rwanda MOH and Rwanda FDA alignment.';
const REG_NEW = 'Not yet approved by Rwanda MOH or Rwanda FDA.';
const DOCK = [['index', 'Home', 'Home', 'home'], ['products', 'Products', 'Products', 'box'], ['how-it-works', 'How it works', 'How', 'route'], ['progress', 'Progress', 'Progress', 'check'], ['team', 'Team', 'Team', 'users'], ['about', 'About', 'About', 'info'], ['contact', 'Contact', 'Contact', 'mail']];
const svg = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[n]}</svg>`;
const dock = (cur) => `<nav class="dock" id="dock" aria-label="Primary">${DOCK.map(([f, l, s, i]) => `<a class="dk" href="${f}.html" aria-label="${l}"${f === cur ? ' aria-current="page"' : ''}>${svg(i)}<span class="dk__l" aria-hidden="true"><span class="dk__f">${l}</span><span class="dk__s">${s}</span></span></a>`).join('')}</nav>`;

const route = `<section class="sec route" id="route" aria-labelledby="rt-h"><div class="sec__in"><div class="sec__head"><h2 id="rt-h" class="h2">Follow one request across Rwanda.</h2></div><div class="routebox" data-route><div data-dg="route" data-theme="light"></div></div></div></section>`;
const counts = `<section class="sec sec--tint" id="roadmap"><div class="sec__in"><div class="sec__head"><h2 class="h2">Where we are.</h2></div><ul class="cnts"><li><b>5</b><span>Built and tested</span></li><li><b>4</b><span>In progress</span></li><li><b>5</b><span>Coming next</span></li></ul><div><a class="linkarrow" href="progress.html">Full progress <svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></a></div></div></section>`;
const decide = `<div class="dsec dsec--decide"><h2 class="h3" id="dec-h">How we decide.</h2><ol class="decide" data-decide aria-labelledby="dec-h"><div class="decide__line" aria-hidden="true"><i></i></div>
<li><span class="decide__n" aria-hidden="true">1</span><h3>Is it safe?</h3><p>If unsure, it waits.</p></li>
<li><span class="decide__n" aria-hidden="true">2</span><h3>Can we check it?</h3><p>If not, we say so.</p></li>
<li><span class="decide__n" aria-hidden="true">3</span><h3>Does it save a trip?</h3><p>If not, it is not first.</p></li>
<li><span class="decide__n" aria-hidden="true">4</span><h3>Then we build it.</h3><p>In beta first.</p></li></ol></div>`;

function common(h, f) {
  const cur = f.replace('.html', '').replace(/^careers$/, 'about').replace(/^404$/, '');
  h = h.replace(/<nav class="hdr__nav".*?<\/nav>/s, '').replace(/<button class="hdr__menu".*?<\/button>/s, '');
  h = h.replace(/<div class="menu" id="menu" hidden>.*?<\/a><\/div>(?=<main)/s, '');
  h = h.replaceAll(REG_OLD, REG_NEW);
  h = h.replace('<link rel="stylesheet" href="assets/a.css">', '<link rel="stylesheet" href="assets/a.css"><link rel="stylesheet" href="assets/final.css">');
  h = h.replace(/<script src="assets\/vendor\/lenis.min.js"><\/script>/, '').replace(/<script src="assets\/aurora.js"><\/script>/, '').replace('<script src="assets/a.js"></script>', '<script src="assets/final.js"></script>');
  h = h.replace(' data-fam="a"', ' data-fam="final"');
  h = h.replace('<script src="assets/diagrams.js">', `${dock(cur === 'index' ? 'index' : cur)}<script src="assets/diagrams.js">`);
  return h;
}

function home(h) {
  h = h.replace(/<div class="hsw".*?<\/div>/s, '').replace('<div class="heroes">', '');
  h = h.replace(/<section class="hero2".*?<\/section><\/div>(?=\n<section class="story)/s, '');
  h = h.replace(/ data-hero data-fx="aurora" data-aurora='[^']*'/, '').replace('<div class="fx-slot"></div>', '');
  h = h.replace(/(<section class="net" id="network".*?<\/section>)/s, `$1\n${route}`);
  h = h.replace(/<section class="sec sec--tint" id="roadmap">.*?<\/section>/s, counts);
  h = h.replace('<span class="label">Products</span>', '').replace('<span class="label">Who we are</span>', '').replace('<p>Healthcare access for Rwanda.</p>', '')  .replace('One product, in beta.', 'One product.').replace('Meet the team ', 'The team ').replace('Every flow runs through one platform.', 'Every flow, one platform.');
  return h;
}

function sub(h, f) {
  if (f === 'how-it-works.html') {
    h = h.replace(/<ol class="flow flow--compact">.*?<\/ol>/s, '<div class="dsec"><div data-dg="journey" data-theme="light"></div></div>');
    h = h.replace(/<ul class="links3">.*?<\/ul>/s, '');
    h = h.replace('Four sides, one platform.', 'One day, four sides, one platform.');
    h = h.replace('Screens shown are samples. Video visits are not proven in a real call.', 'Samples. Video not proven in a real call.');
  }
  if (f === 'progress.html') {
    h = h.replace(/<div class="dsec dsec--rm">.*?<\/div><\/div>/s, '');
    h = h.replace('<span>Nearby pharmacies, no account</span>', '').replace('<span>Admin review</span>', '').replace('<span>In person and video</span>', '');
    h = h.replace('<b>Rwanda MOH and FDA</b><span>Working towards alignment</span>', '<b>Rwanda MOH and FDA</b><span>Not yet approved</span>');
    h = h.replace('<li class=""><b>Beta</b><span>Patient app</span></li>', '');
    h = h.replace('<span>Where it runs</span>', '').replace('<b>English</b><span>Only, for now</span>', '<b>English only</b><span>For now</span>');
  }
  if (f === 'careers.html') h = h.replace(/<ul class="miniflow">.*?<\/ul>/s, '');
  if (f === 'about.html') {
    h = h.replace(/<div class="dsec dsec--rings">.*?<\/div><\/div>/s, decide);
  }
  return h;
}

export function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  copyDir(path.join(A, 'assets'), path.join(OUT, 'assets'));
  for (const x of ['aurora.js', 'a.js', 'vendor']) fs.rmSync(path.join(OUT, 'assets', x), { recursive: true, force: true });
  fs.copyFileSync(path.join(SRC, 'final/final.css'), path.join(OUT, 'assets/final.css'));
  fs.copyFileSync(path.join(SRC, 'final/final.js'), path.join(OUT, 'assets/final.js'));
  for (const f of fs.readdirSync(A).filter((x) => x.endsWith('.html'))) {
    let h = fs.readFileSync(path.join(A, f), 'utf8');
    h = f === 'index.html' ? home(h) : sub(h, f);
    write(path.join(OUT, f), common(h, f));
  }
}
