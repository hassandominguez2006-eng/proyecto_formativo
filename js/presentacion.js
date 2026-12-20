/* ==========================================================================
   Presentación del proyecto final - JavaScript
   1. SITIOS: lista de sitios que se pueden ver en el visor
   2. Vista previa de las tarjetas (escala del iframe)
   3. Visor: abrir, cerrar y cambiar el tamaño de pantalla
   4. Eventos y entrada directa por #colegio o #yamat

   PARA AGREGAR UN SITIO: añadir una entrada en SITIOS (clave, título y ruta) y
   una tarjeta en index.html con data-abrir="clave".
   ========================================================================== */
(function () {
  'use strict';
  /* 1. Sitios disponibles: clave -> título y archivo de inicio --------------- */
  var SITIOS = {
    colegio: { titulo: 'U.E. Ramón Darío Gutiérrez “C”', url: 'colegio/index.html' },
    yamat: { titulo: 'Yamat Tech', url: 'yamat-tech/index.html' }
  };
  var inicio = document.getElementById('inicio');
  var visor = document.getElementById('visor');
  var marco = document.getElementById('marco');
  var iframe = document.getElementById('visor-iframe');
  var botones = document.querySelectorAll('[data-ancho]');

  /* 2. Vista previa: cada iframe mide 1280px y se reduce al ancho de su tarjeta */
  function escalar() {
    document.querySelectorAll('.vista').forEach(function (v) {
      var f = v.querySelector('iframe');
      f.style.transform = 'scale(' + (v.clientWidth / 1280) + ')';
    });
  }
  window.addEventListener('resize', escalar);
  escalar();

  /* 3. Visor ------------------------------------------------------------------ */
  // Cambia el ancho del marco: 'movil', 'tablet' o 'escritorio'
  function tamano(t) {
    marco.className = 'marco ' + t;
    botones.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.ancho === t)); });
  }

  // Muestra el sitio elegido en pantalla completa
  function abrir(id) {
    var s = SITIOS[id];
    if (!s) { return; }
    document.getElementById('visor-titulo').textContent = s.titulo;
    document.getElementById('visor-enlace').href = s.url;
    iframe.title = 'Sitio web: ' + s.titulo;
    iframe.src = s.url;
    inicio.hidden = true;
    visor.hidden = false;
    tamano('escritorio');
    if (location.hash !== '#' + id) { history.replaceState(null, '', '#' + id); }
  }

  // Vuelve a la pantalla de inicio
  function cerrar() {
    visor.hidden = true;
    inicio.hidden = false;
    iframe.src = 'about:blank';
    history.replaceState(null, '', location.pathname);
    escalar();
  }

  /* 4. Eventos ------------------------------------------------------------------ */
  document.querySelectorAll('[data-abrir]').forEach(function (b) {
    b.addEventListener('click', function () { abrir(b.dataset.abrir); });
  });
  botones.forEach(function (b) { b.addEventListener('click', function () { tamano(b.dataset.ancho); }); });
  document.getElementById('volver').addEventListener('click', cerrar);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !visor.hidden) { cerrar(); } });

  // Permite entrar directo con index.html#colegio o index.html#yamat
  var h = location.hash.replace('#', '');
  if (SITIOS[h]) { abrir(h); }
})();
