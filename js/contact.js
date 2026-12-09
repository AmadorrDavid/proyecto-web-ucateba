/*
  contact.js · Validación del formulario de contacto.
  - El formulario usa atributos HTML5 (required, type="email", minlength, maxlength)
    y "novalidate" para mostrar mensajes propios en español.
  - Cada campo tiene su regla; el mensaje aparece debajo del campo y se enlaza con aria-describedby.
  - Al enviar con errores, se muestra un resumen con enlaces a cada campo.
  - Al enviar sin errores, se muestra una confirmación. No se envía nada a ningún servidor.
*/
(function () {
  'use strict';

  const formulario = document.getElementById('form-contacto');
  if (!formulario) return;

  const resumen = document.getElementById('resumen-errores');
  const confirmacion = document.getElementById('confirmacion');
  const contador = document.getElementById('contador-mensaje');
  const campos = Array.from(formulario.querySelectorAll('input, select, textarea'));

  const etiquetas = {
    nombre: 'Nombre',
    correo: 'Correo electrónico',
    asunto: 'Asunto',
    mensaje: 'Mensaje',
  };

  // Más estricto que type="email" del navegador, que acepta "a@b".
  const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Cada regla devuelve un texto de error, o '' si el valor es correcto.
  const reglas = {
    nombre: function (valor) {
      const texto = valor.trim();
      if (!texto) return 'Escribe tu nombre.';
      if (texto.length < 2) return 'El nombre debe tener al menos 2 caracteres.';
      return '';
    },
    correo: function (valor) {
      const texto = valor.trim();
      if (!texto) return 'Escribe tu correo electrónico.';
      if (!formatoCorreo.test(texto)) {
        return 'El correo no tiene un formato válido. Usa el formato nombre@dominio.com.';
      }
      return '';
    },
    asunto: function (valor) {
      return valor ? '' : 'Elige un asunto de la lista.';
    },
    mensaje: function (valor) {
      const largo = valor.trim().length;
      if (!largo) return 'Escribe tu mensaje.';
      if (largo < 10) {
        return 'El mensaje debe tener al menos 10 caracteres (ahora tiene ' + largo + ').';
      }
      return '';
    },
  };

  function mostrarError(campo, texto) {
    const lugar = document.getElementById('error-' + campo.id);
    lugar.textContent = texto;
    campo.classList.toggle('campo--error', Boolean(texto));
    if (texto) {
      campo.setAttribute('aria-invalid', 'true');
    } else {
      campo.removeAttribute('aria-invalid');
    }
  }

  function validarCampo(campo) {
    const texto = reglas[campo.name](campo.value);
    campo.setCustomValidity(texto);
    mostrarError(campo, texto);
    return texto;
  }

  function actualizarContador() {
    const mensaje = document.getElementById('mensaje');
    contador.textContent = mensaje.value.length + ' de ' + mensaje.maxLength + ' caracteres';
  }

  campos.forEach(function (campo) {
    // Se marca como "tocado" cuando la persona escribe o elige algo.
    const evento = campo.tagName === 'SELECT' ? 'change' : 'input';
    campo.addEventListener(evento, function () {
      campo.dataset.tocado = '1';
      if (campo.classList.contains('campo--error')) validarCampo(campo);
      if (campo.id === 'mensaje') actualizarContador();
    });
    // Al salir del campo se valida, pero no si solo se pasó con Tab sin escribir.
    campo.addEventListener('blur', function () {
      if (campo.dataset.tocado) validarCampo(campo);
    });
  });

  function mostrarResumen(errores) {
    resumen.replaceChildren();
    const titulo = document.createElement('p');
    const fuerte = document.createElement('strong');
    fuerte.textContent =
      errores.length === 1
        ? 'Hay 1 campo por corregir antes de enviar:'
        : 'Hay ' + errores.length + ' campos por corregir antes de enviar:';
    titulo.appendChild(fuerte);

    const lista = document.createElement('ul');
    errores.forEach(function (error) {
      const item = document.createElement('li');
      const enlace = document.createElement('a');
      enlace.href = '#' + error.campo.id;
      enlace.textContent = etiquetas[error.campo.name] + ': ' + error.texto;
      enlace.addEventListener('click', function (evento) {
        evento.preventDefault();
        error.campo.focus();
      });
      item.appendChild(enlace);
      lista.appendChild(item);
    });

    resumen.append(titulo, lista);
    resumen.hidden = false;
    resumen.focus();
  }

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    confirmacion.hidden = true;

    const errores = [];
    campos.forEach(function (campo) {
      const texto = validarCampo(campo);
      if (texto) errores.push({ campo: campo, texto: texto });
    });

    if (errores.length) {
      mostrarResumen(errores);
      return;
    }

    resumen.hidden = true;
    const nombre = document.getElementById('nombre').value.trim();
    confirmacion.querySelector('p').textContent =
      'Gracias, ' + nombre + '. Tu mensaje pasó la validación. ' +
      'Como este sitio es una demostración, no se envió a ningún servidor.';

    formulario.reset();
    campos.forEach(function (campo) {
      campo.setCustomValidity('');
      mostrarError(campo, '');
      delete campo.dataset.tocado;
    });
    actualizarContador();

    confirmacion.hidden = false;
    confirmacion.focus();
  });

  actualizarContador();
})();
