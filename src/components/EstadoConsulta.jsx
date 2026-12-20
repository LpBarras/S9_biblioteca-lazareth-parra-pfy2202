export default function EstadoConsulta({ cargando, error, reintentar }) {
  if (cargando)
    return (
      <p role="status" className="panel p-8 text-center text-slate-600">
        Cargando información…
      </p>
    );
  if (error)
    return (
      <div role="alert" className="panel p-6 text-red-800">
        <p>{error}</p>
        <button onClick={reintentar} className="boton mt-4">
          Reintentar
        </button>
      </div>
    );
  return null;
}
