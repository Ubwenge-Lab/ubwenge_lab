(function () {
  var d = document, $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  /* portals: sticky stage follows the text block in view */
  var blocks = $$('.pblock'), imgs = $$('.pframe img'), pn = $('#pname');
  if (blocks.length && 'IntersectionObserver' in window) {
    var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; var id = e.target.dataset.p; blocks.forEach(function (b) { b.classList.toggle('act', b === e.target); }); imgs.forEach(function (i) { i.classList.toggle('on', i.dataset.p === id); }); if (pn) pn.textContent = e.target.dataset.name; }); }, { rootMargin: '-42% 0px -42% 0px' });
    blocks.forEach(function (b) { o.observe(b); });
  }
  /* phone app */
  var app = $('[data-app]'); if (!app) return;
  var data = JSON.parse($('#appdata').textContent), steps = $$('.step', app), shots = $$('.phone img', app), cap = $('#appcap'), chips = $('#appchips'), note = $('#appnote'), dots = $('#appdots');
  function show(i, j) {
    var s = data[i]; steps.forEach(function (b, k) { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
    var f = s.fr[j || 0]; shots.forEach(function (im) { im.classList.toggle('on', im.dataset.f === f); });
    cap.textContent = s.t; chips.innerHTML = s.ch.map(function (c) { return '<span class="chip chip--beta">' + c + '</span>'; }).join(''); note.textContent = s.note || '';
    dots.innerHTML = s.fr.length > 1 ? s.fr.map(function (_, k) { return '<button type="button" role="tab" aria-selected="' + (k === (j || 0)) + '" aria-label="Screen ' + (k + 1) + ' of ' + s.fr.length + '"></button>'; }).join('') : '';
    $$('button', dots).forEach(function (b, k) { b.addEventListener('click', function () { show(i, k); }); });
    app._i = i;
  }
  steps.forEach(function (b, i) {
    b.addEventListener('click', function () { show(i, 0); });
    b.addEventListener('keydown', function (e) { var n = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0; if (n) { var t = (i + n + steps.length) % steps.length; show(t, 0); steps[t].focus(); e.preventDefault(); } });
  });
  show(0, 0);
})();
