/* Galería del sistema con visor: grupos en carrusel y pieza ampliada (caso 04) */
(function () {
  "use strict";

  /* Rótulos según el idioma de la página (mismo JS para / y /en/). */
  var EN = (document.documentElement.lang || "es").toLowerCase().indexOf("en") === 0;
  var T = EN ? { de: "of", grupo: "Group" } : { de: "de", grupo: "Grupo" };

  var gal = document.querySelector("[data-gal]");
  if (!gal) { return; }

  var track = gal.querySelector(".gal__track");
  var slides = Array.prototype.slice.call(track.children);
  var rotulo = gal.querySelector(".gal__rotulo");
  var dots = gal.querySelector(".gal__dots");
  var actual = 0;

  function pintar(i) {
    actual = (i + slides.length) % slides.length;
    track.style.transform = "translateX(" + (-actual * 100) + "%)";
    if (rotulo) { rotulo.textContent = slides[actual].getAttribute("data-grupo") + " · " + (actual + 1) + " " + T.de + " " + slides.length; }
    var etiqueta = gal.querySelector(".gal__bar__label");
    if (etiqueta) { etiqueta.textContent = slides[actual].getAttribute("data-grupo") + " · " + (actual + 1) + " " + T.de + " " + slides.length; }
    Array.prototype.forEach.call(dots.children, function (b, k) {
      b.setAttribute("aria-current", k === actual ? "true" : "false");
    });
  }

  slides.forEach(function (slide, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", T.grupo + " " + (i + 1) + ": " + slide.getAttribute("data-grupo"));
    b.addEventListener("click", function () { pintar(i); });
    dots.appendChild(b);
  });

  gal.querySelector(".gal__nav--prev").addEventListener("click", function () { pintar(actual - 1); });
  gal.querySelector(".gal__nav--next").addEventListener("click", function () { pintar(actual + 1); });
  gal.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { pintar(actual - 1); e.preventDefault(); }
    if (e.key === "ArrowRight") { pintar(actual + 1); e.preventDefault(); }
  });

  /* ---------- visor ---------- */
  var visor = document.querySelector("[data-visor]");
  var img = visor.querySelector(".visor__img");
  var pie = visor.querySelector(".visor__pie");
  var lista = [];
  var posicion = 0;

  function abrir(items, indice) {
    lista = items;
    posicion = indice;
    mostrar();
    visor.hidden = false;
    document.body.style.overflow = "hidden";
    visor.querySelector(".visor__x").focus();
  }

  function mostrar() {
    var item = lista[posicion];
    if (!item) { return; }
    img.src = item.getAttribute("data-img");
    img.alt = item.getAttribute("data-cap") || "";
    pie.textContent = (item.getAttribute("data-cap") || "") + " · " + (posicion + 1) + " " + T.de + " " + lista.length;
  }

  function cerrar() {
    visor.hidden = true;
    document.body.style.overflow = "";
    img.removeAttribute("src");
  }

  function mover(paso) {
    posicion = (posicion + paso + lista.length) % lista.length;
    mostrar();
  }

  Array.prototype.forEach.call(gal.querySelectorAll(".gal__item"), function (boton) {
    boton.addEventListener("click", function () {
      var items = Array.prototype.slice.call(boton.closest(".gal__slide").querySelectorAll(".gal__item"));
      abrir(items, items.indexOf(boton));
    });
  });

  visor.addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-cerrar")) { cerrar(); }
  });
  visor.querySelector(".visor__nav--prev").addEventListener("click", function () { mover(-1); });
  visor.querySelector(".visor__nav--next").addEventListener("click", function () { mover(1); });
  document.addEventListener("keydown", function (e) {
    if (visor.hidden) { return; }
    if (e.key === "Escape") { cerrar(); }
    if (e.key === "ArrowLeft") { mover(-1); }
    if (e.key === "ArrowRight") { mover(1); }
  });

  var siguiente = gal.querySelector("[data-siguiente]");
  if (siguiente) { siguiente.addEventListener("click", function () { pintar(actual + 1); }); }

  pintar(0);
})();
