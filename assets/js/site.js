/* Sitio multipágina: aparición al hacer scroll y copia del correo.
   Las animaciones del acordeón se retiraron el 2026-12-04 al volver a páginas
   separadas por proyecto. El contenido nunca queda oculto si el JS no corre:
   la aparición solo aplica un desplazamiento, no opacidad. */

(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Textos visibles según el idioma de la página ----------
     El sitio tiene dos árboles estáticos (español en / y inglés en /en/);
     el JS es uno solo, así que los rótulos que escribe se eligen por lang. */
  var EN = (document.documentElement.lang || "es").toLowerCase().indexOf("en") === 0;
  var T = EN
    ? { copiado: "Copied", documento: "Document", de: "of", abrir: "Open menu", cerrar: "Close menu", ampliado: "Enlarged document" }
    : { copiado: "Copiado", documento: "Documento", de: "de", abrir: "Abrir menú", cerrar: "Cerrar menú", ampliado: "Documento ampliado" };

  /* ---------- Aparición de paneles ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !reduce.matches && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Copiar correo ---------- */
  var boton = document.getElementById("copy-mail");
  if (boton && navigator.clipboard) {
    boton.addEventListener("click", function () {
      navigator.clipboard.writeText(boton.getAttribute("data-mail") || "").then(function () {
        var texto = boton.textContent;
        boton.textContent = T.copiado;
        setTimeout(function () { boton.textContent = texto; }, 1600);
      });
    });
  }
  /* ---------- Carrusel de documentos (caso 03) ---------- */
  Array.prototype.slice.call(document.querySelectorAll("[data-doc-slider]")).forEach(function (raiz) {
    var track = raiz.querySelector(".doc-slider__track");
    var slides = track ? track.children : [];
    var prev = raiz.querySelector(".doc-slider__nav--prev");
    var next = raiz.querySelector(".doc-slider__nav--next");
    var dots = raiz.querySelector(".doc-slider__dots");
    if (!track || slides.length < 2) { return; }

    var actual = 0;

    function pintar(indice) {
      actual = (indice + slides.length) % slides.length;
      track.style.transform = "translateX(" + (-actual * 100) + "%)";
      if (dots) {
        Array.prototype.forEach.call(dots.children, function (b, i) {
          b.setAttribute("aria-current", i === actual ? "true" : "false");
        });
      }
      Array.prototype.forEach.call(slides, function (s, i) {
        s.setAttribute("aria-hidden", i === actual ? "false" : "true");
        Array.prototype.forEach.call(s.querySelectorAll("a, button"), function (f) {
          f.tabIndex = i === actual ? 0 : -1;
        });
      });
    }

    if (dots) {
      slides.length && Array.prototype.forEach.call(slides, function (_, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", T.documento + " " + (i + 1) + " " + T.de + " " + slides.length);
        b.addEventListener("click", function () { pintar(i); });
        dots.appendChild(b);
      });
    }

    if (prev) { prev.addEventListener("click", function () { pintar(actual - 1); }); }
    if (next) { next.addEventListener("click", function () { pintar(actual + 1); }); }

    raiz.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { pintar(actual - 1); e.preventDefault(); }
      if (e.key === "ArrowRight") { pintar(actual + 1); e.preventDefault(); }
    });

    pintar(0);
  });

  /* ---------- Aviso de desplazamiento del mapa (caso 03) ----------
     El diagrama es ancho y en pantallas chicas no cabe: se desplaza. Sin JS
     el aviso no aparece, pero el desplazamiento sigue funcionando. */
  var mapas = Array.prototype.slice.call(document.querySelectorAll(".mapa-figura"));
  function marcarMapas() {
    mapas.forEach(function (fig) {
      var caja = fig.querySelector(".mapa-scroll");
      if (!caja) { return; }
      fig.classList.toggle("mapa-figura--desliza", caja.scrollWidth > caja.clientWidth + 1);
    });
  }
  if (mapas.length) {
    marcarMapas();
    window.addEventListener("load", marcarMapas);
    window.addEventListener("resize", marcarMapas);
    mapas.forEach(function (fig) {
      var img = fig.querySelector("img");
      if (img) {
        if (img.complete) { marcarMapas(); } else { img.addEventListener("load", marcarMapas); }
      }
    });
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(marcarMapas); }
  }

  /* ---------- Menú de teléfono ---------- */
  Array.prototype.slice.call(document.querySelectorAll("[data-nav]")).forEach(function (nav) {
    var boton = nav.querySelector(".tabs__toggle");
    var lista = nav.querySelector(".tabs__list");
    if (!boton || !lista) { return; }

    function abrir(estado) {
      nav.setAttribute("data-open", estado ? "" : null);
      if (!estado) { nav.removeAttribute("data-open"); }
      boton.setAttribute("aria-expanded", estado ? "true" : "false");
      boton.setAttribute("aria-label", estado ? T.cerrar : T.abrir);
    }

    boton.addEventListener("click", function () {
      abrir(!nav.hasAttribute("data-open"));
    });
    nav.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.hasAttribute("data-open")) { abrir(false); boton.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target) && nav.hasAttribute("data-open")) { abrir(false); }
    });
    Array.prototype.forEach.call(lista.querySelectorAll("a"), function (a) {
      a.addEventListener("click", function () { abrir(false); });
    });
  });

  /* ---------- Visor de documentos (caso 03) ---------- */
  var deslizadores = Array.prototype.slice.call(document.querySelectorAll("[data-doc-slider]"));
  if (deslizadores.length) {
    var visor = document.createElement("div");
    visor.className = "doc-visor";
    visor.setAttribute("role", "dialog");
    visor.setAttribute("aria-modal", "true");
    visor.setAttribute("aria-label", T.ampliado);
    visor.hidden = true;
    visor.innerHTML = '<div class="doc-visor__fondo" data-cerrar-doc></div>' +
      '<div class="doc-visor__caja"><button class="doc-visor__x" type="button" aria-label="' + (EN ? "Close" : "Cerrar") + '" data-cerrar-doc>✕</button>' +
      '<img class="doc-visor__img" alt=""><p class="doc-visor__pie"></p></div>';
    document.body.appendChild(visor);

    var img = visor.querySelector(".doc-visor__img");
    var pie = visor.querySelector(".doc-visor__pie");

    function cerrarDoc() {
      visor.hidden = true;
      document.body.style.overflow = "";
      img.removeAttribute("src");
    }

    visor.addEventListener("click", function (e) {
      if (e.target.hasAttribute("data-cerrar-doc")) { cerrarDoc(); }
    });
    document.addEventListener("keydown", function (e) {
      if (!visor.hidden && e.key === "Escape") { cerrarDoc(); }
    });

    deslizadores.forEach(function (raiz) {
      Array.prototype.forEach.call(raiz.querySelectorAll(".doc-slider__track img"), function (imagen) {
        imagen.addEventListener("click", function () {
          img.src = imagen.currentSrc || imagen.src;
          img.alt = imagen.alt || "";
          var li = imagen.closest("li");
          var indice = Array.prototype.indexOf.call(imagen.closest(".doc-slider__track").children, li) + 1;
          pie.textContent = (imagen.alt || T.documento) + " · " + indice;
          visor.hidden = false;
          document.body.style.overflow = "hidden";
          visor.querySelector(".doc-visor__x").focus();
        });
      });
    });
  }

})();
