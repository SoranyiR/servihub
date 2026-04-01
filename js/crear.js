document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("form-crear-servicio");
  const mensaje = document.getElementById("mensaje-crear");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const imagen = document.getElementById("imagen").value.trim();
    const categoria = document.getElementById("categoria").value.trim();
    const descripcion = document.getElementById("descripcion").value.trim();
    const descripcionCompleta = document.getElementById("descripcionCompleta").value.trim();

    if (!nombre || !imagen || !categoria || !descripcion) {
      mensaje.innerHTML = `
        <div class="message-box message-error">
          Debes completar todos los campos obligatorios.
        </div>
      `;
      return;
    }

    crearServicio({
      nombre,
      imagen,
      categoria,
      descripcion,
      descripcionCompleta
    });

    mensaje.innerHTML = `
      <div class="message-box message-success">
        Servicio creado correctamente. Ya aparece en el catálogo.
      </div>
    `;

    form.reset();

    setTimeout(() => {
      window.location.href = "servicios.html";
    }, 1500);
  });
});