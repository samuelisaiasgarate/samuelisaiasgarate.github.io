
  // Anuncio de bienvenida: aparece una vez por sesión, se cierra con la X, el fondo o Escape.
  (function () {
    var promo = document.querySelector('[data-promo]');
    if (!promo) { return; }
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var abierto = false;

    function abrir() {
      if (abierto) { return; }
      abierto = true;
      promo.hidden = false;
      document.body.style.overflow = 'hidden';
      var x = promo.querySelector('.promo__x');
      // dentro de un iframe el navegador bloquea el foco sin interacción previa;
      // solo se enfoca cuando la maqueta se abre sola, no embebida en el caso
      if (x && window.self === window.top) { x.focus(); }
    }

    function cerrar() {
      if (!abierto) { return; }
      abierto = false;
      promo.classList.add('is-closing');
      var espera = reduce ? 0 : 240;
      setTimeout(function () {
        promo.hidden = true;
        promo.classList.remove('is-closing');
        document.body.style.overflow = '';
        try { sessionStorage.setItem('promo-vista', '1'); } catch (e) {}
      }, espera);
    }

    promo.querySelectorAll('[data-promo-close]').forEach(function (el) {
      el.addEventListener('click', cerrar);
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && abierto) { cerrar(); }
    });

    var visto = false;
    try { visto = sessionStorage.getItem('promo-vista') === '1'; } catch (e) {}
    if (!visto) { setTimeout(abrir, reduce ? 0 : 1200); }
  })();
