import { libros, prestamos, usuarios, generos } from "../src/data/biblioteca";
import {
  listarCatalogo,
  buscarLibro,
  listarUsuarios,
} from "../src/data/consultas";
import {
  normalizar,
  formatearFecha,
  filtrarLibros,
} from "../src/utils/filtros";

describe("Datos y funciones de consulta", () => {
  test("el catálogo tiene como máximo diez libros por género y stock consistente", () => {
    const catalogo = listarCatalogo();
    expect(catalogo.generos).toEqual(generos);
    for (const genero of generos) {
      expect(
        catalogo.libros.filter((l) => l.genero === genero).length,
      ).toBeLessThanOrEqual(10);
    }
    for (const libro of catalogo.libros) {
      expect(libro.prestadas + libro.disponibles).toBe(libro.copias);
      expect(libro.disponibles).toBeGreaterThanOrEqual(0);
      expect(libro.lectores).toHaveLength(libro.prestadas);
    }
    expect(catalogo.libros).toHaveLength(libros.length);
    expect(buscarLibro("l1").lectores.map((l) => l.nombre)).toEqual([
      "Camila Fernández",
      "Diego Martínez",
    ]);
    expect(buscarLibro("l5").disponibles).toBe(0);
    expect(buscarLibro("l3").prestadas).toBe(0);
    expect(buscarLibro("inexistente")).toBeNull();
  });

  test("los usuarios contienen sus préstamos, detalles del libro y fechas", () => {
    const resultado = listarUsuarios();
    expect(resultado).toHaveLength(usuarios.length);
    expect(resultado.flatMap((u) => u.prestamos)).toHaveLength(
      prestamos.length,
    );
    expect(resultado.find((u) => u.id === "u5").prestamos).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          estado: "Devuelto",
          libro: expect.objectContaining({
            titulo: "Cartas de invierno",
            autor: "Lucía Mora",
            isbn: expect.any(String),
          }),
          fechaPrestamo: "2026-11-20",
          fechaDevolucion: "2026-12-04",
        }),
      ]),
    );
  });

  test("filtra por género y búsqueda sin modificar la lista original", () => {
    const lista = listarCatalogo().libros;
    expect(filtrarLibros(lista, "Misterio", "")).toHaveLength(3);
    expect(filtrarLibros(lista, "Todos", "jardin")).toHaveLength(1);
    expect(filtrarLibros(lista, "Narrativa", "Vega")).toHaveLength(0);
    expect(filtrarLibros(lista, "Todos", "978-956-100-005-9")[0].id).toBe("l5");
    expect(lista).toHaveLength(12);
    expect(normalizar("  CIENCIA FICCIÓN  ")).toBe("ciencia ficcion");
    expect(formatearFecha("2026-12-24")).toBe("24/12/2026");
  });
});
