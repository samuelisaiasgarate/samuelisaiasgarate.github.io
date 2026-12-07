
// Carrusel de clientes: avanza solo, responde a las flechas y se detiene al pasar el mouse.
(function () {
  var c = document.querySelector('[data-clients]');
  if (!c) { return; }
  var track = c.querySelector('[data-clients-track]');
  var prev = c.querySelector('[data-clients-prev]');
  var next = c.querySelector('[data-clients-next]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var i = 0;
  var timer = null;

  function paso() {
    var slide = track.children[0];
    if (!slide) { return 0; }
    var gap = parseFloat(getComputedStyle(track).columnGap || 14) || 14;
    return slide.getBoundingClientRect().width + gap;
  }
  function visibles() {
    var p = paso();
    return p ? Math.max(1, Math.round(track.parentElement.clientWidth / p)) : 1;
  }
  function maximo() { return Math.max(0, track.children.length - visibles()); }

  function pintar() {
    track.style.transform = 'translateX(' + (-i * paso()) + 'px)';
    if (prev) { prev.disabled = i <= 0; }
    if (next) { next.disabled = i >= maximo(); }
  }
  function ir(delta) {
    i = Math.min(maximo(), Math.max(0, i + delta));
    if (i >= maximo()) { i = 0; }  // vuelve al inicio al terminar
    pintar();
  }

  if (next) { next.addEventListener('click', function () { ir(1); reiniciar(); }); }
  if (prev) { prev.addEventListener('click', function () { ir(-1); reiniciar(); }); }

  function reiniciar() {
    if (timer) { clearInterval(timer); }
    if (reduce) { return; }
    timer = setInterval(function () { ir(1); }, 4200);
  }

  c.addEventListener('mouseenter', function () { if (timer) { clearInterval(timer); timer = null; } });
  c.addEventListener('mouseleave', reiniciar);
  c.addEventListener('focusin', function () { if (timer) { clearInterval(timer); timer = null; } });
  c.addEventListener('focusout', reiniciar);
  window.addEventListener('resize', pintar);

  pintar();
  reiniciar();
})();
