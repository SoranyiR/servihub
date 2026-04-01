document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("form-contacto");
  const respuesta = document.getElementById("respuesta-contacto");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre-contacto").value.trim();
    const correo = document.getElementById("correo-contacto").value.trim();
    const mensaje = document.getElementById("mensaje-contacto").value.trim();

    if (!nombre || !correo || !mensaje) {
      respuesta.innerHTML = `
        <div class="message-box message-error">
          Todos los campos son obligatorios.
        </div>
      `;
      return;
    }

    if (!validarCorreo(correo)) {
      respuesta.innerHTML = `
        <div class="message-box message-error">
          Ingresa un correo electrónico válido.
        </div>
      `;
      return;
    }

    form.style.display = "none";

    respuesta.innerHTML = `
      <div class="success-card">
        <div class="success-icon">✓</div>
        <h3>¡Mensaje Enviado!</h3>
        <p>Gracias por contactarnos. Te responderemos pronto.</p>
      </div>
    `;
  });
});

function validarCorreo(correo) {
  const expresion = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return expresion.test(correo);
}