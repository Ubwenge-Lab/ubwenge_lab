/* Ubwenge Lab variants: shared behaviour (original work, with ideas from React Bits: Magnet, SpotlightCard, GlowCursor).
   Rules from the speed diagnosis: transform/opacity only, no custom-property scrubbing on touch, one WebGL effect at a time,
   paused off-screen, Lenis only on fine pointers, lazy work below the fold. */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var coarse = matchMedia('(pointer: coarse)').matches;
  var qs = new URLSearchParams(location.search);
  var stored = null; try { stored = localStorage.getItem('ul-motion'); } catch (e) {}
  var lowEnd = coarse || (navigator.deviceMemory || 8) <= 4 || (navigator.hardwareConcurrency || 8) <= 4;
  var softGL = false;
  try {
    var c = doc.createElement('canvas'), g = c.getContext('webgl2') || c.getContext('webgl');
    if (g) { var ext = g.getExtension('WEBGL_debug_renderer_info'); var r = ext ? String(g.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : ''; softGL = /swiftshader|llvmpipe|software/i.test(r); var l = g.getExtension('WEBGL_lose_context'); l && l.loseContext(); }
    else softGL = true;
  } catch (e) { softGL = true; }
  var glOK = qs.get('gl') === 'on' || (qs.get('gl') !== 'off' && !coarse && !lowEnd && !reduce);
  var UL = window.UL = { coarse: coarse, lowEnd: lowEnd, softGL: softGL, glOK: glOK, fx: {}, qs: qs };
  UL.motion = function () { return root.getAttribute('data-motion') !== 'off'; };
  function setMotion(on, persist) {
    root.setAttribute('data-motion', on ? 'on' : 'off');
    if (persist) { try { localStorage.setItem('ul-motion', on ? 'on' : 'off'); } catch (e) {} }
    doc.querySelectorAll('[data-pause]').forEach(function (b) {
      b.setAttribute('aria-pressed', on ? 'false' : 'true');
      var t = b.querySelector('.pause__t'); if (t) t.textContent = on ? 'Pause motion' : 'Play motion';
      var u = b.querySelector('use'); if (u) u.setAttribute('href', on ? '#i-pause' : '#i-play');
    });
    doc.dispatchEvent(new CustomEvent('ul:motion', { detail: { on: on } }));
    if (UL.lenis) { on ? UL.lenis.start() : UL.lenis.stop(); }
  }
  UL.setMotion = setMotion;
  var startOn = !(reduce || stored === 'off' || qs.get('motion') === 'off');
  root.classList.add('js');
  setMotion(startOn, false);
  doc.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-pause]'); if (b) setMotion(!UL.motion(), true); });

  /* reveal on scroll (opacity/transform in CSS) */
  var rvIO = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rvIO.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' }) : null;
  UL.reveal = function (scope) { (scope || doc).querySelectorAll('[data-reveal]:not(.in)').forEach(function (el) { rvIO ? rvIO.observe(el) : el.classList.add('in'); }); };
  UL.revealAll = function () { doc.querySelectorAll('[data-reveal]').forEach(function (el) { el.classList.add('in'); }); };

  /* Lenis: fine pointer + not low-end + motion on + page opted in */
  UL.smooth = function () {
    if (UL.lenis || coarse || lowEnd || reduce || !window.Lenis || !UL.motion() || qs.get('lenis') === 'off') return null;
    UL.lenis = new window.Lenis({ lerp: 0.12, smoothWheel: true, autoRaf: true });
    if (window.ScrollTrigger) UL.lenis.on('scroll', window.ScrollTrigger.update);
    return UL.lenis;
  };

  /* Magnet (idea: React Bits Magnet): transform only, fine pointer */
  UL.magnet = function (scope) {
    if (coarse) return;
    (scope || doc).querySelectorAll('[data-magnet]').forEach(function (el) {
      if (el.__m) return; el.__m = 1; var k = parseFloat(el.getAttribute('data-magnet')) || 0.3;
      el.addEventListener('pointermove', function (e) { if (!UL.motion()) return; var r = el.getBoundingClientRect(); el.style.transform = 'translate3d(' + ((e.clientX - r.left - r.width / 2) * k).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * k).toFixed(1) + 'px,0)'; });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  };
  /* Spotlight card (idea: React Bits SpotlightCard): hover only, fine pointer */
  UL.spot = function (scope) {
    if (coarse) return;
    (scope || doc).querySelectorAll('[data-spot]').forEach(function (el) {
      if (el.__s) return; el.__s = 1; var f = 0;
      el.addEventListener('pointermove', function (e) { if (f || !UL.motion()) return; f = requestAnimationFrame(function () { f = 0; var r = el.getBoundingClientRect(); el.style.setProperty('--mx', (e.clientX - r.left).toFixed(0) + 'px'); el.style.setProperty('--my', (e.clientY - r.top).toFixed(0) + 'px'); }); });
    });
  };
  /* Soft brass cursor glow (idea: React Bits GlowCursor): one fixed element, transform only, rAF only while moving */
  UL.glow = function (size) {
    if (coarse || reduce || UL.__glow) return; var d = doc.createElement('div'); d.className = 'cursor-glow'; d.setAttribute('aria-hidden', 'true'); doc.body.appendChild(d);
    var x = 0, y = 0, tx = 0, ty = 0, raf = 0, h = (size || 360) / 2; UL.__glow = d;
    function step() { x += (tx - x) * 0.16; y += (ty - y) * 0.16; d.style.transform = 'translate3d(' + (x - h).toFixed(1) + 'px,' + (y - h).toFixed(1) + 'px,0)'; raf = (Math.abs(tx - x) + Math.abs(ty - y) > 0.5) ? requestAnimationFrame(step) : 0; }
    addEventListener('pointermove', function (e) { if (!UL.motion()) return; tx = e.clientX; ty = e.clientY; d.style.opacity = 1; if (!raf) raf = requestAnimationFrame(step); }, { passive: true });
    doc.addEventListener('pointerleave', function () { d.style.opacity = 0; });
  };

  /* hero variants: switcher + lazy effect mount (one WebGL at a time) */
  UL.heroes = function () {
    var heroes = [].slice.call(doc.querySelectorAll('[data-hero]')); if (!heroes.length) return;
    var btns = [].slice.call(doc.querySelectorAll('.hsw [data-h]')), cur = -1, un = null;
    function show(i) {
      if (i === cur || !heroes[i]) return; cur = i; if (un) { try { un(); } catch (e) {} un = null; }
      heroes.forEach(function (h, k) { h.hidden = k !== i; });
      btns.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      root.setAttribute('data-hero-on', String(i + 1));
      var h = heroes[i], fx = h.getAttribute('data-fx'), slot = h.querySelector('.fx-slot');
      if (fx && UL.fx[fx] && slot) { var m = UL.fx[fx](slot, h); if (typeof m === 'function') un = m; }
      doc.dispatchEvent(new CustomEvent('ul:hero', { detail: { i: i } }));
      try { history.replaceState(null, '', location.pathname + '?hero=' + (i + 1) + location.hash); } catch (e) {}
    }
    btns.forEach(function (b, k) { b.addEventListener('click', function () { show(k); }); });
    show(Math.max(0, Math.min(heroes.length - 1, (parseInt(qs.get('hero'), 10) || 1) - 1)));
    UL.showHero = show;
  };
  UL.fx.aurora = function (slot, host) {
    if (!glOK || !window.ULAurora) return null;
    var o = { dpr: softGL ? 0.5 : 1, stops: ['#0F2A22', '#D8BC7E', '#1F5D4C'], blend: 0.55, height: 0.5, glow: 0.55, speed: 0.5, amplitude: 1 };
    try { var extra = JSON.parse(host.getAttribute('data-aurora') || '{}'); Object.assign(o, extra); } catch (e) {}
    return window.ULAurora(slot, o);
  };

  /* mobile menu (simple overlay) */
  doc.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-menu]'); if (!t) return;
    var m = doc.getElementById(t.getAttribute('data-menu')); if (!m) return; var open = m.hasAttribute('hidden');
    m.toggleAttribute('hidden', !open); t.setAttribute('aria-expanded', open ? 'true' : 'false'); root.classList.toggle('menu-open', open);
  });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') { doc.querySelectorAll('[data-menu][aria-expanded=true]').forEach(function (t) { t.click(); }); } });

  doc.addEventListener('DOMContentLoaded', function () {
    UL.reveal(); UL.magnet(); UL.spot();
    if (window.ULD) ULD.auto();
    if (doc.querySelector('[data-hero]')) UL.heroes();
    if (!startOn) UL.revealAll();
  });
  doc.addEventListener('ul:motion', function (e) { if (!e.detail.on) UL.revealAll(); });
})();
