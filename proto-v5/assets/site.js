/* Ubwenge Lab v5: vanilla JS, no libraries. Effects tiered by html class: fx-full (desktop), fx-lite (phones/low-end), fx-off (reduced motion). */
(function () {
  var d = document, root = d.documentElement, $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var full = root.classList.contains('fx-full'), off = root.classList.contains('fx-off');

  /* ---- split headings into masked words ---- */
  var idx;
  function split(node) {
    Array.prototype.slice.call(node.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        var frag = d.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (t) {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.appendChild(d.createTextNode(' ')); return; }
          var w = d.createElement('span'); w.className = 'w'; var i = d.createElement('i'); i.textContent = t; i.style.setProperty('--i', idx++); w.appendChild(i); frag.appendChild(w);
        });
        n.parentNode.replaceChild(frag, n);
      } else if (n.nodeType === 1) split(n);
    });
  }
  $$('[data-split]').forEach(function (h) { idx = 0; var t = h.textContent.replace(/\s+/g, ' ').trim(); h.setAttribute('aria-label', t); if (!off && !root.classList.contains('fx-lite')) split(h); h.classList.add('sp'); });

  /* ---- reveal on scroll ---- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;
  $$('.rv,[data-split]').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });
  // hero plays on load
  var hero = $('.hero'); if (hero) requestAnimationFrame(function () { setTimeout(function () { $$('.rv,[data-split]', hero).forEach(function (e) { e.classList.add('in'); }); }, root.classList.contains('is-entering') ? 650 : 120); });

  /* ---- page transitions ---- */
  var lite = root.classList.contains('fx-lite');
  if (root.classList.contains('is-entering')) { requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add('is-in'); setTimeout(function () { root.classList.remove('is-entering', 'is-in'); }, 900); }); }); }
  window.addEventListener('pageshow', function (e) { if (e.persisted) root.classList.remove('is-leaving'); });
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var h = a.getAttribute('href'); if (a.target || /^(mailto:|tel:|https?:|#)/.test(h) || !/\.html($|#|\?)/.test(h) || off) return;
    var cur = location.pathname.split('/').pop() || 'index.html'; if (h.split('#')[0] === cur) return;
    e.preventDefault(); if (!lite) { try { sessionStorage.setItem('uw-nav', '1'); } catch (x) {} } root.classList.add('is-leaving');
    setTimeout(function () { location.href = a.href; }, lite ? 180 : 440);
  });

  /* ---- tabs (generic) ---- */
  $$('[data-tabs]').forEach(function (g) {
    var tabs = $$('[role=tab]', g), panels = $$('[role=tabpanel]', g);
    function sel(t, focus) { tabs.forEach(function (x, i) { var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; panels[i].hidden = !on; }); if (focus) t.focus(); }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { sel(t); });
      t.addEventListener('keydown', function (e) { var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (e.key === 'Home') { sel(tabs[0], 1); e.preventDefault(); } else if (e.key === 'End') { sel(tabs[tabs.length - 1], 1); e.preventDefault(); } else if (n) { sel(tabs[(i + n + tabs.length) % tabs.length], 1); e.preventDefault(); } });
    });
  });

  /* ---- accordion (barriers) ---- */
  $$('[data-acc]').forEach(function (g) { var it = $$('.acc__i', g); it.forEach(function (b) { b.addEventListener('click', function () { it.forEach(function (o) { o.setAttribute('aria-expanded', o === b ? 'true' : 'false'); }); }); }); });

  /* ---- about rail ---- */
  var rail = $$('[data-rail]');
  if (rail.length && 'IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) rail.forEach(function (a) { a.setAttribute('aria-current', a.dataset.rail === e.target.id ? 'true' : 'false'); }); }); }, { rootMargin: '-35% 0px -55% 0px' });
    rail.forEach(function (a) { var t = d.getElementById(a.dataset.rail); if (t) ro.observe(t); });
  }

  /* ---- mission: scroll-lit words (desktop only) ---- */
  var mt = $('[data-lit]');
  if (mt && full) {
    var words = mt.textContent.trim().split(/\s+/); mt.innerHTML = words.map(function (w) { return '<span class="lit">' + w + '</span>'; }).join(' ');
    var ls = $$('.lit', mt), tick = false;
    var upd = function () { tick = false; var r = mt.getBoundingClientRect(), vh = innerHeight, p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.55 + r.height * 0.4))); var n = Math.round(p * ls.length); ls.forEach(function (l, i) { l.classList.toggle('on', i < n); }); };
    addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true }); upd();
  }

  /* ---- hills parallax (desktop, hero in view) ---- */
  var hl = $$('.hero .hills .ly');
  if (full && hl.length) {
    var hh = $('.hero'), t2 = false, ph = function () { t2 = false; var y = Math.min(scrollY, hh.offsetHeight); hl.forEach(function (g) { g.style.transform = 'translate3d(0,' + (-y * (0.12 + 0.2 * (1 - +g.dataset.d)) * -1 * 0.6).toFixed(1) + 'px,0)'; }); };
    addEventListener('scroll', function () { if (scrollY < hh.offsetHeight && !t2) { t2 = true; requestAnimationFrame(ph); } }, { passive: true });
  }

  /* ---- nav: hide on scroll down, show on scroll up (top-pill layouts) ---- */
  var nv = $('#nav'), ly = 0, nt = false;
  if (nv) addEventListener('scroll', function () { if (nt) return; nt = true; requestAnimationFrame(function () { nt = false; var y = scrollY, dn = y > ly + 6, up = y < ly - 6; if (y < 120 || up) nv.classList.remove('is-hidden'); else if (dn) nv.classList.add('is-hidden'); if (dn || up) ly = y; }); }, { passive: true });

  /* ---- stage: crossfading art that follows the text block in view ---- */
  $$('[data-stage]').forEach(function (g) {
    var bl = $$('.vblock', g), sv = $$('.sv', g); if (!bl.length || !('IntersectionObserver' in window)) return;
    var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; var i = e.target.dataset.i; bl.forEach(function (b) { b.classList.toggle('act', b === e.target); }); sv.forEach(function (s) { s.classList.toggle('on', s.dataset.i === i); }); }); }, { rootMargin: '-42% 0px -42% 0px' });
    bl.forEach(function (b) { o.observe(b); });
  });

  /* ---- footer scene: hills end where the dark base starts ---- */
  var fb = $('.footer__base'), ft = $('.footer');
  if (fb && ft) { var sb = function () { ft.style.setProperty('--base-h', fb.offsetHeight + 'px'); }; sb(); addEventListener('resize', sb); if (d.fonts && d.fonts.ready) d.fonts.ready.then(sb); }

  /* ---- copy email ---- */
  var cb = $('#copybtn'), toast = $('#toast');
  function say(m) { if (!toast) return; toast.textContent = m; toast.classList.add('show'); clearTimeout(say.t); say.t = setTimeout(function () { toast.classList.remove('show'); }, 2200); }
  if (cb) cb.addEventListener('click', function () {
    var m = $('#mail').textContent.trim(), done = function () { cb.querySelector('span').textContent = 'Copied'; cb.classList.add('done'); say('Address copied'); setTimeout(function () { cb.querySelector('span').textContent = 'Copy address'; cb.classList.remove('done'); }, 2200); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(m).then(done, function () { say('Select the address and copy it'); }); else say('Select the address and copy it');
  });
})();
