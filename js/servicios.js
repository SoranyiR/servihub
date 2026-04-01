document.addEventListener("DOMContentLoaded", function () {
  renderizarServicios();

  const contenedor = document.getElementById("lista-servicios");

  contenedor.addEventListener("click", function (event) {
    const botonFavorito = event.target.closest(".btn-favorito");
    const botonEliminar = event.target.closest(".btn-eliminar");

    if (botonFavorito) {
      const id = Number(botonFavorito.dataset.id);
      const agregado = toggleFavorito(id);

      alert(
        agregado
          ? "Servicio agregado a favoritos"
          : "Servicio eliminado de favoritos"
      );

      renderizarServicios();
      return;
    }

    if (botonEliminar) {
      const id = Number(botonEliminar.dataset.id);
      const confirmar = confirm("¿Deseas eliminar este servicio?");

      if (!confirmar) return;

      eliminarServicio(id);
      renderizarServicios();
    }
  });
});

function renderizarServicios() {
  const contenedor = document.getElementById("lista-servicios");
  const servicios = obtenerServicios();

  if (!servicios.length) {
    contenedor.innerHTML = `
      <div class="empty-state">
        <h3>No hay servicios disponibles</h3>
        <p>Aún no existen servicios para mostrar.</p>
      </div>
    `;
    return;
  }

  contenedor.innerHTML = servicios
    .map((servicio) => {
      const textoFavorito = esFavorito(servicio.id)
        ? "Quitar favorito"
        : "Agregar a favoritos";

      return `
        <article class="service-card">
          <img src="${servicio.imagen}" alt="${servicio.nombre}">
          <div class="service-card-body">
            <span class="service-tag">${servicio.categoria}</span>
            <h3>${servicio.nombre}</h3>
            <p>${servicio.descripcion}</p>

            <div class="card-actions">
              <a class="btn btn-primary" href="detalle.html?id=${servicio.id}">
                Ver más
              </a>

              <button class="btn btn-outline btn-favorito" data-id="${servicio.id}">
                ${textoFavorito}
              </button>

              <button class="btn btn-danger btn-eliminar" data-id="${servicio.id}">
                Eliminar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}