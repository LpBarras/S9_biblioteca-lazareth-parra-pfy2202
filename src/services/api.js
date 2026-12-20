// Las rutas relativas también funcionan bajo la carpeta del repositorio en gh pges
export async function obtenerCatalogo(signal) {
  const respuesta = await fetch(new URL("./api/libros", document.baseURI), {
    signal,
  });
  if (!respuesta.ok) throw new Error("No se pudo cargar el catálogo.");
  return respuesta.json();
}

const CONSULTA_LIBRO = `
  query ObtenerLibro($id: ID!) {
    libro(id: $id) {
      id titulo autor isbn genero copias color prestadas disponibles
      lectores { id nombre fechaPrestamo fechaDevolucion }
    }
  }
`;
const CONSULTA_USUARIOS = `
  query ObtenerUsuarios {
    usuarios {
      id nombre
      prestamos {
        id estado fechaPrestamo fechaDevolucion
        libro { id titulo autor isbn }
      }
    }
  }
`;

async function consultarGraphQL(query, variables, signal) {
  const respuesta = await fetch(new URL("./graphql", document.baseURI), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    signal,
  });
  if (!respuesta.ok) throw new Error("No se pudo consultar la información.");
  const resultado = await respuesta.json();
  if (resultado.errors?.length) throw new Error(resultado.errors[0].message);
  return resultado.data;
}

export async function obtenerLibro(id, signal) {
  const data = await consultarGraphQL(CONSULTA_LIBRO, { id }, signal);
  return data.libro;
}

export async function obtenerUsuarios(signal) {
  const data = await consultarGraphQL(CONSULTA_USUARIOS, {}, signal);
  return data.usuarios;
}
