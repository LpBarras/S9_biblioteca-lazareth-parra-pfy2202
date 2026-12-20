describe("Lecturas para Todos: flujos principales", () => {
  // Los datos llegan desde MSW; no reemplazamos las respuestas con cy.intercept.
  it("entra sin login, muestra catálogo REST y disponibilidad", () => {
    cy.visit("/");
    cy.contains("Explorar catálogo").should("be.visible");
    cy.contains("Explorar catálogo").click();
    cy.get('[data-cy="libro-card"]').should("have.length", 12);
    cy.contains('[data-cy="libro-card"]', "El último satélite").within(() => {
      cy.contains("0 disponibles").should("be.visible");
      cy.contains("2 prestadas").should("be.visible");
      cy.contains("Diego Martínez").should("be.visible");
    });
  });

  it("filtra por género, busca y maneja resultados vacíos", () => {
    cy.visit("/#/catalogo");
    cy.get('[data-cy="genero"]').select("Narrativa");
    cy.get('[data-cy="libro-card"]').should("have.length", 3);
    cy.get('[data-cy="buscar-libro"]').type("jardin");
    cy.get('[data-cy="libro-card"]').should("have.length", 1);
    cy.get('[data-cy="buscar-libro"]').clear().type("sin coincidencias");
    cy.contains("No se encontraron libros.").should("be.visible");
  });

  it("abre el detalle GraphQL, muestra fechas y vuelve al catálogo", () => {
    cy.visit("/#/catalogo");
    cy.contains("Ver detalle de El jardín de las horas").click();
    cy.get('[data-cy="titulo-libro"]').should(
      "have.text",
      "El jardín de las horas",
    );
    cy.get('[data-cy="prestamo-libro"]').should("have.length", 2);
    cy.contains("24/12/2026").should("be.visible");
    cy.contains("Volver al catálogo").click();
    cy.get('[data-cy="libro-card"]').should("have.length", 12);
  });

  it("consulta usuarios GraphQL, filtra préstamos y navega a libro", () => {
    cy.visit("/#/usuarios");
    cy.get('[data-cy="usuario-card"]').should("have.length", 5);
    cy.get('[data-cy="buscar-usuario"]').type("Antonia");
    cy.get('[data-cy="usuario-card"]').should("have.length", 1);
    cy.get('[data-cy="estado-prestamo"]').select("Devuelto");
    cy.get('[data-cy="prestamo-usuario"]').should("have.length", 1);
    cy.contains("04/12/2026").should("be.visible");
    cy.contains("Cartas de invierno").click();
    cy.contains("Este libro no tiene préstamos activos.").should("be.visible");
  });

  it("verifica rutas inexistentes y navegación de retorno", () => {
    cy.visit("/#/libros/999");
    cy.contains("Libro no encontrado").should("be.visible");
    cy.contains("Volver al catálogo").click();
    cy.get('[data-cy="libro-card"]').should("have.length", 12);
    cy.visit("/#/inexistente");
    cy.contains("Página no encontrada").should("be.visible");
    cy.contains("Volver al inicio").click();
    cy.contains("Explorar catálogo").should("be.visible");
  });

  it("mantiene las consultas en una pantalla móvil y muestra estados vacíos", () => {
    cy.viewport(390, 844);
    cy.visit("/#/usuarios");
    cy.get('[data-cy="buscar-usuario"]').type("Diego");
    cy.get('[data-cy="estado-prestamo"]').select("Devuelto");
    cy.contains("No hay préstamos con este estado.").should("be.visible");
    cy.get('[data-cy="buscar-usuario"]').clear().type("XYZ");
    cy.contains("No se encontraron usuarios.").should("be.visible");
  });
});
