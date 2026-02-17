# Bridge WPX Vercel Starter

Repositorio base, limpio y publico para no-coders.

## Que hace

- Lee contenido desde el plugin Bridge WPX en WordPress.
- Renderiza rutas dinamicas por slug (`/home`, `/landing`, etc).
- Soporta ISR para actualizar contenido sin rebuild completo.

## Requisitos

- WordPress con plugin Bridge WPX activo.
- Endpoint funcionando: `/wp-json/bridge-wpx/v1/page/{slug}`.

## Uso local rapido

1. Copia variables:
   - `cp .env.example .env.local`
2. Define:
   - `WP_BASE_URL=https://tu-wordpress.com`
3. Instala y ejecuta:
   - `npm install`
   - `npm run dev`
4. Prueba:
   - `http://localhost:3000/home`

## Deploy en Vercel

1. Crea repo publico desde esta carpeta.
2. Importa el repo en Vercel.
3. Agrega variable de entorno:
   - `WP_BASE_URL=https://tu-wordpress.com`
4. Deploy.
5. Crea Deploy Hook en Vercel y pegalo en WordPress:
   - `Bridge WPX > Diagnostics > Deploy Hook URL`

## Estructura

- `app/[slug]/page.tsx`: pagina dinamica por slug.
- `lib/bridge-api.ts`: consumo del endpoint de WordPress.
- `components/bridge/*`: componentes visuales base.
