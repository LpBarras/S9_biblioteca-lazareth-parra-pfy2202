// Portadas tipográficas originales, creadas con CSS y datos de cada libro.
export default function PortadaLibro({ libro }) {
  return (
    <div aria-hidden="true" className={"portada portada-" + libro.color}>
      <span className="text-xs uppercase tracking-widest">{libro.genero}</span>
      <span className="font-serif text-xl leading-tight">{libro.titulo}</span>
      <span className="text-xs opacity-90">{libro.autor}</span>
    </div>
  );
}
