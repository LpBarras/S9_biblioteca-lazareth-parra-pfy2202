import { useEffect, useState } from 'react';

// Comparte el manejo de carga, error y reintento entre las páginas.
export default function useConsulta(consultar) {
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controlador = new AbortController();
    consultar(controlador.signal)
      .then(resultado => { if (!controlador.signal.aborted) setDatos(resultado); })
      .catch(fallo => { if (!controlador.signal.aborted) setError(fallo.message); })
      .finally(() => { if (!controlador.signal.aborted) setCargando(false); });
    return () => controlador.abort();
  }, [consultar, intento]);

  function reintentar() {
    setCargando(true);
    setError('');
    setIntento(n => n + 1);
  }

  return { datos, cargando, error, reintentar };
}
