import { NavLink, Link } from "react-router-dom";

export default function Navegacion() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-5 py-5">
        <Link
          to="/"
          className="flex items-center gap-3 font-bold text-emerald-950"
        >
          <span
            aria-hidden="true"
            className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-900 text-2xl text-white"
          >
            ▤
          </span>
          <span>
            Lecturas para Todos
            <small className="block font-normal text-stone-500">
              Biblioteca
            </small>
          </span>
        </Link>
        <nav
          aria-label="Navegación principal"
          className="flex flex-wrap gap-5 text-sm font-semibold"
        >
          <NavLink end to="/">
            Inicio
          </NavLink>
          <NavLink to="/catalogo">Catálogo</NavLink>
          <NavLink to="/usuarios">Usuarios y préstamos</NavLink>
        </nav>
      </div>
    </header>
  );
}
