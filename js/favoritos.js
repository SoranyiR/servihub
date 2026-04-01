document.addEventListener("DOMContentLoaded", function () {
  renderizarFavoritos();

  const contenedor = document.getElementById("lista-favoritos");

  contenedor.addEventListener("click", function (event) {
    const botonQuitar = event.target.closest(".btn-quitar-favorito");

    if (botonQuitar) {
      const id = Number(botonQuitar.dataset.id);
      quitarFavorito(id);
      renderizarFavoritos();
    }
  });
});

function renderizarFavoritos() {
  const contenedor = document.getElementById("lista-favoritos");
  const favoritos = obtenerFavoritos();

  if (!favoritos.length) {
    contenedor.innerHTML = `
      <div class="empty-state">
        <h3>No tienes favoritos guardados</h3>
        <p>Agrega servicios desde el catálogo para verlos aquí.</p>
        <br>
        <a href="servicios.html" class="btn btn-primary">Ir a servicios</a>
      </div>
    `;
    return;
  }

  contenedor.innerHTML = favoritos
    .map(
      (servicio) => `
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

              <button class="btn btn-outline btn-quitar-favorito" data-id="${servicio.id}">
                Quitar favorito
              </button>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}