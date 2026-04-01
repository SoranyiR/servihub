const STORAGE_KEYS = {
  FAVORITOS: "servihub_favoritos",
  ELIMINADOS: "servihub_eliminados",
  CREADOS: "servihub_creados"
};

const SERVICIOS_BASE = [
  {
    id: 1,
    nombre: "Diseño de Apps",
    descripcion: "Aplicaciones móviles intuitivas y atractivas que tus usuarios amarán usar todos los días.",
    descripcionCompleta: "Diseñamos y desarrollamos aplicaciones móviles nativas e híbridas con enfoque en experiencia de usuario, prototipado, interfaz visual, pruebas y publicación.",
    imagen: "img/servicio-1.jpg",
    categoria: "Tecnología"
  },
  {
    id: 2,
    nombre: "Desarrollo Web",
    descripcion: "Creamos sitios web modernos, rápidos y adaptables para empresas y emprendimientos.",
    descripcionCompleta: "Construimos landing pages, sitios corporativos y plataformas web con diseño responsive, buena estructura visual y navegación intuitiva.",
    imagen: "img/servicio-2.jpg",
    categoria: "Tecnología"
  },
  {
    id: 3,
    nombre: "Marketing Digital",
    descripcion: "Impulsa tu marca con estrategias enfocadas en visibilidad y conversión.",
    descripcionCompleta: "Desarrollamos campañas para redes sociales, posicionamiento, anuncios y optimización digital orientada a resultados medibles.",
    imagen: "img/servicio-3.jpg",
    categoria: "Comercial"
  },
  {
    id: 4,
    nombre: "Capacitación Tecnológica",
    descripcion: "Programas de formación práctica para estudiantes, empresas y equipos de trabajo.",
    descripcionCompleta: "Ofrecemos talleres, cursos y mentorías en herramientas digitales, desarrollo web, productividad y transformación tecnológica.",
    imagen: "img/servicio-4.jpg",
    categoria: "Educativo"
  },
  {
    id: 5,
    nombre: "Experiencias Turísticas",
    descripcion: "Descubre experiencias organizadas con enfoque cultural y tecnológico.",
    descripcionCompleta: "Conectamos a los usuarios con recorridos, actividades y propuestas turísticas organizadas con información clara y visual.",
    imagen: "img/servicio-5.jpg",
    categoria: "Turístico"
  },
  {
    id: 6,
    nombre: "Consultoría Comercial",
    descripcion: "Mejora procesos y fortalece tu propuesta de valor con asesoría especializada.",
    descripcionCompleta: "Brindamos asesoría para optimizar procesos comerciales, ventas, atención al cliente y estrategia empresarial.",
    imagen: "img/servicio-6.jpg",
    categoria: "Comercial"
  }
];

function leerStorage(clave, valorPorDefecto = []) {
  try {
    const dato = localStorage.getItem(clave);
    return dato ? JSON.parse(dato) : valorPorDefecto;
  } catch (error) {
    console.error("Error leyendo storage:", error);
    return valorPorDefecto;
  }
}

function guardarStorage(clave, valor) {
  localStorage.setItem(clave, JSON.stringify(valor));
}

function obtenerServicios() {
  const eliminados = leerStorage(STORAGE_KEYS.ELIMINADOS, []).map(Number);
  const creados = leerStorage(STORAGE_KEYS.CREADOS, []);

  return [...SERVICIOS_BASE, ...creados].filter(
    (servicio) => !eliminados.includes(Number(servicio.id))
  );
}

function obtenerServicioPorId(id) {
  return obtenerServicios().find(
    (servicio) => Number(servicio.id) === Number(id)
  );
}

function obtenerFavoritosIds() {
  return leerStorage(STORAGE_KEYS.FAVORITOS, []).map(Number);
}

function esFavorito(id) {
  return obtenerFavoritosIds().includes(Number(id));
}

function agregarFavorito(id) {
  const favoritos = obtenerFavoritosIds();
  const idNumero = Number(id);

  if (!favoritos.includes(idNumero)) {
    favoritos.push(idNumero);
    guardarStorage(STORAGE_KEYS.FAVORITOS, favoritos);
  }
}

function quitarFavorito(id) {
  const favoritos = obtenerFavoritosIds().filter(
    (favoritoId) => Number(favoritoId) !== Number(id)
  );
  guardarStorage(STORAGE_KEYS.FAVORITOS, favoritos);
}

function toggleFavorito(id) {
  if (esFavorito(id)) {
    quitarFavorito(id);
    return false;
  }

  agregarFavorito(id);
  return true;
}

function obtenerFavoritos() {
  const favoritosIds = obtenerFavoritosIds();
  return obtenerServicios().filter((servicio) =>
    favoritosIds.includes(Number(servicio.id))
  );
}

function eliminarServicio(id) {
  const idNumero = Number(id);

  const creados = leerStorage(STORAGE_KEYS.CREADOS, []);
  const creadosActualizados = creados.filter(
    (servicio) => Number(servicio.id) !== idNumero
  );

  if (creados.length !== creadosActualizados.length) {
    guardarStorage(STORAGE_KEYS.CREADOS, creadosActualizados);
  } else {
    const eliminados = leerStorage(STORAGE_KEYS.ELIMINADOS, []).map(Number);
    if (!eliminados.includes(idNumero)) {
      eliminados.push(idNumero);
      guardarStorage(STORAGE_KEYS.ELIMINADOS, eliminados);
    }
  }

  quitarFavorito(idNumero);
}

function crearServicio(datos) {
  const creados = leerStorage(STORAGE_KEYS.CREADOS, []);

  const nuevoServicio = {
    id: Date.now(),
    nombre: datos.nombre,
    descripcion: datos.descripcion,
    descripcionCompleta: datos.descripcionCompleta || datos.descripcion,
    imagen: datos.imagen,
    categoria: datos.categoria || "General"
  };

  creados.push(nuevoServicio);
  guardarStorage(STORAGE_KEYS.CREADOS, creados);

  return nuevoServicio;
}