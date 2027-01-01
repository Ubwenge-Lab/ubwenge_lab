/* Ubwenge Lab variants: diagram library (original work). All diagrams are SVG; motion = transform/opacity only,
   one shared rAF loop, paused off-screen and when "Pause motion" is on. Mount: ULD.mount(el, 'network', {theme:'dark'}) */
(function () {
  'use strict';
  var ICONS = {"search":"<circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M16 16l4.5 4.5\"/>","bag":"<path d=\"M5 8h14l-1 12H6z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/>","bell":"<path d=\"M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z\"/><path d=\"M10 20.5a2 2 0 0 0 4 0\"/>","box":"<path d=\"M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5z\"/><path d=\"M3.5 7.5L12 12l8.5-4.5M12 12v9\"/>","cal":"<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"3\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/>","video":"<rect x=\"3\" y=\"6.5\" width=\"12.5\" height=\"11\" rx=\"3\"/><path d=\"M15.5 10.5l5-3v9l-5-3z\"/>","shield":"<path d=\"M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>","phone":"<rect x=\"6.5\" y=\"2.5\" width=\"11\" height=\"19\" rx=\"3\"/><path d=\"M10.5 18.5h3\"/>","leaf":"<path d=\"M5 19c0-8 4-13 14-14 0 10-5 14-13 14\"/><path d=\"M5 19c3-5 6-7 9-8\"/>","pharm":"<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/><path d=\"M12 8v8M8 12h8\"/>","hosp":"<path d=\"M4 20V8l8-4.5L20 8v12z\"/><path d=\"M12 10v6M9 13h6\"/>","check":"<path d=\"M5 12.5l4.5 4.5L19 7.5\"/>","arrow":"<path d=\"M5 12h14M13 6l6 6-6 6\"/>","pause":"<path d=\"M8 5v14M16 5v14\"/>","play":"<path d=\"M8 5l11 7-11 7z\"/>","mail":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><path d=\"M4 7.5l8 6 8-6\"/>","in":"<rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"3\"/><path d=\"M8 10.5V16M8 7.8v.1M11.5 16v-5.5M11.5 13c0-1.5 1-2.5 2.3-2.5S16 11.5 16 13v3\"/>","menu":"<path d=\"M4 8h16M4 16h16\"/>","x":"<path d=\"M6 6l12 12M18 6L6 18\"/>","pin":"<path d=\"M12 21s6.5-5.8 6.5-11A6.5 6.5 0 0 0 5.5 10c0 5.2 6.5 11 6.5 11z\"/><circle cx=\"12\" cy=\"10\" r=\"2.3\"/>","pill":"<rect x=\"3.5\" y=\"8.5\" width=\"17\" height=\"7\" rx=\"3.5\" transform=\"rotate(-35 12 12)\"/><path d=\"M9.6 6.7l4.8 10.6\" />","clock":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5V12l3 2\"/>","home":"<path d=\"M4 11l8-6.5 8 6.5v8.5H4z\"/><path d=\"M10 19.5v-5h4v5\"/>","layers":"<path d=\"M12 3.5l9 4.5-9 4.5L3 8z\"/><path d=\"M3 12.5l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5\"/>","route":"<circle cx=\"6\" cy=\"18\" r=\"2.5\"/><circle cx=\"18\" cy=\"6\" r=\"2.5\"/><path d=\"M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5\"/>","users":"<circle cx=\"9\" cy=\"8.5\" r=\"3.2\"/><path d=\"M3.5 19.5c.6-3.3 2.8-5 5.5-5s4.9 1.7 5.5 5\"/><path d=\"M16 6a3 3 0 0 1 0 5.6M17.5 14.7c1.6.6 2.6 2.2 3 4.8\"/>","info":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 11v5M12 8v.1\"/>","drag":"<path d=\"M9 5.5v.1M15 5.5v.1M9 12v.1M15 12v.1M9 18.5v.1M15 18.5v.1\"/>"};
  var NS = 'http://www.w3.org/2000/svg';
  function ensureSprite() {
    var s = '';
    for (var k in ICONS) if (!document.getElementById('i-' + k)) s += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + ICONS[k] + '</symbol>';
    if (s) document.body.insertAdjacentHTML('afterbegin', '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' + s + '</defs></svg>');
  }
  var ic = function (n, x, y, s) { return '<use href="#i-' + n + '" x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '"/>'; };
  var motionOn = function () { return document.documentElement.getAttribute('data-motion') !== 'off'; };

  /* ---------- shared animation loop ---------- */
  var live = [], raf = 0, t0 = performance.now();
  function tick(now) {
    raf = 0;
    var any = false;
    for (var i = 0; i < live.length; i++) {
      var c = live[i];
      if (c.visible && motionOn() && !document.hidden) { c.frame((now - t0) / 1000); any = true; }
    }
    if (any) raf = requestAnimationFrame(tick);
  }
  function wake() { if (!raf) raf = requestAnimationFrame(tick); }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { var c = e.target.__dg; if (c) { c.visible = e.isIntersecting; if (c.visible) { c.enter && c.enter(); wake(); } } });
  }, { rootMargin: '80px' }) : null;
  document.addEventListener('ul:motion', function () { live.forEach(function (c) { c.settle && c.settle(!motionOn()); }); wake(); });
  document.addEventListener('visibilitychange', wake);

  function reg(el, ctl) {
    el.__dg = ctl; ctl.visible = !io; live.push(ctl);
    if (io) io.observe(el);
    if (!motionOn() && ctl.settle) ctl.settle(true);
    wake();
    return ctl;
  }
  function pt(path, f) { var L = path.getTotalLength(); return path.getPointAtLength(Math.max(0, Math.min(1, f)) * L); }
  var ease = function (x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };


  /* ---------- travelling dots as composited HTML overlays (no SVG repaint per frame: transform only) ---------- */
  var geo = new WeakMap(), ro = window.ResizeObserver ? new ResizeObserver(function (es) { es.forEach(function (e) { geo.delete(e.target); if (e.target.querySelector) e.target.querySelectorAll('svg').forEach(function (v) { geo.delete(v); }); }); }) : null;
  function geoOf(wrap, svg) {
    var g = geo.get(svg);
    if (!g) { var vb = svg.viewBox.baseVal, rs = svg.getBoundingClientRect(), rw = wrap.getBoundingClientRect(), w = rs.width; g = { k: vb && vb.width ? w / vb.width : 0, x: rs.left - rw.left, y: rs.top - rw.top }; if (!g.k) return g; geo.set(svg, g); if (ro) { ro.observe(svg); ro.observe(wrap); geo.set(wrap, 1); } }
    return g;
  }
  function moveDot(c, x, y) {
    var o = c.__o;
    if (!o) {
      var wrap = c.closest('.dg-wrap'); if (!wrap) { c.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')'); return; }
      o = c.__o = document.createElement('i'); o.className = 'dg-hd'; o.setAttribute('aria-hidden', 'true'); wrap.appendChild(o); c.style.display = 'none'; c.__w = wrap; c.__s = c.ownerSVGElement;
    }
    var g = geoOf(c.__w, c.__s);
    if (!g.k) { o.style.display = 'none'; return; }
    o.style.display = ''; o.style.transform = 'translate3d(' + (g.x + x * g.k - 6).toFixed(1) + 'px,' + (g.y + y * g.k - 6).toFixed(1) + 'px,0)';
  }

  /* ---------- generic dots travelling on paths ---------- */
  function dotsCtl(svg, specs) {
    // specs: [{path: SVGPathElement, dot: SVGElement, period, phase, rev}]
    return function (t) {
      specs.forEach(function (s) {
        var f = ((t / s.period) + s.phase) % 1; if (s.rev) f = 1 - f;
        var p = pt(s.path, f);
        moveDot(s.dot, p.x, p.y);
      });
    };
  }
  function staticDots(specs) {
    specs.forEach(function (s) { var p = pt(s.path, 0.5); moveDot(s.dot, p.x, p.y); });
  }

  /* ======================= 1. NETWORK (One network) ======================= */
  function node(x, y, w, h, icon, label, cls, fs) {
    return '<g class="dg-node ' + (cls || '') + '" transform="translate(' + x + ' ' + y + ')"><rect width="' + w + '" height="' + h + '" rx="22"/>' +
      ic(icon, 24, h / 2 - 16, 32) + '<text x="70" y="' + (h / 2 + fs * 0.33) + '" font-size="' + fs + '">' + label + '</text></g>';
  }
  function edge(d, badges, tone) {
    var b = '';
    badges.forEach(function (q) { b += '<g class="dg-badge" transform="translate(' + q[0] + ' ' + q[1] + ')"><circle r="19"/>' + ic(q[2], -10, -10, 20) + '</g>'; });
    return '<g class="dg-edge ' + (tone || '') + '"><path class="dg-track" d="' + d + '"/>' + b +
      '<circle class="dg-dot" r="5"/><circle class="dg-dot dg-dot--b" r="5"/></g>';
  }
  function network(el, o) {
    var wide = '<svg class="dg dg--wide" viewBox="0 0 1200 640" role="img" aria-label="E-Vuze network: patient app, pharmacy, hospital and admin all connect through one platform" focusable="false">' +
      edge('M250 340C362 340 362 340 475 340', [[306, 340, 'search'], [362, 340, 'bag'], [418, 340, 'bell']]) +
      edge('M725 340C838 340 838 150 950 150', [[838, 245, 'box']]) +
      edge('M725 340C838 340 838 530 950 530', [[810, 392, 'cal'], [866, 484, 'video']]) +
      edge('M600 112V280', [[600, 196, 'shield']]) +
      node(30, 292, 220, 96, 'phone', 'Patient app', '', 24) + node(475, 280, 250, 120, 'leaf', 'E-Vuze', 'dg-hub', 30) +
      node(950, 102, 220, 96, 'pharm', 'Pharmacy', '', 24) + node(950, 482, 220, 96, 'hosp', 'Hospital', '', 24) + node(500, 28, 200, 84, 'shield', 'Admin', '', 24) + '</svg>';
    var tall = '<svg class="dg dg--tall" viewBox="0 0 360 820" role="img" aria-label="E-Vuze network: patient app, pharmacy, hospital and admin all connect through one platform" focusable="false">' +
      edge('M180 104V196', [[180, 150, 'shield']]) + edge('M180 316V420', [[180, 368, 'search']]) +
      edge('M305 256C346 256 346 590 290 590', [[337, 420, 'box']]) + edge('M55 256C14 256 14 730 70 730', [[23, 490, 'video']]) +
      node(70, 20, 220, 84, 'shield', 'Admin', '', 24) + node(55, 196, 250, 120, 'leaf', 'E-Vuze', 'dg-hub', 30) +
      node(70, 420, 220, 96, 'phone', 'Patient app', '', 24) + node(70, 542, 220, 96, 'pharm', 'Pharmacy', '', 24) + node(70, 682, 220, 96, 'hosp', 'Hospital', '', 24) + '</svg>';
    el.innerHTML = wide + tall;
    var specs = [];
    el.querySelectorAll('.dg-edge').forEach(function (g, i) {
      var p = g.querySelector('.dg-track'), d = g.querySelectorAll('.dg-dot');
      specs.push({ path: p, dot: d[0], period: 3.6, phase: (i * 0.17) % 1 }, { path: p, dot: d[1], period: 3.6, phase: (i * 0.17 + 0.5) % 1, rev: true });
    });
    var f = dotsCtl(el, specs);
    // lit-node sequence: one node at a time (class toggle, opacity/transform only in CSS)
    var nodes = el.querySelectorAll('.dg--wide .dg-node, .dg--tall .dg-node'), last = -1;
    return reg(el, { frame: function (t) { f(t); var k = Math.floor(t / 1.6) % 5; if (k !== last) { last = k; el.setAttribute('data-lit', k); } }, settle: function (on) { if (on) { staticDots(specs); el.setAttribute('data-lit', '-1'); } } });
  }

  /* ======================= 2. ORBIT ======================= */
  function orbit(el, o) {
    var items = [['phone', 'Patient app', 0, 1], ['pharm', 'Pharmacy', 2.094, 1], ['hosp', 'Hospital', 4.189, 1], ['shield', 'Admin', 1, 0.6]];
    var CF = { wide: { vb: [1000, 640], c: [500, 320], rx: 250, ry: 176, w: 78, h: 28, fs: 17, hub: 84 }, tall: { vb: [400, 560], c: [200, 280], rx: 108, ry: 212, w: 64, h: 24, fs: 14, hub: 56 } };
    function build(m, cls) {
      var c = CF[m], s = '<svg class="dg ' + cls + '" viewBox="0 0 ' + c.vb[0] + ' ' + c.vb[1] + '" role="img" aria-label="Patient app, pharmacy, hospital and admin orbiting one E-Vuze platform" focusable="false">' +
        '<ellipse class="dg-ring" cx="' + c.c[0] + '" cy="' + c.c[1] + '" rx="' + c.rx + '" ry="' + c.ry + '"/><ellipse class="dg-ring" cx="' + c.c[0] + '" cy="' + c.c[1] + '" rx="' + c.rx * 0.6 + '" ry="' + c.ry * 0.6 + '"/>';
      items.forEach(function (it, i) { s += '<line class="dg-spoke" x1="' + c.c[0] + '" y1="' + c.c[1] + '" x2="' + c.c[0] + '" y2="' + c.c[1] + '"/>'; });
      s += '<g class="dg-node dg-hub dg-hubc"><circle cx="' + c.c[0] + '" cy="' + c.c[1] + '" r="' + c.hub + '"/>' + ic('leaf', c.c[0] - 16, c.c[1] - 34, 32) + '<text x="' + c.c[0] + '" y="' + (c.c[1] + 26) + '" text-anchor="middle" font-size="' + (c.fs + 6) + '">E-Vuze</text></g>';
      items.forEach(function (it) { s += '<g class="dg-node dg-orb"><rect x="' + -c.w + '" y="' + -c.h + '" width="' + c.w * 2 + '" height="' + c.h * 2 + '" rx="' + c.h + '"/>' + ic(it[0], -c.w + 14, -11, 22) + '<text x="' + (-c.w + 44) + '" y="' + (c.fs * 0.35) + '" font-size="' + c.fs + '">' + it[1] + '</text></g>'; });
      return s + '</svg>';
    }
    el.innerHTML = build('wide', 'dg--wide') + build('tall', 'dg--tall');
    var views = [['wide', el.querySelector('.dg--wide')], ['tall', el.querySelector('.dg--tall')]].map(function (v) { return { c: CF[v[0]], orbs: v[1].querySelectorAll('.dg-orb'), spokes: v[1].querySelectorAll('.dg-spoke') }; });
    function place(t) {
      views.forEach(function (v) { items.forEach(function (it, i) {
        var a = it[2] + t * (i === 3 ? -0.18 : 0.12), x = v.c.c[0] + Math.cos(a) * v.c.rx * it[3], y = v.c.c[1] + Math.sin(a) * v.c.ry * it[3];
        v.orbs[i].setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')');
        v.spokes[i].setAttribute('x2', x.toFixed(1)); v.spokes[i].setAttribute('y2', y.toFixed(1)); }); });
    }
    place(0.4);
    return reg(el, { frame: place, settle: function (on) { if (on) place(0.4); } });
  }

  /* ======================= 3. LAYERS ======================= */
  function layers(el) {
    var L = [
      { t: 'People', ic: 'users', chips: ['Patient app', 'Pharmacy', 'Hospital', 'Admin'] },
      { t: 'Services', ic: 'layers', chips: ['Search', 'Orders', 'Visits', 'Consent', 'Verification', 'Reminders'] },
      { t: 'Platform', ic: 'shield', chips: ['One API', 'One database', 'Staging only'] },
    ];
    function build(m) {
      var wide = m === 'wide', VW = wide ? 1000 : 400, SL = wide ? 146 : 200, GAP = wide ? 34 : 30, s = '<svg class="dg dg--' + m + '" viewBox="0 0 ' + VW + ' ' + (L.length * (SL + GAP) + 20) + '" role="img" aria-label="Three layers: people, services and one platform" focusable="false">';
      L.forEach(function (l, i) {
        var y = 10 + i * (SL + GAP), inset = wide ? 40 : 12;
        s += '<g class="dg-lay" data-i="' + i + '" transform="translate(0 ' + y + ')"><rect class="dg-slab" x="' + inset + '" y="0" width="' + (VW - 2 * inset) + '" height="' + SL + '" rx="28"/>' +
          '<g class="dg-laytitle">' + ic(l.ic, wide ? 70 : 34, 18, 26) + '<text x="' + (wide ? 104 : 68) + '" y="38" font-size="' + (wide ? 20 : 19) + '">' + l.t + '</text></g>';
        var n = l.chips.length;
        if (wide) { var w = Math.min(176, 700 / n - 10), tot = n * w + (n - 1) * 10, x0 = 500 - tot / 2 + 40;
          l.chips.forEach(function (c, k) { s += '<g class="dg-chip" transform="translate(' + (x0 + k * (w + 10)).toFixed(0) + ' 72)"><rect width="' + w.toFixed(0) + '" height="44" rx="22"/><text x="' + (w / 2).toFixed(0) + '" y="28" text-anchor="middle" font-size="15">' + c + '</text></g>'; }); }
        else { var cw = 168;
          l.chips.forEach(function (c, k) { var col = k % 2, row = Math.floor(k / 2); s += '<g class="dg-chip" transform="translate(' + (24 + col * (cw + 16)) + ' ' + (72 + row * 42) + ')"><rect width="' + cw + '" height="34" rx="17"/><text x="' + (cw / 2) + '" y="22" text-anchor="middle" font-size="14">' + c + '</text></g>'; }); }
        s += '</g>';
      });
      s += '<path class="dg-track dg-lt" d="M' + VW / 2 + ' 60V' + (L.length * (SL + GAP) - 30) + '" style="opacity:0"/><circle class="dg-dot" r="5"/><circle class="dg-dot dg-dot--b" r="5"/></svg>';
      return s;
    }
    el.innerHTML = build('wide') + build('tall');
    var lays = el.querySelectorAll('.dg-lay'), spec = [], last = -1;
    el.querySelectorAll('svg').forEach(function (sv) { var p = sv.querySelector('.dg-lt'), d = sv.querySelectorAll('.dg-dot'); spec.push({ path: p, dot: d[0], period: 3, phase: 0 }, { path: p, dot: d[1], period: 3, phase: .5, rev: true }); });
    var f = dotsCtl(el, spec);
    function set(k) { lays.forEach(function (l) { l.classList.toggle('is-on', +l.getAttribute('data-i') === k); }); }
    lays.forEach(function (l) { l.addEventListener('pointerenter', function () { set(+l.getAttribute('data-i')); }); });
    set(0);
    return reg(el, { frame: function (t) { f(t); var k = Math.floor(t / 2.4) % 3; if (k !== last) { last = k; set(k); } }, settle: function (on) { if (on) { staticDots(spec); set(-1); } } });
  }

  /* ======================= 4. ROUTE (stylised Rwanda) ======================= */
  var OUT = [[29.27, -1.67], [29.58, -1.39], [29.83, -1.38], [30.05, -1.13], [30.36, -1.05], [30.47, -1.07], [30.75, -1.4], [30.80, -1.72], [30.89, -2.07], [30.78, -2.31], [30.55, -2.40], [30.30, -2.33], [30.05, -2.42], [29.85, -2.72], [29.60, -2.84], [29.35, -2.82], [29.10, -2.68], [28.91, -2.47], [28.86, -2.34], [29.05, -2.05], [29.10, -1.85]];
  var PL = [['Patient', 'phone', 29.63, -1.50], ['E-Vuze', 'leaf', 30.06, -1.95], ['Pharmacy', 'pharm', 30.5, -1.95], ['Hospital', 'hosp', 29.74, -2.60], ['Admin', 'shield', 30.3, -2.22]];
  function proj(lon, lat) { return [90 + (lon - 28.8) * 330, 50 + (-1.0 - lat) * 330]; }
  function route(el, o) {
    o = o || {};
    var pts = OUT.map(function (p) { return proj(p[0], p[1]); });
    var d = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L');
    d += 'Z';
    var P = PL.map(function (p) { return proj(p[2], p[3]); });
    var segs = '', rd = '';
    for (var k = 0; k < P.length - 1; k++) {
      var a = P[k], b = P[k + 1], mx = (a[0] + b[0]) / 2 + (k % 2 ? 26 : -26), my = (a[1] + b[1]) / 2 + (k % 2 ? -18 : 18);
      var seg = 'M' + a[0].toFixed(0) + ' ' + a[1].toFixed(0) + 'Q' + mx.toFixed(0) + ' ' + my.toFixed(0) + ' ' + b[0].toFixed(0) + ' ' + b[1].toFixed(0);
      segs += '<path class="dg-seg" data-k="' + k + '" d="' + seg + '"/>'; rd += (k ? seg.replace(/^M[^Q]+/, '') : seg);
    }
    var s = '<svg class="dg dg--map" viewBox="0 0 880 700" role="img" aria-label="Sample route across a stylised outline of Rwanda: patient, E-Vuze in Kigali, pharmacy, hospital, admin. Places are illustrative." focusable="false">' +
      '<defs><clipPath id="rw"><path d="' + d + '"/></clipPath></defs><path class="dg-land" d="' + d + '"/><g clip-path="url(#rw)" class="dg-contours">';
    for (var c = 1; c <= 9; c++) s += '<ellipse cx="' + (330 + c * 3) + '" cy="' + (330 + c * 2) + '" rx="' + (c * 38) + '" ry="' + (c * 27) + '" transform="rotate(-18 330 330)"/>';
    s += '</g><path class="dg-border" d="' + d + '"/><path class="dg-track" id="rt" d="' + rd + '" style="opacity:0"/>' + segs;
    PL.forEach(function (p, i) { s += '<g class="dg-stop" data-k="' + i + '" transform="translate(' + P[i][0].toFixed(0) + ' ' + P[i][1].toFixed(0) + ')"><circle class="dg-pulse" r="22"/><circle class="dg-pin" r="17"/>' + ic(p[1], -9, -9, 18) + '<text class="dg-lab" x="' + (i === 2 || i === 4 ? 28 : -28) + '" y="8" text-anchor="' + (i === 2 || i === 4 ? 'start' : 'end') + '" font-size="24">' + p[0] + '</text></g>'; });
    s += '<circle class="dg-dot" id="rdot" r="6"/></svg><p class="dg-note">Sample route. Stylised outline.</p>';
    el.innerHTML = s;
    var rt = el.querySelector('#rt'), dot = el.querySelector('#rdot'), segEls = el.querySelectorAll('.dg-seg'), stops = el.querySelectorAll('.dg-stop');
    function paint(p) {
      var n = segEls.length, q = p * n;
      segEls.forEach(function (sg, i) { sg.style.opacity = q >= i + 1 ? 1 : q > i ? 0.35 + 0.65 * (q - i) : 0.12; });
      stops.forEach(function (st, i) { st.classList.toggle('is-on', q >= i - 0.02); });
      var q2 = pt(rt, p); moveDot(dot, q2.x, q2.y);
    }
    var ctl = { progress: 0, ext: false, setProgress: function (p) { ctl.ext = true; paint(p); },
      frame: function (t) { if (!ctl.ext) paint(ease((t % 9) / 9)); }, settle: function (on) { if (on) paint(1); } };
    paint(1); return reg(el, ctl);
  }

  /* ======================= 5. JOURNEY ======================= */
  function journey(el) {
    var st = [['search', 'Find', 'Stock nearby', '07:40'], ['bag', 'Reserve', 'Pickup or delivery', '07:44'], ['cal', 'Book', 'Visit or video', '10:15'], ['video', 'Visit', 'Not proven in a real call', '15:00'], ['bell', 'Remember', 'Dose reminders', '20:00']];
    var w = '<svg class="dg dg--wide" viewBox="0 0 1200 420" role="img" aria-label="A sample day: find, reserve, book, visit, remember" focusable="false"><path class="dg-track dg-jline" d="M60 210H1140"/>';
    st.forEach(function (x, i) { var X = 120 + i * 240, up = i % 2 === 0;
      w += '<g class="dg-jstop" transform="translate(' + X + ' 210)"><line class="dg-jtick" x1="0" x2="0" y1="0" y2="' + (up ? -70 : 70) + '"/><circle class="dg-pin" r="24"/>' + ic(x[0], -11, -11, 22) +
        '<g transform="translate(0 ' + (up ? -150 : 78) + ')"><rect class="dg-jcard" x="-104" width="208" height="72" rx="18"/><text class="dg-jt" x="0" y="28" text-anchor="middle" font-size="20">' + x[1] + '</text><text class="dg-js" x="0" y="52" text-anchor="middle" font-size="14">' + x[2] + '</text></g>' +
        '<text class="dg-jtime" x="0" y="' + (up ? 46 : -34) + '" text-anchor="middle" font-size="14">' + x[3] + '</text></g>'; });
    w += '<circle class="dg-dot" r="6"/></svg>';
    var t = '<svg class="dg dg--tall" viewBox="0 0 360 ' + (st.length * 118 + 30) + '" role="img" aria-label="A sample day: find, reserve, book, visit, remember" focusable="false"><path class="dg-track dg-jline" d="M50 40V' + (st.length * 118 - 20) + '"/>';
    st.forEach(function (x, i) { t += '<g class="dg-jstop" transform="translate(50 ' + (60 + i * 118) + ')"><circle class="dg-pin" r="24"/>' + ic(x[0], -11, -11, 22) + '<text class="dg-jt" x="46" y="-2" font-size="20">' + x[1] + '</text><text class="dg-js" x="46" y="22" font-size="14">' + x[2] + '</text><text class="dg-jtime" x="46" y="42" font-size="13">' + x[3] + '</text></g>'; });
    t += '<circle class="dg-dot" r="6"/></svg><p class="dg-note">Sample day. Times are illustrative.</p>';
    el.innerHTML = w + t;
    var svs = el.querySelectorAll('svg'), dw = svs[0].querySelector('.dg-dot'), dt = svs[1].querySelector('.dg-dot'), sw = svs[0].querySelectorAll('.dg-jstop'), stt = svs[1].querySelectorAll('.dg-jstop');
    function paint(p) { var x = 60 + p * 1080; moveDot(dw, x, 210); var y = 40 + p * (st.length * 118 - 60); moveDot(dt, 50, y);
      sw.forEach(function (g, i) { g.classList.toggle('is-on', x >= 120 + i * 240 - 8); }); stt.forEach(function (g, i) { g.classList.toggle('is-on', y >= 60 + i * 118 - 8); }); }
    var ctl = { ext: false, setProgress: function (p) { ctl.ext = true; paint(p); }, frame: function (t2) { if (!ctl.ext) paint(ease((t2 % 10) / 10)); }, settle: function (on) { if (on) paint(1); } };
    paint(1); return reg(el, ctl);
  }

  /* ======================= 6. FLOWS (How it works) ======================= */
  var FLOWS = {
    delivery: { title: 'From request to delivery', lanes: ['Patient', 'E-Vuze', 'Pharmacy'], steps: [[0, 'Search', 'search'], [1, 'Stock list', 'layers'], [0, 'Reserve', 'bag'], [2, 'Confirms', 'check'], [1, 'Notifies', 'bell'], [0, 'Pickup or delivery', 'box']] },
    visit: { title: 'Appointment and video', lanes: ['Patient', 'E-Vuze', 'Hospital'], steps: [[0, 'Pick a slot', 'cal'], [1, 'Booking', 'layers'], [2, 'Doctor confirms', 'check'], [1, 'Join link', 'route'], [0, 'Video visit', 'video']], note: 'Video not proven in a real call' },
    remind: { title: 'Reminders', lanes: ['Patient', 'E-Vuze', 'Phone'], steps: [[0, 'Order or visit', 'bag'], [1, 'Reminder set', 'clock'], [1, 'At the time', 'clock'], [2, 'Phone alert', 'bell'], [0, 'Taken', 'pill']], note: 'Phone alerts not yet tested on real devices' },
  };
  function flow(el, o) {
    var F = FLOWS[o.kind || 'delivery'], n = F.steps.length, aria = F.title + ': ' + F.steps.map(function (x) { return x[1]; }).join(', ');
    function build(m) {
      var wide = m === 'wide', W = wide ? 1000 : 360, LH = wide ? 116 : 0, H, pts = [], s;
      if (wide) { H = 40 + F.lanes.length * LH; } else { H = 60 + n * 84; }
      s = '<svg class="dg dg--' + m + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + aria + '" focusable="false">';
      if (wide) {
        F.lanes.forEach(function (l, i) { s += '<g transform="translate(0 ' + (20 + i * LH) + ')"><rect class="dg-lane" x="4" y="0" width="' + (W - 8) + '" height="' + (LH - 10) + '" rx="20"/><text class="dg-lanet" x="20" y="24" font-size="13">' + l.toUpperCase() + '</text></g>'; });
        pts = F.steps.map(function (st, i) { return [140 + i * 760 / (n - 1), 20 + st[0] * LH + 56]; });
      } else {
        F.lanes.forEach(function (l, i) { s += '<rect class="dg-lane" x="' + (8 + i * 116) + '" y="8" width="108" height="' + (H - 16) + '" rx="20"/><text class="dg-lanet" x="' + (62 + i * 116) + '" y="30" text-anchor="middle" font-size="12">' + l.toUpperCase() + '</text>'; });
        pts = F.steps.map(function (st, i) { return [62 + st[0] * 116, 76 + i * 84]; });
      }
      var pd = 'M' + pts[0][0] + ' ' + pts[0][1];
      for (var i = 1; i < n; i++) { var a = pts[i - 1], b = pts[i]; if (wide) { var mx = (a[0] + b[0]) / 2; pd += 'C' + mx + ' ' + a[1] + ' ' + mx + ' ' + b[1] + ' ' + b[0] + ' ' + b[1]; } else { var my = (a[1] + b[1]) / 2; pd += 'C' + a[0] + ' ' + my + ' ' + b[0] + ' ' + my + ' ' + b[0] + ' ' + b[1]; } }
      s += '<path class="dg-track dg-ftrack" d="' + pd + '"/>';
      F.steps.forEach(function (st, i) { s += '<g class="dg-fstep" transform="translate(' + pts[i][0].toFixed(0) + ' ' + pts[i][1].toFixed(0) + ')"><circle class="dg-pin" r="22"/>' + ic(st[2], -10, -10, 20) + '<text class="dg-fl" x="0" y="' + (wide ? 40 : 40) + '" text-anchor="middle" font-size="' + (wide ? 14.5 : 12.5) + '">' + st[1] + '</text></g>'; });
      return s + '<circle class="dg-dot" r="6"/></svg>';
    }
    el.innerHTML = build('wide') + build('tall') + (F.note ? '<p class="dg-note">' + F.note + '.</p>' : '');
    var V = [].map.call(el.querySelectorAll('svg'), function (sv) { return { ft: sv.querySelector('.dg-ftrack'), fd: sv.querySelector('.dg-dot'), steps: sv.querySelectorAll('.dg-fstep') }; });
    function paint(p) { V.forEach(function (v) { var q = pt(v.ft, p); moveDot(v.fd, q.x, q.y); v.steps.forEach(function (g, i) { g.classList.toggle('is-on', p * (n - 1) >= i - 0.05); }); }); }
    var ctl = { ext: false, setProgress: function (p) { ctl.ext = true; paint(p); }, frame: function (t) { if (!ctl.ext) paint(ease((t % 8) / 8)); }, settle: function (on) { if (on) paint(1); } };
    paint(1); return reg(el, ctl);
  }

  /* ======================= 7. ROADMAP (metro line) ======================= */
  var RM = [
    ['done', ['Medicine search', 'Reserve and delivery', 'Verification', 'Visit booking', 'Consent codes']],
    ['now', ['Patient app beta', 'Video visits', 'Phone alerts', 'French, Kinyarwanda']],
    ['next', ['Pharmacy pilot', 'Doctor apps', 'Email to users', 'Online payments', 'MOH and FDA']],
  ];
  var RMZ = { done: 'Built and tested', now: 'In progress', next: 'Coming next' };
  function roadmap(el, o) {
    var flat = []; RM.forEach(function (g) { g[1].forEach(function (t) { flat.push([g[0], t]); }); });
    var n = flat.length, W = 1400, H = 250, s = '<svg class="dg dg--rm dg--wide" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Roadmap: five built, four in progress, five coming next" focusable="false"><path class="dg-track dg-rmline" d="M40 130H1360"/>';
    flat.forEach(function (f, i) { var x = 70 + i * (1260 / (n - 1)), up = i % 2 === 0; s += '<g class="dg-rms dg-rms--' + f[0] + '" transform="translate(' + x.toFixed(0) + ' 130)"><line class="dg-jtick" y1="0" y2="' + (up ? -40 : 40) + '"/><circle class="dg-rmd" r="13"/>' + (f[0] === 'done' ? ic('check', -8, -8, 16) : '') + '<text x="0" y="' + (up ? -64 : 78) + '" text-anchor="middle" font-size="14.5">' + f[1] + '</text></g>'; });
    var run = 0; RM.forEach(function (g) { var a = 70 + run * (1260 / (n - 1)), b = 70 + (run + g[1].length - 1) * (1260 / (n - 1)); s += '<text class="dg-zone dg-zone--' + g[0] + '" x="' + ((a + b) / 2).toFixed(0) + '" y="18" text-anchor="middle" font-size="13">' + RMZ[g[0]].toUpperCase() + '</text>'; run += g[1].length; });
    s += '</svg>';
    var m = 60 * 0; // tall variant
    var t = '<svg class="dg dg--rm dg--tall" viewBox="0 0 360 ' + (n * 62 + 70) + '" role="img" aria-label="Roadmap: five built, four in progress, five coming next" focusable="false"><path class="dg-track dg-rmline" d="M60 50V' + (n * 62 + 30) + '"/>';
    flat.forEach(function (f, i) { var y = 70 + i * 62; t += '<g class="dg-rms dg-rms--' + f[0] + '" transform="translate(60 ' + y + ')"><circle class="dg-rmd" r="13"/>' + (f[0] === 'done' ? ic('check', -8, -8, 16) : '') + '<text x="34" y="5" font-size="16">' + f[1] + '</text></g>'; });
    t += '</svg>'; el.innerHTML = s + t;
    var ds = el.querySelectorAll('.dg-rms'), last = -1;
    return reg(el, { frame: function (tm) { var k = Math.floor(tm / 0.35) % (n + 4); if (k !== last) { last = k; ds.forEach(function (g, i) { g.classList.toggle('is-ping', i === k); }); } }, settle: function (on) { if (on) ds.forEach(function (g) { g.classList.remove('is-ping'); }); } });
  }

  /* ======================= 8. PRINCIPLES (rings) ======================= */
  function rings(el) {
    var P = [['We say where', 'things stand', 'Staging, beta, or planned.'], ['Built for', 'Rwanda', 'English now, more later.'], ['Careful with', 'health data', 'Consent first.']];
    function build(m) {
      if (m === 'tall') {
        var t = '<svg class="dg dg--tall" viewBox="0 0 360 470" role="img" aria-label="Three principles around one core: say where things stand, built for Rwanda, careful with health data" focusable="false"><path class="dg-track" d="M60 70V400"/>' +
          '<g class="dg-node dg-hub dg-hubc" transform="translate(60 44)"><circle r="30"/>' + ic('leaf', -12, -12, 24) + '</g><text x="110" y="50" font-size="20">E-Vuze</text>';
        P.forEach(function (p, i) { var y = 150 + i * 120;
          t += '<g transform="translate(60 ' + y + ')"><circle class="dg-rc" data-i="' + i + '" r="44"/>' + ic(['shield', 'pin', 'leaf'][i], -12, -12, 24) + '</g><text class="dg-rth" x="124" y="' + (y - 4) + '" font-size="18">' + p[0] + ' ' + p[1] + '</text><text class="dg-rts" x="124" y="' + (y + 20) + '" font-size="14">' + p[2] + '</text>'; });
        return t + '</svg>';
      }
      var C = [[380, 270], [620, 270], [500, 400]], R = 200, TX = [[290, 190], [710, 190], [500, 520]], fs = 19, ss = 14.5;
      var s = '<svg class="dg dg--wide" viewBox="0 0 1000 620" role="img" aria-label="Three principles overlap around one core: say where things stand, built for Rwanda, careful with health data" focusable="false">';
      C.forEach(function (c, i) { s += '<circle class="dg-rc" data-i="' + i + '" cx="' + c[0] + '" cy="' + c[1] + '" r="' + R + '"/>'; });
      var hc = [500, 318];
      s += '<g class="dg-node dg-hub dg-hubc"><circle cx="' + hc[0] + '" cy="' + hc[1] + '" r="50"/>' + ic('leaf', hc[0] - 12, hc[1] - 24, 24) + '<text x="' + hc[0] + '" y="' + (hc[1] + 30) + '" text-anchor="middle" font-size="15">E-Vuze</text></g>';
      P.forEach(function (p, i) { s += '<text class="dg-rth" x="' + TX[i][0] + '" y="' + TX[i][1] + '" text-anchor="middle" font-size="' + fs + '">' + p[0] + '</text><text class="dg-rth" x="' + TX[i][0] + '" y="' + (TX[i][1] + fs + 3) + '" text-anchor="middle" font-size="' + fs + '">' + p[1] + '</text><text class="dg-rts" x="' + TX[i][0] + '" y="' + (TX[i][1] + fs * 2 + 10) + '" text-anchor="middle" font-size="' + ss + '">' + p[2] + '</text>'; });
      return s + '</svg>';
    }
    el.innerHTML = build('wide') + build('tall');
    var g = el.querySelectorAll('.dg-rc'), last = -1;
    return reg(el, { frame: function (t) { var k = Math.floor(t / 2.2) % 3; if (k !== last) { last = k; g.forEach(function (x) { x.classList.toggle('is-on', +x.getAttribute('data-i') === k); }); } }, settle: function (on) { if (on) g.forEach(function (x) { x.classList.remove('is-on'); }); } });
  }

  var TYPES = { network: network, orbit: orbit, layers: layers, route: route, journey: journey, flow: flow, roadmap: roadmap, rings: rings };
  window.ULD = {
    mount: function (el, type, o) { ensureSprite(); el.classList.add('dg-wrap'); if (o && o.theme) el.setAttribute('data-theme', o.theme); return TYPES[type](el, o || {}); },
    auto: function () { document.querySelectorAll('[data-dg]').forEach(function (el) { if (el.__dg) return; var o = { kind: el.getAttribute('data-kind'), theme: el.getAttribute('data-theme') }; ULD.mount(el, el.getAttribute('data-dg'), o); }); },
    types: Object.keys(TYPES),
  };
})();
