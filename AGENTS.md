# AGENTS.md — FiltrAR (filtrar-next)

## Sistema
Sitio mayorista de bombillas para mate (prod: https://filtrargentina.cloud, deploy en Vercel desde `main`).
Next.js 16 App Router + React 19 + TypeScript strict + Tailwind v4. Sin base de datos propia: los productos y precios vienen de **Baserow** (API REST) vía `lib/baserow.ts`. El pedido se arma en el catálogo (mínimo 50 u. en total) y se envía como mensaje prearmado por **WhatsApp** (`wa.me`); no hay checkout ni auth.

## Comandos
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # verificación principal (type-check + build); correr antes de commitear
npm run lint     # eslint (config flat: eslint.config.mjs)
npm start        # sirve el build
node compress-images.mjs   # opcional: comprime public/ → public/_compressed/ (requiere `npm i -D sharp`, no está en package.json)
```
No hay tests. Validar con `build` + `lint` y revisando `/`, `/catalogo`, `/nosotros` en el navegador.

## Env (`.env.local`, ver `.env.local.example`)
- `BASEROW_TOKEN`, `BASEROW_TABLE_ID` — solo servidor. Sin ellas `/catalogo` muestra estado de error.

## Mapa
```
app/
  layout.tsx            metadata SEO global, fuente Inter, JSON-LD
  page.tsx              landing (compone secciones de components/); ISR revalidate=60
  catalogo/page.tsx     server: fetch Baserow + imágenes; ISR revalidate=60 (no usar searchParams: la volvería dinámica)
  nosotros/page.tsx     página estática
  api/precios           GET  → ProductoPublico[] (revalidate 60; hoy no la usa el front)
  api/verificar-precio  POST {items:[{id,nombre,cantidad,precioVisto}]} → {ok} | {ok:false,itemsActualizados} | 409 si id no existe
  sitemap.ts, robots.ts agregar acá toda página nueva
components/             un componente por archivo, PascalCase, export default
  CatalogoCalculadora   carrito + verificación de precio + link WhatsApp (client); lee ?p=<id> de window.location para resaltar
  ModelosDestacados     server: 3 productos fijos (DESTACADOS_IDS) en la home
  ImagenCarousel        fotos con flechas y puntos; `puntosArriba` si un panel tapa la parte de abajo
  PriceModal            modal cuando cambió un precio
lib/baserow.ts          tipos Baserow, fetchProductos({ fresco? }) (server-only), toPublico()
                        por defecto cacheado 60 s; { fresco: true } = no-store, solo para verificar-precio
lib/imagenes.ts         getImagenesProducto(id) (server-only, lee public/productos), IMAGEN_FALLBACK
lib/faq.ts              PREGUNTAS_FRECUENTES: fuente única de la sección de la home y del JSON-LD FAQPage (components/PreguntasFrecuentes)
lib/seo.ts              OG_IMAGE (/og-image.jpg 1200×630) y OG_BASE: toda página con `openGraph` propio debe hacer `...OG_BASE` (Next no combina con el layout)
lib/analytics.ts        GA_ID de GA4, trackEvento(), trackPedidoWhatsApp() (evento generate_lead al enviar pedido)
components/GoogleAnalytics.tsx  carga gtag solo si VERCEL_ENV === 'production' (en local/preview no hay tracking)
components/WhatsAppTracker.tsx  evento contacto_whatsapp en todo clic a wa.me; todo link nuevo a WhatsApp lleva data-ubicacion="<lugar>"
public/productos/PNNN/  imágenes por producto: carpeta = id Baserow con padding 3 (id 4 → P004); archivos 1.webp, 2.webp… (orden numérico = orden del carrusel)
```

## Convenciones
- Código, nombres, comentarios, UI y commits en **español** (es-AR, voseo: "Armá", "Intentá").
- Ramas: los cambios visuales van primero a `prueba` (Vercel genera un preview) y pasan a `main` recién con el OK del dueño.
- Commits: Conventional Commits en español (`feat:`, `fix:`, `perf:`, `chore:`, `SEO:`, `assets:`).
- Estilo: comillas simples, sin punto y coma (salvo archivos generados por create-next-app), imports con alias `@/`.
- Server Components por defecto; `'use client'` solo en componentes interactivos.
- **Seguridad de precios:** nunca enviar al cliente `Costo_Proveedor` ni `Margen_Ganancia`. Todo dato de Baserow pasa por `toPublico()`. `fetchProductos()` nunca desde un Client Component.
- Precios: `Number(...)` al leer de Baserow; formatear con `toLocaleString('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 })`.
- Diseño de todas las páginas (tokens y clases en `app/globals.css`):
  - Solo cuatro tamaños de letra: `text-dato` (88 px, un solo número por pantalla), `text-titulo`, `text-cuerpo` (17 px), `text-nota` (13 px). Pesos: 400 y 600.
  - Márgenes, rellenos y separaciones en múltiplos de 8 px (Tailwind: 2, 4, 6, 8, 10, 12, 16, 24).
  - Un solo botón dorado por bloque; la acción secundaria va como texto.
  - `.vidrio` para paneles sobre foto o luz; `.luz-foto` tiñe fotos de ambiente (el acero debe seguir viéndose plateado); `.luz-ambiental` es el fondo de `main`.
  - Encabezado de página: `.hero-foto` + `.luz-foto` con el dato principal en `text-dato`; sumar `.hero-foto-baja` si en celular el texto ocupa toda la foto.
  - Tarjeta de producto (home y catálogo): foto grande y panel `.vidrio` montado abajo, con el precio en `text-titulo`.
- Imágenes: WebP comprimido, `next/image` con `sizes`; `priority`/`fetchPriority="high"` solo above-the-fold, resto lazy.
- Constantes de negocio duplicadas en varios archivos (buscar y cambiar en todos):
  - Número WhatsApp `5491178238318` → `grep -rn 5491178238318 app components`
  - `MIN_UNIDADES = 50` y textos "50 unidades" en componentes y metadata.
  - URL base `https://filtrargentina.cloud` en `layout.tsx`, `sitemap.ts`, `robots.ts`, metadata de páginas.

## Ignorar
`node_modules/`, `.next/`, `out/`, `build/`, `.vercel/`, `next-env.d.ts`, `package-lock.json` (no editar a mano), `public/_compressed/` y `public/_originals/` (salidas del script). No leer ni commitear `.env.local`.
