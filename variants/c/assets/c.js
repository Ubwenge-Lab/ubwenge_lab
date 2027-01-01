/* Family C behaviour: full-screen staggered menu, pinned horizontal chapters (GSAP ScrollTrigger, transform only),
   scroll-driven route map. Vertical stack on touch / narrow / reduced motion / paused. */
(function () {
  'use strict';
  var doc = document, UL = window.UL, root = doc.documentElement;
  /* menu */
  var mb = doc.getElementById('mbtn'), menu = doc.getElementById('menu'), closeT = 0;
  function openMenu(o) {
    clearTimeout(closeT);
    if (o) { menu.hidden = false; void menu.offsetWidth; menu.classList.add('is-open'); root.classList.add('menu-c'); mb.setAttribute('aria-expanded', 'true'); mb.querySelector('.mbtn__t').textContent = 'Close'; var a = menu.querySelector('a'); a && setTimeout(function () { a.focus({ preventScroll: true }); }, 50); if (UL.lenis) UL.lenis.stop(); }
    else { menu.classList.remove('is-open'); root.classList.remove('menu-c'); mb.setAttribute('aria-expanded', 'false'); mb.querySelector('.mbtn__t').textContent = 'Menu'; closeT = setTimeout(function () { menu.hidden = true; }, UL.motion() ? 800 : 0); if (UL.lenis && UL.motion()) UL.lenis.start(); mb.focus({ preventScroll: true }); }
  }
  mb.addEventListener('click', function () { openMenu(mb.getAttribute('aria-expanded') !== 'true'); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && mb.getAttribute('aria-expanded') === 'true') openMenu(false); if (e.key === 'Tab' && mb.getAttribute('aria-expanded') === 'true') { var f = [].slice.call(menu.querySelectorAll('a')).concat([mb]); var i = f.indexOf(doc.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } } });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) openMenu(false); });

  /* horizontal chapters */
  var hz = doc.getElementById('hz'), track = doc.getElementById('hzt');
  if (!hz || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  var mq = matchMedia('(min-width:1001px) and (pointer:fine)'), st = null, map = null, bar = doc.getElementById('hzb'), rail = [].slice.call(hz.querySelectorAll('.rail button')), panels = [].slice.call(track.querySelectorAll('.pn'));
  function mapCtl() { var m = doc.getElementById('hmap'); return m && m.__dg; }
  function enable() {
    if (st || !mq.matches || !UL.motion()) return;
    UL.smooth();
    hz.classList.add('is-h');
    var dist = function () { return Math.max(1, track.scrollWidth - innerWidth); };
    var netP = panels[1];
    st = ScrollTrigger.create({ trigger: hz, start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
      animation: gsap.to(track, { x: function () { return -dist(); }, ease: 'none' }),
      onUpdate: function (s) {
        var x = s.progress * dist(), c = mapCtl();
        if (c && c.setProgress) { var from = netP.offsetLeft - innerWidth * 0.55, span = innerWidth * 0.95; c.setProgress(Math.max(0, Math.min(1, (x - from) / span))); }
        bar.style.transform = 'scaleX(' + s.progress.toFixed(4) + ')';
        var idx = 0; panels.forEach(function (p, i) { if (x >= p.offsetLeft - innerWidth * 0.4) idx = i; });
        rail.forEach(function (b, i) { b.setAttribute('aria-current', i === idx ? 'true' : 'false'); });
      } });
    ScrollTrigger.refresh();
  }
  function disable() {
    if (!st) return; st.animation && st.animation.kill(); st.kill(true); st = null; gsap.set(track, { clearProps: 'all' }); hz.classList.remove('is-h');
    var c = mapCtl(); if (c) c.ext = false; ScrollTrigger.refresh();
  }
  function sync() { (mq.matches && UL.motion()) ? enable() : disable(); }
  mq.addEventListener('change', sync); doc.addEventListener('ul:motion', sync); sync();
  rail.forEach(function (b) { b.addEventListener('click', function () { if (!st) return; var i = +b.getAttribute('data-go'), p = panels[i], x = Math.min(p.offsetLeft, track.scrollWidth - innerWidth), y = st.start + (x / Math.max(1, track.scrollWidth - innerWidth)) * (st.end - st.start); UL.lenis ? UL.lenis.scrollTo(y, { duration: 1.2 }) : scrollTo({ top: y, behavior: UL.motion() ? 'smooth' : 'auto' }); }); });
})();
