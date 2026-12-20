import { render, screen, within, waitFor, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "../src/App";
import EstadoConsulta from "../src/components/EstadoConsulta";
import {
  listarCatalogo,
  buscarLibro,
  listarUsuarios,
} from "../src/data/consultas";

// Simula respuestas controladas en RTL; la suite handlers.test.js prueba MSW real.
const respuesta = (datos) => ({ ok: true, json: async () => datos });
function mockAPI() {
  global.fetch = jest.fn(async (url, opciones) => {
    if (url.pathname.endsWith("/api/libros"))
      return respuesta(listarCatalogo());
    const { query, variables } = JSON.parse(opciones.body);
    return respuesta({
      data: query.includes("ObtenerLibro")
        ? { libro: buscarLibro(variables.id) }
        : { usuarios: listarUsuarios() },
    });
  });
}

function abrir(ruta = "/") {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <App />
    </MemoryRouter>,
  );
}
beforeEach(mockAPI);

test("inicio, catálogo, filtros y detalle GraphQL con usuarios y fechas", async () => {
  const user = userEvent.setup();
  abrir();
  expect(
    screen.getByRole("heading", { name: "Cada libro, una nueva historia." }),
  ).toBeVisible();
  await user.click(screen.getByRole("link", { name: "Explorar catálogo" }));
  expect(await screen.findByText("12 libros encontrados")).toBeVisible();
  expect(screen.getAllByRole("article")).toHaveLength(12);
  await user.selectOptions(screen.getByLabelText("Género"), "Narrativa");
  expect(screen.getByText("3 libros encontrados")).toBeVisible();
  await user.type(screen.getByLabelText("Buscar libro"), "jardin");
  expect(screen.getByText("1 libros encontrados")).toBeVisible();
  const tarjeta = screen.getByRole("article");
  expect(within(tarjeta).getByText("3 disponibles")).toBeVisible();
  expect(within(tarjeta).getByText("Camila Fernández")).toBeVisible();
  await user.click(within(tarjeta).getByRole("link"));
  expect(
    await screen.findByRole("heading", { name: "El jardín de las horas" }),
  ).toBeVisible();
  expect(screen.getByText("24/12/2026")).toBeVisible();
  expect(screen.getByText("Diego Martínez")).toBeVisible();
  await user.click(screen.getByRole("link", { name: /Volver al catálogo/ }));
  expect(await screen.findByText("12 libros encontrados")).toBeVisible();
  await user.type(screen.getByLabelText("Buscar libro"), "XYZ");
  expect(screen.getByText("No se encontraron libros.")).toBeVisible();
});

test("libro agotado, libro sin préstamos y ruta inexistente", async () => {
  const { unmount } = abrir("/catalogo");
  expect(await screen.findByText("0 disponibles")).toBeVisible();
  expect(screen.getAllByText("Sin préstamos activos.").length).toBeGreaterThan(
    0,
  );
  unmount();
  const ficha = abrir("/libros/l3");
  expect(
    await screen.findByText("Este libro no tiene préstamos activos."),
  ).toBeVisible();
  ficha.unmount();
  const invalida = abrir("/libros/999");
  expect(
    await screen.findByRole("heading", { name: "Libro no encontrado" }),
  ).toBeVisible();
  invalida.unmount();
  abrir("/desconocida");
  expect(
    screen.getByRole("heading", { name: "Página no encontrada" }),
  ).toBeVisible();
});

test("usuarios: búsqueda, préstamo devuelto, estado sin coincidencias y detalle", async () => {
  const user = userEvent.setup();
  abrir("/usuarios");
  expect(
    await screen.findByRole("heading", { name: "Camila Fernández" }),
  ).toBeVisible();
  expect(screen.getAllByRole("article")).toHaveLength(5);
  await user.type(screen.getByLabelText("Buscar usuario"), "Antonia");
  expect(screen.getAllByRole("article")).toHaveLength(1);
  await user.selectOptions(
    screen.getByLabelText("Estado del préstamo"),
    "Devuelto",
  );
  expect(
    screen.getByRole("link", { name: "Cartas de invierno" }),
  ).toBeVisible();
  expect(screen.getByText("04/12/2026")).toBeVisible();
  await user.clear(screen.getByLabelText("Buscar usuario"));
  await user.type(screen.getByLabelText("Buscar usuario"), "Diego");
  expect(screen.getByText("No hay préstamos con este estado.")).toBeVisible();
  await user.clear(screen.getByLabelText("Buscar usuario"));
  await user.type(screen.getByLabelText("Buscar usuario"), "Nobody");
  expect(screen.getByText("No se encontraron usuarios.")).toBeVisible();
  await user.clear(screen.getByLabelText("Buscar usuario"));
  await user.type(screen.getByLabelText("Buscar usuario"), "Antonia");
  await user.click(screen.getByRole("link", { name: "Cartas de invierno" }));
  expect(
    await screen.findByRole("heading", { name: "Cartas de invierno" }),
  ).toBeVisible();
});

test.each(["/catalogo", "/libros/l1", "/usuarios"])(
  "muestra carga, error y reintento en %s",
  async (ruta) => {
    const user = userEvent.setup();
    const real = fetch.getMockImplementation();
    let rechazar;
    fetch.mockImplementationOnce(
      () =>
        new Promise((_resolve, reject) => {
          rechazar = reject;
        }),
    );
    abrir(ruta);
    expect(screen.getByRole("status")).toHaveTextContent("Cargando");
    await act(async () => rechazar(new Error("Sin conexión")));
    expect(await screen.findByRole("alert")).toHaveTextContent("Sin conexión");
    fetch.mockImplementation(real);
    await user.click(screen.getByRole("button", { name: "Reintentar" }));
    await waitFor(() =>
      expect(screen.queryByRole("status")).not.toBeInTheDocument(),
    );
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  },
);

test("ignora respuestas de una consulta desmontada", async () => {
  let resolver;
  fetch.mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        resolver = resolve;
      }),
  );
  const vista = abrir("/catalogo");
  vista.unmount();
  await act(async () => resolver(respuesta(listarCatalogo())));
  let rechazar;
  fetch.mockImplementationOnce(
    () =>
      new Promise((_resolve, reject) => {
        rechazar = reject;
      }),
  );
  const otra = abrir("/catalogo");
  otra.unmount();
  await act(async () => rechazar(new Error("Cancelada")));
});

test("EstadoConsulta no muestra nada cuando no hay carga ni error", () => {
  const { container } = render(<EstadoConsulta cargando={false} error="" />);
  expect(container).toBeEmptyDOMElement();
});
