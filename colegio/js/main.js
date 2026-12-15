/* ==========================================================================
   Unidad Educativa Ramón Darío Gutiérrez "C" - JavaScript
   1. Modo claro / oscuro
   2. Año del pie de página
   3. Formulario de contacto (validación + envío por WhatsApp)
   ========================================================================== */
(function () {
  'use strict';

  var NUMERO_WHATSAPP = '59170000000'; // reemplazar por el número real del colegio

  /* 1. Modo claro / oscuro ------------------------------------------------ */
  function iniciarTema() {
    var raiz = document.documentElement;
    var boton = document.getElementById('tema');

    function aplicarTema(tema) {
      raiz.setAttribute('data-bs-theme', tema);
      if (boton) {
        boton.textContent = tema === 'dark' ? 'Modo claro' : 'Modo oscuro';
      }
    }

    // Se usa el tema guardado; si no hay, el que prefiere el dispositivo
    var guardado = null;
    try { guardado = localStorage.getItem('tema'); } catch (e) {}
    var prefiereOscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;
    aplicarTema(guardado || (prefiereOscuro ? 'dark' : 'light'));

    if (boton) {
      boton.addEventListener('click', function () {
        var nuevo = raiz.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
        aplicarTema(nuevo);
        try { localStorage.setItem('tema', nuevo); } catch (e) {}
      });
    }
  }

  /* 2. Año del pie de página ---------------------------------------------- */
  function iniciarAnio() {
    var anio = document.getElementById('anio');
    if (anio) {
      anio.textContent = new Date().getFullYear();
    }
  }

  /* 3. Formulario de contacto --------------------------------------------- */
  function iniciarFormulario() {
    var form = document.getElementById('form');
    if (!form) { return; }

    form.addEventListener('submit', function (evento) {
      evento.preventDefault();
      form.classList.add('was-validated');
      if (!form.checkValidity()) { return; }

      // Se arma el mensaje y se deja listo el enlace de WhatsApp en el modal
      var datos = new FormData(form);
      var texto = 'Hola, soy ' + datos.get('nombre') +
        ' (' + datos.get('tel') + ', ' + datos.get('correo') + '). ' + datos.get('msg');
      document.getElementById('enviar').href =
        'https://wa.me/' + NUMERO_WHATSAPP + '?text=' + encodeURIComponent(texto);
      new bootstrap.Modal(document.getElementById('ok')).show();
    });
  }

  iniciarTema();
  iniciarAnio();
  iniciarFormulario();
})();
