import { useState } from "react";
import { obtenerCatalogo } from "../services/api";
import useConsulta from "../utils/useConsulta";
import { filtrarLibros } from "../utils/filtros";
import EstadoConsulta from "../components/EstadoConsulta";
import TarjetaLibro from "../components/TarjetaLibro";

export default function Catalogo() {
  const { datos, cargando, error, reintentar } = useConsulta(obtenerCatalogo);
  const [genero, setGenero] = useState("Todos");
  const [busqueda, setBusqueda] = useState("");

  return (
    <section>
      <h1 className="titulo">Catálogo de libros</h1>
      <p className="mt-2 text-stone-600">
        Explora los ejemplares y su disponibilidad.
      </p>
      {cargando || error ? (
        <EstadoConsulta {...{ cargando, error, reintentar }} />
      ) : (
        <>
          <div className="panel my-6 grid gap-4 p-5 sm:grid-cols-[1fr_240px]">
            <label>
              Buscar libro
              <input
                data-cy="buscar-libro"
                type="search"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Título, autor o ISBN"
              />
            </label>
            <label>
              Género
              <select
                data-cy="genero"
                value={genero}
                onChange={(e) => setGenero(e.target.value)}
              >
                <option>Todos</option>
                {datos.generos.map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </label>
          </div>
          <p className="mb-4 text-sm text-stone-600" data-cy="total-libros">
            {filtrarLibros(datos.libros, genero, busqueda).length} libros
            encontrados
          </p>
          <div className="grid gap-5 lg:grid-cols-2">
            {filtrarLibros(datos.libros, genero, busqueda).map((libro) => (
              <TarjetaLibro key={libro.id} libro={libro} />
            ))}
          </div>
          {!filtrarLibros(datos.libros, genero, busqueda).length && (
            <p className="panel p-8 text-center">No se encontraron libros.</p>
          )}
        </>
      )}
    </section>
  );
}
