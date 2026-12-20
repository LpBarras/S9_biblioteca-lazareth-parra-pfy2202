import { Link } from "react-router-dom";
import PortadaLibro from "./PortadaLibro";

export default function TarjetaLibro({ libro }) {
  return (
    <article className="panel overflow-hidden" data-cy="libro-card">
      <div className="flex gap-4 p-5">
        <PortadaLibro libro={libro} />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase text-emerald-800">
            {libro.genero}
          </p>
          <h3 className="mt-2 font-serif text-xl font-bold">{libro.titulo}</h3>
          <p className="mt-1 text-sm text-stone-600">{libro.autor}</p>
          <p className="mt-1 break-words text-xs text-stone-500">
            ISBN: {libro.isbn}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
            <span className={libro.disponibles ? "stock" : "sin-stock"}>
              {libro.disponibles} disponibles
            </span>
            <span className="rounded-md bg-stone-100 px-2 py-1">
              {libro.prestadas} prestadas
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-stone-100 px-5 pb-5 pt-4">
        <p className="text-sm font-semibold">Usuarios con préstamo activo</p>
        {libro.lectores.length ? (
          <ul className="mt-1 text-sm text-stone-600">
            {libro.lectores.map((lector) => (
              <li key={lector.id}>{lector.nombre}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-1 text-sm text-stone-500">Sin préstamos activos.</p>
        )}
        <Link
          className="mt-4 inline-block font-semibold text-emerald-800 underline"
          to={"/libros/" + libro.id}
        >
          Ver detalle de {libro.titulo}
        </Link>
      </div>
    </article>
  );
}
