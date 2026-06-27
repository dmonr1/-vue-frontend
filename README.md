# Gestion de Productos Frontend

Frontend en Vue 3 + Vite + Pinia para consumir la API de productos y categorias.

## Requisitos

- Node.js 22+
- NPM 11+
- API backend activa en `http://localhost:8080/api`

## Levantar localmente

```bash
cp .env.example .env
npm install
npm run dev
```

URL:

- Frontend: `http://localhost:5173`

## Levantar con Docker

```bash
cp .env.example .env
docker compose up -d --build
```

## Variables de entorno

```bash
VITE_API_BASE_URL=http://localhost:8080/api
```

## Vistas incluidas

- Dashboard inicial con resumen de productos, categorias, valor de inventario y stock bajo.
- Listado de productos con filtro por categoria.
- Formulario de creacion y edicion de productos.
- Listado, creacion, edicion y eliminacion de categorias.

## Manejo de estado y errores

- Pinia centraliza `loading`, `success`, `error` y `validationErrors`.
- Axios usa un interceptor global en `src/services/http.js`.
- Los errores de red, respuestas 4xx y 5xx se normalizan con `src/utils/errorParser.js`.
- Las alertas visuales aparecen con `StatusAlert` y `ToastStack`.

## Validaciones frontend

El formulario de producto valida antes de enviar:

- Nombre requerido.
- Precio numerico y mayor que 0.
- Stock entero mayor o igual que 0.
- Categoria obligatoria.

El formulario de categoria valida:

- Nombre requerido.

## Estructura

- `src/components`: layout, formularios, alertas y spinner.
- `src/views`: pantallas principales.
- `src/stores`: stores Pinia de productos, categorias y notificaciones.
- `src/router`: rutas Vue Router.
- `src/services`: cliente Axios y servicios HTTP.
- `src/utils`: utilidades compartidas.

## Comandos utiles

```bash
npm run dev
npm run build
npm run preview
```
