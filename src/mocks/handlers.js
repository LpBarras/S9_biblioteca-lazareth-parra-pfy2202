import { http, HttpResponse, graphql } from 'msw';
import { listarCatalogo, buscarLibro, listarUsuarios } from '../data/consultas';

// Las rutas coinciden tanto en localhost como en Ghpages.
const apiGraphQL = graphql.link('*/graphql');

export const handlers = [
  http.get('*/api/libros', () => HttpResponse.json(listarCatalogo())),
  apiGraphQL.query('ObtenerLibro', ({ variables }) =>
    HttpResponse.json({ data: { libro: buscarLibro(variables.id) } }),
  ),
  apiGraphQL.query('ObtenerUsuarios', () =>
    HttpResponse.json({ data: { usuarios: listarUsuarios() } }),
  ),
];
