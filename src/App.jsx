import { Routes, Route, Link } from "react-router-dom";
import Navegacion from "./components/Navegacion";
import Inicio from "./pages/Inicio";
import Catalogo from "./pages/Catalogo";
import DetalleLibro from "./pages/DetalleLibro";
import Usuarios from "./pages/Usuarios";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navegacion />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/libros/:id" element={<DetalleLibro />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route
            path="*"
            element={
              <div className="panel p-8">
                <h1 className="titulo">Página no encontrada</h1>
                <Link className="boton mt-5" to="/">
                  Volver al inicio
                </Link>
              </div>
            }
          />
        </Routes>
      </main>
      <footer className="border-t border-stone-200 bg-white py-6 text-center text-sm text-stone-500">
        Lecturas para Todos · PFY2202 · Lazareth Parra
      </footer>
    </div>
  );
}
