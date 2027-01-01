/* Final view behaviour (original): pinned phone story (one rAF, data-step only), flow tabs, scroll-drawn route map,
   "how we decide" path, magnetic labelled dock, soft cursor glow. Transform/opacity only. */
(function () {
  'use strict';
  var doc = document, UL = window.UL, clamp = function (v) { return Math.max(0, Math.min(1, v)); };
  if (UL) UL.glow(360);
  var jobs = [], ticking = false;
  function run() { ticking = false; for (var i = 0; i < jobs.length; i++) jobs[i](); }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(run); } }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);
  doc.addEventListener('ul:motion', onScroll);

  /* pinned phone story */
  var story = doc.querySelector('[data-story]');
  if (story) {
    var scr = story.querySelectorAll('.scr'), ghosts = story.querySelectorAll('.story__g'), cur = 0, top = 0, total = 1;
    var measure = function () { top = story.getBoundingClientRect().top + scrollY; total = Math.max(1, story.offsetHeight - innerHeight); };
    var setStep = function (n) { if (n === cur) return; cur = n; story.setAttribute('data-step', String(n)); scr.forEach(function (s, i) { s.classList.toggle('is-act', i === n - 1); }); ghosts.forEach(function (g, i) { g.classList.toggle('is-on', i === n - 1); }); };
    jobs.push(function () { if (!UL.motion()) return; setStep(Math.floor(Math.min(0.999, clamp((scrollY - top) / total)) * 4) + 1); });
    addEventListener('resize', measure); addEventListener('load', measure); if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { measure(); onScroll(); });
    measure(); setStep(1); onScroll();
    doc.addEventListener('ul:motion', function (e) { if (!e.detail.on) story.setAttribute('data-step', '1'); else { measure(); cur = 0; } });
  }

  /* scroll-drawn route map (no pin: progress from the box position) */
  var rbox = doc.querySelector('[data-route]');
  if (rbox) {
    var rhost = rbox.querySelector('[data-dg]'), last = -1;
    jobs.push(function () {
      var c = rhost.__dg; if (!c || !c.setProgress) return;
      if (!UL.motion()) { if (last !== 1) { last = 1; c.setProgress(1); } return; }
      var r = rbox.getBoundingClientRect(), p = clamp((innerHeight * 0.85 - r.top) / (r.height * 0.9));
      p = Math.round(p * 60) / 60; if (p !== last) { last = p; c.setProgress(p); }
    });
    addEventListener('load', onScroll); setTimeout(onScroll, 200);
  }

  /* how we decide: line + steps light up on scroll */
  var dec = doc.querySelector('[data-decide]');
  if (dec) {
    var li = dec.querySelectorAll('li'), ln = dec.querySelector('.decide__line i'), dl = -1;
    jobs.push(function () {
      var r = dec.getBoundingClientRect(), p = UL.motion() ? clamp((innerHeight * 0.8 - r.top) / (r.height * 0.85)) : 1; p = Math.round(p * 40) / 40; if (p === dl) return; dl = p;
      if (ln) ln.style.transform = matchMedia('(max-width:760px)').matches ? 'scale(1,' + p.toFixed(3) + ')' : 'scale(' + p.toFixed(3) + ',1)';
      li.forEach(function (x, i) { x.classList.toggle('is-on', p >= i / li.length + 0.04); });
    });
    addEventListener('load', onScroll);
  }

  /* flow tabs */
  var host = doc.querySelector('[data-flowhost]');
  if (host) {
    var btns = doc.querySelectorAll('.dtabs button');
    btns.forEach(function (b) { b.addEventListener('click', function () {
      btns.forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
      host.querySelectorAll('.dg-hd').forEach(function (n) { n.remove(); });
      host.removeAttribute('data-dg'); host.__dg && (host.__dg.visible = false); host.__dg = null;
      window.ULD.mount(host, 'flow', { kind: b.getAttribute('data-k'), theme: 'light' });
    }); });
  }

  /* labelled dock: gentle magnetic lift on fine pointers (transform only) */
  var dock = doc.getElementById('dock');
  if (dock && UL && !UL.coarse) {
    var items = [].slice.call(dock.querySelectorAll('.dk')), raf = 0, mx = null;
    var mag = function () { raf = 0; items.forEach(function (it) { var r = it.getBoundingClientRect(), d = mx == null ? 999 : Math.abs(mx - (r.left + r.width / 2)), s = mx == null ? 1 : 1 + 0.16 * Math.max(0, 1 - d / 120); it.style.transform = s > 1.004 ? 'translate3d(0,' + (-(s - 1) * 26).toFixed(1) + 'px,0) scale(' + s.toFixed(3) + ')' : ''; }); };
    dock.addEventListener('pointermove', function (e) { if (!UL.motion()) return; mx = e.clientX; if (!raf) raf = requestAnimationFrame(mag); });
    dock.addEventListener('pointerleave', function () { mx = null; if (!raf) raf = requestAnimationFrame(mag); });
  }
})();
