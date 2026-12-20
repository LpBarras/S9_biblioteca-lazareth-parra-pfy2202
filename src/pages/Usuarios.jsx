import { useState } from "react";
import { Link } from "react-router-dom";
import { obtenerUsuarios } from "../services/api";
import useConsulta from "../utils/useConsulta";
import { formatearFecha, normalizar } from "../utils/filtros";
import EstadoConsulta from "../components/EstadoConsulta";

export default function Usuarios() {
  const { datos, cargando, error, reintentar } = useConsulta(obtenerUsuarios);
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState("Todos");

  if (cargando || error)
    return <EstadoConsulta {...{ cargando, error, reintentar }} />;
  const usuarios = datos.filter((u) =>
    normalizar(u.nombre).includes(normalizar(busqueda)),
  );

  return (
    <section>
      <h1 className="titulo">Usuarios y préstamos</h1>
      <p className="mt-2 text-stone-600">
        Consulta los préstamos activos y devueltos de cada lector.
      </p>
      <div className="panel my-6 grid gap-4 p-5 sm:grid-cols-[1fr_240px]">
        <label>
          Buscar usuario
          <input
            data-cy="buscar-usuario"
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Nombre del usuario"
          />
        </label>
        <label>
          Estado del préstamo
          <select
            data-cy="estado-prestamo"
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
          >
            <option>Todos</option>
            <option>Activo</option>
            <option>Devuelto</option>
          </select>
        </label>
      </div>
      {!usuarios.length && (
        <p className="panel p-8 text-center">No se encontraron usuarios.</p>
      )}
      <div className="grid gap-5">
        {usuarios.map((usuario) => {
          const prestamos = usuario.prestamos.filter(
            (p) => estado === "Todos" || p.estado === estado,
          );
          return (
            <article
              key={usuario.id}
              className="panel p-5"
              data-cy="usuario-card"
            >
              <h2 className="font-serif text-xl font-bold">{usuario.nombre}</h2>
              <p className="my-2 text-sm text-stone-500">
                {prestamos.length} préstamos
              </p>
              {prestamos.length ? (
                <div className="overflow-x-auto">
                  <table>
                    <thead>
                      <tr>
                        <th>Libro / autor / ISBN</th>
                        <th>Préstamo</th>
                        <th>Devolución</th>
                        <th>Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {prestamos.map((p) => (
                        <tr key={p.id} data-cy="prestamo-usuario">
                          <td>
                            <Link
                              className="font-semibold text-emerald-800 underline"
                              to={"/libros/" + p.libro.id}
                            >
                              {p.libro.titulo}
                            </Link>
                            <p className="text-xs text-stone-600">
                              {p.libro.autor} · {p.libro.isbn}
                            </p>
                          </td>
                          <td>{formatearFecha(p.fechaPrestamo)}</td>
                          <td>{formatearFecha(p.fechaDevolucion)}</td>
                          <td>
                            <span
                              className={
                                p.estado === "Activo"
                                  ? "stock"
                                  : "rounded-md bg-stone-100 px-2 py-1"
                              }
                            >
                              {p.estado}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-sm text-stone-600">
                  No hay préstamos con este estado.
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
