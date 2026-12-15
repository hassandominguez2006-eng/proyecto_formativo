/* ==========================================================================
   Yamat Tech - JavaScript
   1. Modo claro / oscuro
   2. Formulario de contacto (validación + envío por WhatsApp)
   3. Servicios: detalle en el modal
   Cada parte comprueba que el elemento exista, así el mismo archivo sirve
   para las 4 páginas.
   ========================================================================== */
(function () {
  'use strict';

  var NUMERO_WHATSAPP = '59100000000'; // reemplazar por el número real de Yamat Tech

  /* 1. Modo claro / oscuro ------------------------------------------------ */
  function iniciarTema() {
    var raiz = document.documentElement;
    var boton = document.getElementById('tema');
    if (!boton) { return; }

    function aplicarTema(tema) {
      raiz.setAttribute('data-bs-theme', tema);
      boton.textContent = tema === 'dark' ? 'Modo claro' : 'Modo oscuro';
    }

    // Por defecto el sitio abre en modo oscuro; se respeta la elección guardada
    var guardado = null;
    try { guardado = localStorage.getItem('ym-tema'); } catch (e) {}
    aplicarTema(guardado || 'dark');

    boton.addEventListener('click', function () {
      var nuevo = raiz.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
      aplicarTema(nuevo);
      try { localStorage.setItem('ym-tema', nuevo); } catch (e) {}
    });
  }

  /* 2. Formulario de contacto --------------------------------------------- */
  function iniciarFormulario() {
    var form = document.getElementById('form');
    if (!form) { return; }

    form.addEventListener('submit', function (evento) {
      evento.preventDefault();
      form.classList.add('was-validated'); // muestra los mensajes de error de Bootstrap
      if (!form.checkValidity()) { return; }

      // Se arma el mensaje y se deja listo el enlace de WhatsApp en el modal
      var datos = new FormData(form);
      var texto = 'Hola, soy ' + datos.get('nombre') +
        ' (' + datos.get('tel') + ', ' + datos.get('email') + '). ' + datos.get('msg');
      document.getElementById('enviar').href =
        'https://wa.me/' + NUMERO_WHATSAPP + '?text=' + encodeURIComponent(texto);
      new bootstrap.Modal(document.getElementById('enviado')).show();

      form.reset();
      form.classList.remove('was-validated');
    });
  }

  /* 3. Servicios: el modal muestra el detalle del servicio elegido -------- */
  function iniciarDetalleServicios() {
    var modal = document.getElementById('detalle');
    if (!modal) { return; }

    modal.addEventListener('show.bs.modal', function (evento) {
      var boton = evento.relatedTarget; // el botón "Ver detalle" que se presionó
      document.getElementById('detalleTitulo').textContent = boton.dataset.titulo;
      document.getElementById('detalleTexto').textContent = boton.dataset.texto;
    });
  }

  iniciarTema();
  iniciarFormulario();
  iniciarDetalleServicios();
})();
