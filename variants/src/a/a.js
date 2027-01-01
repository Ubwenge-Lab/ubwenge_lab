/* Family A behaviour: pinned phone story (one rAF, one read per frame, data-step only), flow tabs, soft cursor glow. */
(function () {
  'use strict';
  var doc = document, UL = window.UL;
  // Lenis on fine pointers only (fx.js decides)
  if (UL) { UL.glow(360); } // native scroll on Home: Lenis measured slower with the pinned phone story
  var story = doc.querySelector('[data-story]');
  if (story) {
    var scr = story.querySelectorAll('.scr'), ghosts = story.querySelectorAll('.story__g'), cur = 0, ticking = false, top = 0, total = 1;
    function measure() { var r = story.getBoundingClientRect(); top = r.top + scrollY; total = Math.max(1, story.offsetHeight - innerHeight); }
    function setStep(n) {
      if (n === cur) return; cur = n; story.setAttribute('data-step', String(n));
      scr.forEach(function (s, i) { s.classList.toggle('is-act', i === n - 1); });
      ghosts.forEach(function (g, i) { g.classList.toggle('is-on', i === n - 1); });
    }
    function update() {
      ticking = false;
      if (!UL.motion()) return;
      var p = Math.min(0.999, Math.max(0, (scrollY - top) / total));
      setStep(Math.floor(p * 4) + 1);
    }
    addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', function () { measure(); update(); });
    measure(); setStep(1); update();
    doc.addEventListener('ul:motion', function (e) { if (!e.detail.on) { story.setAttribute('data-step', '1'); } else { measure(); cur = 0; update(); } });
  }
  // flow tabs
  var host = doc.querySelector('[data-flowhost]');
  if (host) {
    var btns = doc.querySelectorAll('.dtabs button');
    btns.forEach(function (b) { b.addEventListener('click', function () {
      btns.forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
      
      host.removeAttribute('data-dg'); host.__dg && (host.__dg.visible = false); host.__dg = null;
      window.ULD.mount(host, 'flow', { kind: b.getAttribute('data-k'), theme: 'light' });
    }); });
  }
})();
