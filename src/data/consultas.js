import { generos, libros, usuarios, prestamos } from "./biblioteca";

// El stock se calcula desde los prestamos activos
export function detalleLibro(libro) {
  const activos = prestamos.filter(
    (p) => p.libroId === libro.id && p.estado === "Activo",
  );
  return {
    ...libro,
    prestadas: activos.length,
    disponibles: libro.copias - activos.length,
    lectores: activos.map((p) => ({
      id: p.id,
      nombre: usuarios.find((u) => u.id === p.usuarioId).nombre,
      fechaPrestamo: p.fechaPrestamo,
      fechaDevolucion: p.fechaDevolucion,
    })),
  };
}

export function listarCatalogo() {
  return {
    generos,
    libros: generos.flatMap((g) =>
      libros
        .filter((l) => l.genero === g)
        .slice(0, 10)
        .map(detalleLibro),
    ),
  };
}

export function buscarLibro(id) {
  const libro = libros.find((l) => l.id === id);
  return libro ? detalleLibro(libro) : null;
}

export function listarUsuarios() {
  return usuarios.map((usuario) => ({
    ...usuario,
    prestamos: prestamos
      .filter((p) => p.usuarioId === usuario.id)
      .map((p) => ({
        id: p.id,
        estado: p.estado,
        fechaPrestamo: p.fechaPrestamo,
        fechaDevolucion: p.fechaDevolucion,
        libro: libros.find((l) => l.id === p.libroId),
      })),
  }));
}
