import { useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { obtenerLibro } from "../services/api";
import useConsulta from "../utils/useConsulta";
import { formatearFecha } from "../utils/filtros";
import EstadoConsulta from "../components/EstadoConsulta";
import PortadaLibro from "../components/PortadaLibro";

export default function DetalleLibro() {
  const { id } = useParams();
  return <Ficha key={id} id={id} />;
}

function Ficha({ id }) {
  const consultar = useCallback((signal) => obtenerLibro(id, signal), [id]);
  const { datos: libro, cargando, error, reintentar } = useConsulta(consultar);
  if (cargando || error)
    return <EstadoConsulta {...{ cargando, error, reintentar }} />;
  if (!libro)
    return (
      <div className="panel p-8">
        <h1 className="titulo">Libro no encontrado</h1>
        <Link to="/catalogo" className="boton mt-5">
          Volver al catálogo
        </Link>
      </div>
    );

  return (
    <section>
      <Link to="/catalogo" className="text-sm font-semibold text-emerald-800">
        ← Volver al catálogo
      </Link>
      <div className="panel my-6 flex flex-wrap gap-6 p-7">
        <PortadaLibro libro={libro} />
        <div>
          <p className="text-sm text-emerald-800">{libro.genero}</p>
          <h1 className="titulo mt-2" data-cy="titulo-libro">
            {libro.titulo}
          </h1>
          <p className="mt-2">{libro.autor}</p>
          <p className="mt-1 text-sm text-stone-500">ISBN: {libro.isbn}</p>
          <p className="mt-5 font-semibold">
            Copias totales: {libro.copias} · Prestadas: {libro.prestadas} ·
            Disponibles: {libro.disponibles}
          </p>
        </div>
      </div>
      <h2 className="mb-4 font-serif text-2xl font-bold">Préstamos activos</h2>
      {libro.lectores.length ? (
        <div className="panel overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Fecha de préstamo</th>
                <th>Devolución prevista</th>
              </tr>
            </thead>
            <tbody>
              {libro.lectores.map((lector) => (
                <tr key={lector.id} data-cy="prestamo-libro">
                  <td>{lector.nombre}</td>
                  <td>{formatearFecha(lector.fechaPrestamo)}</td>
                  <td>{formatearFecha(lector.fechaDevolucion)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="panel p-6">Este libro no tiene préstamos activos.</p>
      )}
    </section>
  );
}
