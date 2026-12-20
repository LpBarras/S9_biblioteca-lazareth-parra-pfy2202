/** @jest-environment node */
import { setupServer } from "msw/node";
import { handlers } from "../src/mocks/handlers";

const server = setupServer(...handlers);
beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

test("MSW intercepta REST y GraphQL y devuelve relaciones del catalogo", async () => {
  const base = "http://localhost:5173/biblioteca-lazareth-parra-pfy2202/";
  const catalogo = await fetch(base + "api/libros");
  expect(catalogo.status).toBe(200);
  expect((await catalogo.json()).libros).toHaveLength(12);
  async function consultar(query, variables) {
    const respuesta = await fetch(base + "graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables }),
    });
    expect(respuesta.status).toBe(200);
    return (await respuesta.json()).data;
  }
  const consulta =
    "query ObtenerLibro($id: ID!) { libro(id: $id) { titulo disponibles } }";
  expect((await consultar(consulta, { id: "l1" })).libro.disponibles).toBe(3);
  expect((await consultar(consulta, { id: "x" })).libro).toBeNull();
  expect(
    (await consultar("query ObtenerUsuarios { usuarios { nombre } }", {}))
      .usuarios,
  ).toHaveLength(5);
});
