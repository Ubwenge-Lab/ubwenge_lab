/* Family B behaviour: magnetic dock, draggable tilting card stack, stacked-sheet offsets. Transform/opacity only. */
(function () {
  'use strict';
  var doc = document, UL = window.UL;
  UL.smooth();
  /* dock magnification (idea: macOS dock / React Bits Dock; own implementation) */
  var dock = doc.getElementById('dock');
  if (dock && !UL.coarse) {
    var items = [].slice.call(dock.querySelectorAll('.dk')), raf = 0, mx = null;
    function mag() { raf = 0; items.forEach(function (it) { var r = it.getBoundingClientRect(), c = r.left + r.width / 2, d = mx == null ? 999 : Math.abs(mx - c), s = mx == null ? 1 : 1 + 0.45 * Math.max(0, 1 - d / 110); it.style.transform = s > 1.005 ? 'translate3d(0,' + (-(s - 1) * 18).toFixed(1) + 'px,0) scale(' + s.toFixed(3) + ')' : ''; }); }
    dock.addEventListener('pointermove', function (e) { if (!UL.motion()) return; mx = e.clientX; if (!raf) raf = requestAnimationFrame(mag); });
    dock.addEventListener('pointerleave', function () { mx = null; if (!raf) raf = requestAnimationFrame(mag); });
  }
  /* card stack */
  var stk = doc.getElementById('stk');
  if (stk) {
    var list = stk.querySelector('.stk__l'), cards = [].slice.call(list.children), order = cards.slice(), drag = null, auto = 0, busy = false;
    function layout(animate) {
      order.forEach(function (c, i) {
        var rot = [0, -3.5, 3, -6][i] || 0, ty = i * 14, sc = 1 - i * 0.045;
        c.style.transition = animate ? 'transform .55s cubic-bezier(.22,1,.36,1)' : 'none';
        c.style.zIndex = String(10 - i);
        c.style.transform = 'translate3d(' + (i * 6) + 'px,' + ty + 'px,0) rotate(' + rot + 'deg) scale(' + sc.toFixed(3) + ')';
        c.setAttribute('aria-hidden', i === 0 ? 'false' : 'true');
      });
    }
    function next(dir) {
      if (busy) return; busy = true; var top = order[0];
      top.style.transition = 'transform .45s cubic-bezier(.4,0,.6,1)'; top.style.transform = 'translate3d(' + (dir || 1) * 460 + 'px,-30px,0) rotate(' + (dir || 1) * 18 + 'deg)';
      setTimeout(function () { order.push(order.shift()); top.style.transition = 'none'; layout(false); requestAnimationFrame(function () { layout(true); busy = false; }); }, 420);
    }
    layout(false);
    cards.forEach(function (c) {
      c.addEventListener('pointerdown', function (e) { if (c !== order[0] || busy) return; drag = { x: e.clientX, y: e.clientY, t: performance.now() }; c.classList.add('is-drag'); c.setPointerCapture(e.pointerId); c.style.transition = 'none'; });
      c.addEventListener('pointermove', function (e) {
        if (drag && c === order[0]) { var dx = e.clientX - drag.x, dy = e.clientY - drag.y; c.style.transform = 'translate3d(' + dx + 'px,' + dy * 0.4 + 'px,0) rotate(' + (dx / 24).toFixed(2) + 'deg)'; }
        else if (!drag && c === order[0] && !UL.coarse && UL.motion()) { var r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; c.style.transition = 'transform .15s'; c.style.transform = 'translate3d(0,0,0) perspective(900px) rotateY(' + (px * 10).toFixed(2) + 'deg) rotateX(' + (-py * 8).toFixed(2) + 'deg)'; }
      });
      c.addEventListener('pointerleave', function () { if (!drag && c === order[0]) layout(true); });
      function end(e) { if (!drag) return; var dx = e.clientX - drag.x, v = dx / Math.max(1, performance.now() - drag.t); drag = null; c.classList.remove('is-drag'); if (Math.abs(dx) > 90 || Math.abs(v) > 0.6) next(dx > 0 ? 1 : -1); else layout(true); }
      c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
    });
    doc.getElementById('stkn').addEventListener('click', function () { next(1); });
    var io = new IntersectionObserver(function (es) { stk.__vis = es[0].isIntersecting; }); io.observe(stk);
    setInterval(function () { if (stk.__vis && UL.motion() && !drag && !doc.hidden && !stk.matches(':hover,:focus-within')) next(1); }, 4500);
  }
  /* sticky stacked sheets: top = min(stack offset, viewport - height) so tall sheets stay reachable */
  var sheets = [].slice.call(doc.querySelectorAll('.sh'));
  function place() { sheets.forEach(function (s, i) { var h = s.offsetHeight, top = Math.min(72 + i * 12, innerHeight - h); s.style.top = top + 'px'; }); }
  if (sheets.length) { place(); addEventListener('resize', place); addEventListener('load', place); if (window.ResizeObserver) { var ro = new ResizeObserver(place); sheets.forEach(function (s) { ro.observe(s); }); } }
})();
