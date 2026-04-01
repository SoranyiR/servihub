document.addEventListener("DOMContentLoaded", function () {
  const contenedor = document.getElementById("detalle-servicio");
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) {
    contenedor.innerHTML = `
      <div class="empty-state">
        <h3>No se encontró el servicio</h3>
        <p>No llegó un identificador válido en la URL.</p>
      </div>
    `;
    return;
  }

  const servicio = obtenerServicioPorId(id);

  if (!servicio) {
    contenedor.innerHTML = `
      <div class="empty-state">
        <h3>Servicio no disponible</h3>
        <p>El servicio solicitado no existe o fue eliminado.</p>
      </div>
    `;
    return;
  }

  renderizarDetalle(servicio);

  contenedor.addEventListener("click", function (event) {
    const botonFavorito = event.target.closest(".btn-detalle-favorito");
    if (!botonFavorito) return;

    const agregado = toggleFavorito(servicio.id);

    alert(
      agregado
        ? "Servicio agregado a favoritos"
        : "Servicio eliminado de favoritos"
    );

    renderizarDetalle(servicio);
  });
});

function renderizarDetalle(servicio) {
  const contenedor = document.getElementById("detalle-servicio");
  const textoFavorito = esFavorito(servicio.id)
    ? "Quitar de favoritos"
    : "Agregar a favoritos";

  contenedor.innerHTML = `
    <article class="detail-wrapper detail-grid">
      <div class="detail-media">
        <img src="${servicio.imagen}" alt="${servicio.nombre}">
      </div>

      <div class="detail-content">
        <span class="service-tag">${servicio.categoria}</span>
        <h2>${servicio.nombre}</h2>
        <p class="detail-summary">${servicio.descripcion}</p>

        <h3>Descripción completa</h3>
        <p class="detail-description">${servicio.descripcionCompleta}</p>

        <div class="card-actions detail-actions">
          <button class="btn btn-outline btn-detalle-favorito">
            ${textoFavorito}
          </button>
          <a class="btn btn-primary" href="contacto.html">Contactar</a>
        </div>
      </div>
    </article>
  `;
}