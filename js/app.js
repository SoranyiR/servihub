document.addEventListener("DOMContentLoaded", () => {
  marcarEnlaceActivo();
  cargarServiciosDestacados();
});

function marcarEnlaceActivo() {
  const rutaActual = window.location.pathname.split("/").pop() || "index.html";
  const enlaces = document.querySelectorAll(".nav-links a");

  enlaces.forEach((enlace) => {
    const href = enlace.getAttribute("href");
    if (href === rutaActual) {
      enlace.classList.add("active");
    }
  });
}

async function cargarServiciosDestacados() {
  const contenedor = document.getElementById("servicios-destacados");

  if (!contenedor) return;

  try {
    const response = await fetch("data/servicios.json");
    const servicios = await response.json();

    const destacados = servicios.filter((servicio) => servicio.destacado).slice(0, 3);

    contenedor.innerHTML = destacados
      .map(
        (servicio) => `
          <article class="service-card">
            <img src="${servicio.imagen}" alt="${servicio.nombre}">
            <div class="service-card-body">
              <h3>${servicio.nombre}</h3>
              <p>${servicio.descripcion}</p>
              <div class="card-actions">
                <a class="btn btn-primary" href="detalle.html?id=${servicio.id}">Ver más</a>
                <a class="btn btn-outline" href="contacto.html">Contactar</a>
              </div>
            </div>
          </article>
        `
      )
      .join("");
  } catch (error) {
    contenedor.innerHTML = `
      <div class="empty-state">
        <h3>No se pudieron cargar los servicios destacados</h3>
        <p>Verifica que estés ejecutando el proyecto con Live Server.</p>
      </div>
    `;
    console.error("Error al cargar servicios destacados:", error);
  }
}