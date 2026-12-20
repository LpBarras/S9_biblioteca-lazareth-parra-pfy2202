import { Link } from "react-router-dom";

export default function Inicio() {
  return (
    <>
      <section className="grid gap-8 rounded-3xl bg-emerald-950 p-8 text-white md:grid-cols-[1.4fr_1fr] md:p-14">
        <div className="self-center">
          <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-emerald-200">
            Biblioteca para Todos
          </p>
          <p className="mt-5 max-w-lg text-emerald-100">
            Consulta nuestro catálogo, revisa la disponibilidad de ejemplares y
            conoce los préstamos registrados de los lectores.
          </p>
          <Link
            className="mt-8 inline-block rounded-lg bg-amber-100 px-5 py-3 font-bold text-emerald-950"
            to="/catalogo"
          >
            Explorar catálogo
          </Link>
        </div>
        <div aria-hidden="true" className="estante">
          <div className="libro-deco bg-amber-200 text-emerald-950">
            Páginas
            <br />
            abiertas
          </div>
          <div className="libro-deco bg-teal-700">
            Historias
            <br />
            del mundo
          </div>
          <div className="libro-deco bg-rose-300 text-emerald-950">
            Entre
            <br />
            líneas
          </div>
        </div>
      </section>
      <section className="mt-9 grid gap-5 md:grid-cols-2">
        <div className="panel p-7">
          <h2 className="font-serif text-2xl font-bold">Catálogo de libros</h2>
          <p className="my-3 text-stone-600">
            Filtra por género, busca por título y revisa qué ejemplares están
            disponibles.
          </p>
          <Link to="/catalogo" className="text-emerald-800 underline">
            Ver libros
          </Link>
        </div>
        <div className="panel p-7">
          <h2 className="font-serif text-2xl font-bold">
            Usuarios y préstamos
          </h2>
          <p className="my-3 text-stone-600">
            Consulta los libros prestados, sus fechas y el estado de devolución.
          </p>
          <Link to="/usuarios" className="text-emerald-800 underline">
            Ver usuarios
          </Link>
        </div>
      </section>
    </>
  );
}
