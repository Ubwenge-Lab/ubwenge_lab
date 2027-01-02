/* One network: two lanes per link (requests out, answers back). Dots are transformed HTML (no SVG repaint).
   Paused off-screen; static dots on phones / reduced motion. */
(function () {
  var el = document.getElementById('nd'); if (!el) return;
  var root = document.documentElement, animate = root.classList.contains('fx-full'), NS = 'http://www.w3.org/2000/svg';
  var N = { pat: ['Patient app', 'Search, reserve, book', 'phone'], hub: ['E-Vuze', 'One platform', 'leaf'], ph: ['Pharmacy', 'Stock and orders', 'store'], ho: ['Hospital', 'Visits and doctors', 'hosp'], ad: ['Admin', 'Verifies both sides', 'shield'] };
  var E = [['pat', 'hub', 'Search · reserve · book', 'Stock · status · slots'], ['hub', 'ph', 'Orders · prescriptions', 'Stock updates'], ['hub', 'ho', 'Booking requests', 'Slots · doctors'], ['ad', 'hub', 'Verify', 'Verified']];
  var L = { wide: { pat: [11, 48], hub: [50, 48], ph: [89, 22], ho: [89, 74], ad: [50, 90] }, tall: { pat: [50, 9], hub: [50, 34], ph: [23, 62], ho: [77, 62], ad: [50, 90] } };
  var dots = [], raf = 0, vis = false, W, H, lanes = [];
  function ic(n) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function build() {
    el.innerHTML = ''; dots = []; lanes = []; W = el.clientWidth; H = el.clientHeight; var P = L[W < 760 ? 'tall' : 'wide'];
    var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'lines'); svg.setAttribute('aria-hidden', 'true'); el.appendChild(svg);
    var pos = {}; for (var k in P) pos[k] = [P[k][0] / 100 * W, P[k][1] / 100 * H];
    E.forEach(function (e) {
      var a = pos[e[0]], b = pos[e[1]], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len, off = 11;
      [[1, 'out', e[2], a, b], [-1, 'back', e[3], b, a]].forEach(function (s) {
        var sg = s[0], f = s[3], t = s[4], ox = nx * off * sg, oy = ny * off * sg;
        var ln = document.createElementNS(NS, 'line'); ln.setAttribute('class', s[1]); ln.setAttribute('x1', f[0] + ox); ln.setAttribute('y1', f[1] + oy); ln.setAttribute('x2', t[0] + ox); ln.setAttribute('y2', t[1] + oy); svg.appendChild(ln);
        var lb = document.createElement('span'); lb.className = 'lbl ' + (s[1] === 'out' ? 'o' : 'b'); lb.textContent = s[2]; var m = 0.5 + (W < 760 ? 0 : 0); el.appendChild(lb); var sh = Math.abs(nx) * lb.offsetWidth / 2 + Math.abs(ny) * lb.offsetHeight / 2 + 16; lb.style.left = ((f[0] + t[0]) / 2 + nx * sh * sg) + 'px'; lb.style.top = ((f[1] + t[1]) / 2 + ny * sh * sg) + 'px';
        for (var i = 0; i < 3; i++) { var dt = document.createElement('i'); dt.className = 'dot ' + (s[1] === 'out' ? 'o' : 'b'); el.appendChild(dt); dots.push({ el: dt, f: [f[0] + ox, f[1] + oy], t: [t[0] + ox, t[1] + oy], ph: i / 3 + (sg < 0 ? 0.16 : 0), len: Math.hypot(t[0] - f[0], t[1] - f[1]) }); }
      });
    });
    for (var n in N) { var nd = document.createElement('div'); nd.className = 'node' + (n === 'hub' ? ' hub' : ''); nd.style.left = pos[n][0] + 'px'; nd.style.top = pos[n][1] + 'px'; nd.innerHTML = ic(N[n][2]) + '<b>' + N[n][0] + '</b><span>' + N[n][1] + '</span>'; el.appendChild(nd); }
    place(0);
  }
  function place(t) { dots.forEach(function (d) { var p = animate ? ((t / (d.len / 120 * 1000)) + d.ph) % 1 : 0.18 + d.ph * 0.9 % 0.7; d.el.style.transform = 'translate3d(' + (d.f[0] + (d.t[0] - d.f[0]) * p).toFixed(1) + 'px,' + (d.f[1] + (d.t[1] - d.f[1]) * p).toFixed(1) + 'px,0)'; d.el.style.opacity = animate ? Math.sin(p * Math.PI).toFixed(2) : 1; }); }
  function loop(now) { raf = 0; if (!vis || document.hidden) return; place(now); raf = requestAnimationFrame(loop); }
  function go() { if (animate && vis && !raf) raf = requestAnimationFrame(loop); }
  build(); var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { build(); go(); }, 150); });
  new IntersectionObserver(function (e) { vis = e[0].isIntersecting; go(); }).observe(el);
  document.addEventListener('visibilitychange', go);
})();
