# Lecturas para Todos

**Lazareth Parra | Desarrollo Frontend II | PFY2202**

## Objetivo 

El sistema permite consultar un catálogo de 12 libros de cuatro géneros y cinco usuarios ficticios, con préstamos activos y devueltos. 
Se calcula el stock de cada libro a partir de los préstamos activos. 
Se muestran como máximo diez libros por género, límite aplicado por el servicio REST antes de filtrar. Se puede ingresar directamente, sin login, y no se permite crear, modificar o eliminar registros.

En préstamos activos la devolución corresponde a la fecha prevista, y en devueltos al registro de devolución.
El estado no se actualiza automáticamente por el día actual ya que no un sistema real de gestión.


## Tecnologías utilizadas

- HTML, JavaScript, CSS, React y Tailwind CSS para la interfaz responsiva.
- React Router para navegar entre las vistas.
- MSW para simular las API REST y GraphQL.
- Fetch API
- Jest y React Testing Library para las pruebas unitarias y de componentes.
- Cypress e Istanbul/nyc para las pruebas end-to-end y su cobertura.
- ESLint para analizar la calidad del codigo, Vite para ejecutar y compilar el proyecto.

## Funcionalidades
*los libros no son reales

- Listado y búsqueda de libros por título, autor o ISBN.
- Filtro por género, con hasta 10 libros por género.
- Consulta de copias disponibles y prestadas, y lectores con préstamos activos.
- Detalle del libro con las fechas de sus préstamos.
- Consulta de usuarios, búsqueda por nombre y filtro por estado del préstamo.
- Manejo de estados de carga, error, reintento y resultados vacíos.

No incluye autenticación, modificación de datos ni operaciones de préstamo.

## Instalación y ejecución
npm install
npm run dev

## Pruebas y compilación

- `npm run test`: pruebas unitarias.
- `npm run test:coverage`: ejecuta las pruebas unitarias y genera el informe de cobertura.
- `npm run test:e2e:coverage`: ejecuta las pruebas end-to-end y genera informe.
- `npm run lint`: verifica la calidad del código mediante ESLint.
- `npm run build`: genera la versión de producción.
- `npm run preview`: permite visualizar la versión compilada.

El reporte unitario esta en `coverage/index.html`. El reporte E2E en `coverage-e2e/index.html .

## hrramientas extras utilizadas

- Babel: permite que Jest interprete correctamente el código JavaScript moderno y JSX utilizado en React.
- jsdom:simula el DOM del navegador para ejecutar pruebas de componentes sin abrir la aplicación.
- Istanbul, nyc y Cypress Code Coverage: permiten medir y generar informes de cobertura de las pruebas e2e
- start-server-and-test: automatiza el inicio del servidor y la ejecución de las pruebas Cypress.
- useConsulta: hook personalizado que reutiliza la lógica de consultas, estados de carga, errores y reintentos.
- useCallback: mantiene estable la función de consulta y evita solicitudes innecesarias.
- flatMap permite agrupar y combinar los libros, respetando el máximo de diez distintos por género.
- Normalización de caracteres para búsquedas sin distinguir mayúsculas, minúsculas ni tildes.
- @apply: permite agrupar clases de Tailwind CSS para reutilizar estilos.