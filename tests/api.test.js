import {
  obtenerCatalogo,
  obtenerLibro,
  obtenerUsuarios,
} from "../src/services/api";

beforeEach(() => {
  global.fetch = jest.fn();
});

test("REST envía una petición al catálogo y devuelve datos JSON", async () => {
  const datos = { generos: ["Narrativa"], libros: [] };
  const signal = new AbortController().signal;
  fetch.mockResolvedValue({ ok: true, json: async () => datos });
  expect(await obtenerCatalogo(signal)).toEqual(datos);
  expect(fetch.mock.calls[0][0].pathname).toBe("/api/libros");
  expect(fetch.mock.calls[0][1]).toEqual({ signal });
});

test("GraphQL envía POST, nombre de consulta y variables", async () => {
  fetch.mockResolvedValue({
    ok: true,
    json: async () => ({ data: { libro: { id: "l1" }, usuarios: [] } }),
  });
  expect(await obtenerLibro("l1")).toEqual({ id: "l1" });
  expect(await obtenerUsuarios()).toEqual([]);
  const [url, opciones] = fetch.mock.calls[0];
  expect(url.pathname).toBe("/graphql");
  expect(opciones.method).toBe("POST");
  expect(JSON.parse(opciones.body)).toEqual(
    expect.objectContaining({
      query: expect.stringContaining("ObtenerLibro"),
      variables: { id: "l1" },
    }),
  );
  expect(JSON.parse(fetch.mock.calls[1][1].body).query).toContain(
    "ObtenerUsuarios",
  );
});

test("maneja fallos HTTP de REST y GraphQL y errores de la operación GraphQL", async () => {
  fetch.mockResolvedValueOnce({ ok: false });
  await expect(obtenerCatalogo()).rejects.toThrow(
    "No se pudo cargar el catálogo.",
  );
  fetch.mockResolvedValueOnce({ ok: false });
  await expect(obtenerLibro("l1")).rejects.toThrow(
    "No se pudo consultar la información.",
  );
  fetch.mockResolvedValueOnce({
    ok: true,
    json: async () => ({ errors: [{ message: "Consulta inválida" }] }),
  });
  await expect(obtenerUsuarios()).rejects.toThrow("Consulta inválida");
  fetch.mockResolvedValueOnce({
    ok: true,
    json: async () => ({ data: { libro: null } }),
  });
  expect(await obtenerLibro("x")).toBeNull();
});
