/*
  menu.js · Menú de navegación para móvil.
  - Añade la clase "js" al <html>: solo con JavaScript activo el menú se oculta en móvil.
    Sin JavaScript, el menú queda siempre visible.
  - El botón "Menú" abre y cierra la lista y actualiza aria-expanded.
  - Escape cierra el menú; al pasar a pantalla ancha, se reinicia.
*/
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  document.addEventListener('DOMContentLoaded', function () {
    const boton = document.querySelector('.menu-boton');
    const menu = document.getElementById('menu-principal');
    if (!boton || !menu) return;

    function establecer(abierto) {
      menu.classList.toggle('abierto', abierto);
      boton.setAttribute('aria-expanded', String(abierto));
      boton.textContent = abierto ? 'Cerrar menú' : 'Menú';
    }

    boton.addEventListener('click', function () {
      establecer(boton.getAttribute('aria-expanded') !== 'true');
    });

    document.addEventListener('keydown', function (evento) {
      if (evento.key === 'Escape' && menu.classList.contains('abierto')) {
        establecer(false);
        boton.focus();
      }
    });

    window.matchMedia('(min-width: 600px)').addEventListener('change', function (evento) {
      if (evento.matches) establecer(false);
    });
  });
})();
