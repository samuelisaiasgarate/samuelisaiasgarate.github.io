/* Interacciones de la maqueta: menú, catálogo, ficha, contacto y aula. */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var esc = function (t) {
    return String(t).replace(/[&<>"]/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch];
    });
  };

  // Menú móvil
  var toggle = $('[data-menu-toggle]');
  var menu = $('#mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  var areaName = function (id) {
    var a = AREAS.filter(function (x) { return x.id === id; })[0];
    return a ? a.nombre : id;
  };
  var bySlug = function (s) {
    return CURSOS.filter(function (c) { return c.slug === s; })[0];
  };

  // Elemento dinámico de la ficha: flujo, ciclo, mapa o escalera. Todo HTML y CSS.
  var renderDyn = function (dyn) {
    var h = '<h2>' + esc(dyn.titulo) + '</h2>';
    if (dyn.tipo === 'mapa') {
      h += '<div class="dyn dyn--mapa"><p class="dyn__centro">' + esc(dyn.centro) + '</p><div class="dyn__ramas">' +
        dyn.ramas.map(function (r, i) {
          return '<div class="dyn__rama"><span class="dyn__n">' + (i + 1) + '</span><b>' + esc(r.t) + '</b><span>' + esc(r.d) + '</span></div>';
        }).join('') + '</div></div>';
      return h;
    }
    if (dyn.tipo === 'escalera') {
      h += '<ol class="dyn dyn--escalera">' + dyn.niveles.map(function (n, i) {
        return '<li style="--i:' + i + '"><span class="dyn__n">' + (i + 1) + '</span><div><b>' + esc(n.t) + '</b><span>' + esc(n.d) + '</span></div></li>';
      }).join('') + '</ol>';
      return h;
    }
    var clase = dyn.tipo === 'ciclo' ? 'dyn--ciclo' : 'dyn--flujo';
    h += '<ol class="dyn ' + clase + '">' + dyn.pasos.map(function (p, i) {
      return '<li><span class="dyn__n">' + (i + 1) + '</span><div><b>' + esc(p.t) + '</b><span>' + esc(p.d) + '</span></div></li>';
    }).join('') + '</ol>';
    return h;
  };

  // Catálogo
  var grid = $('#course-grid');
  if (grid && window.CURSOS) {
    var counter = $('#course-count');
    var buttons = $$('.filter-btn');
    var current = new URLSearchParams(location.search).get('area') || 'todos';
    if (!AREAS.some(function (a) { return a.id === current; })) { current = 'todos'; }

    var render = function (filter) {
      var list = filter === 'todos' ? CURSOS : CURSOS.filter(function (c) { return c.area === filter; });
      grid.innerHTML = list.map(function (c, i) {
        return '<article class="course-card">' +
          '<div class="course-card__media course-card__media--' + c.area + '">' + '<img src="img/ev-0' + ((i % 8) + 1) + '.png" alt="" loading="lazy">' + '<span class="course-card__tag">Vista previa</span>' + '</div>' +
          '<div class="course-card__body">' +
            '<p class="course-card__area">' + esc(areaName(c.area)) + '</p>' +
            '<h2><a href="ficha.html?curso=' + encodeURIComponent(c.slug) + '">' + esc(c.titulo) + '</a></h2>' +
            '<p class="summary">' + esc(c.resumen) + '</p>' +
            '<ul class="course-meta"><li>' + c.horas + ' horas</li><li>' + esc(c.modalidad) + '</li></ul>' +
            '<a class="course-card__cta" href="ficha.html?curso=' + encodeURIComponent(c.slug) + '">Ver curso →</a>' +
          '</div></article>';
      }).join('');
      counter.textContent = list.length + (list.length === 1 ? ' curso' : ' cursos');
      buttons.forEach(function (b) {
        var on = b.getAttribute('data-filter') === filter;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
    };

    buttons.forEach(function (b) {
      b.addEventListener('click', function () { render(b.getAttribute('data-filter')); });
    });
    render(current);
  }

  // Ficha
  var detail = $('#course-detail');
  if (detail && window.CURSOS) {
    var slug = new URLSearchParams(location.search).get('curso');
    var c = bySlug(slug) || CURSOS[0];
    var det = (window.DETALLE && window.DETALLE[c.slug]) || null;
    var extra = '';
    if (det) {
      var objs = Array.isArray(det.objetivos) ? det.objetivos : [det.objetivos];
      extra += '<h2>Dirigido a</h2><p class="detail-text">' + esc(det.dirigido) + '</p>';
      extra += '<h2>Objetivos</h2>' + (objs.length > 1
        ? '<ul>' + objs.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>'
        : '<p class="detail-text">' + esc(objs[0]) + '</p>');
      extra += '<h2>Programa</h2><div class="modules">' + det.programa.map(function (m, i) {
        return '<details class="module"' + (i === 0 ? ' open' : '') + '><summary><span class="module__n">' + (i + 1) + '</span>' + esc(m.t) + '</summary>' +
          '<p class="module__d">' + esc(m.d || (m.items || []).join(' · ')) + '</p></details>';
      }).join('') + '</div>';
      if (det.dyn) { extra += renderDyn(det.dyn); }
      extra += '<div class="detail-grid">' +
        '<div><h3>Metodología</h3><p>' + esc(det.metodologia) + '</p></div>' +
        '<div><h3>Certificación</h3><p>Certificado de aprovechamiento al completar la asistencia y la evaluación del curso.</p></div>' +
      '</div>';
    }
    document.title = c.titulo + ' — OTEC-02';
    detail.innerHTML =
      '<p class="area">' + esc(areaName(c.area)) + '</p>' +
      '<h1>' + esc(c.titulo) + '</h1>' +
      '<ul class="meta"><li>' + c.horas + ' horas</li><li>' + esc(c.modalidad) + '</li><li>Certificado al término</li></ul>' +
      '<p class="summary">' + esc(c.resumen) + '</p>' +
      '<h2>Qué incluye</h2><ul>' + c.incluye.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' +
      '<h2>Requisitos</h2><ul>' + c.requisitos.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' +
      extra + '<div class="cta-row">' +
        '<a class="btn btn--primary" href="contacto.html?curso=' + encodeURIComponent(c.slug) + '">Consultar este curso</a>' +
        '<a class="btn btn--ghost" href="cursos.html">Ver todos los cursos</a>' +
      '</div>';
  }

  // Contacto
  var form = $('#contact-form');
  if (form && window.CURSOS) {
    var select = $('#curso');
    CURSOS.forEach(function (c) {
      var opt = document.createElement('option');
      opt.value = c.slug;
      opt.textContent = c.titulo;
      select.appendChild(opt);
    });
    var pre = new URLSearchParams(location.search).get('curso');
    if (pre && bySlug(pre)) { select.value = pre; }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      $('#form-ok').hidden = false;
      form.reset();
    });
  }

  // Aula (demostración)
  var aula = $('#aula-form');
  if (aula) {
    aula.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!aula.checkValidity()) { aula.reportValidity(); return; }
      $('#aula-ok').hidden = false;
    });
  }
})();

/* dentro del caso 02 el documento va embebido: sin barra de scroll visible */
(function () {
  if (window.self !== window.top) { document.documentElement.classList.add('embedded'); }
})();
