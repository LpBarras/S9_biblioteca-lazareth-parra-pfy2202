// Normaliza acentos para buscar por título, autor, ISBN o nombre de usuario.
export function normalizar(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

export function filtrarLibros(libros, genero, busqueda) {
  return libros.filter(libro =>
    (genero === 'Todos' || libro.genero === genero) &&
    normalizar(libro.titulo + ' ' + libro.autor + ' ' + libro.isbn).includes(normalizar(busqueda)),
  );
}

export function formatearFecha(fecha) {
  return fecha.split('-').reverse().join('/');
}
