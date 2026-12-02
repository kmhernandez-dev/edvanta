# Registro GEO/SEO de edvanta.co

Lo usa el workflow `/edvanta-geo-seo`. Cada cambio se anota con su fecha, el hallazgo, el commit, las URL y cómo se verificó. Cada mes se anota la medición.

## Línea base — 2026-11-29

- **Chequeo:** `seo/geo-seo/chequeo-2026-11-29.md`, con 1 ✗ y 20 ⚠. Hay 11 sitemaps con 5.874 direcciones, y llms.txt pesa 97 KB.
- **Search Console (informe del 26-nov):** 1.470 indexadas, 1.594 en «Descubierta: actualmente sin indexar», 124 en «Rastreada» y 83 con noindex.
- **Tráfico:** desde el 22-nov hay unas 150-220 impresiones al día y 0-1 clic. Antes, del 13 al 21-nov, hubo un pico de 1.600-2.700 impresiones y 10-25 clics al día. La caída coincide con la actualización principal de Google de noviembre de 2026 y con la publicación en serie de las tandas.
- **Bots:** los de búsqueda entran, salvo **PerplexityBot, que recibe 403**. Los de entrenamiento (GPTBot, ClaudeBot, CCBot) están bloqueados. El Content-Signal dice `search=yes,ai-train=no,use=reference`.
- **Panel de IA** (`preguntas-ia.md`): todavía no se ha medido.

## Hallazgos para el primer plan (falta la aprobación de Karla)

| # | Hallazgo | Dónde | Quién |
|---|---|---|---|
| 1 | PerplexityBot recibe 403: Perplexity no puede leer ni citar el sitio | Cloudflare → AI Crawl Control | Karla |
| 2 | Inicio con título de 78 caracteres y descripción de 183 | prerender del inicio / `index.html` | código |
| 3 | Vademécum: JSON-LD sin `author` ni `dateModified`, primer párrafo de 17 palabras y sin enlaces a fuentes oficiales | plantilla del vademécum (`scripts/prerenderizar-paginas.mjs`) | código y revisión de Karla |
| 4 | Clases abiertas: JSON-LD sin `author` ni `dateModified` y sin fecha visible | `api/lib/clase-publica.js` | código |
| 5 | Todos los sitemaps ponen como lastmod el día del build, así que Google deja de confiar en esa fecha | `scripts/generar-sitemaps.mjs` (usar `updated` o la fecha de git) | código |
| 6 | llms.txt de 97 KB: debería ser un índice breve, con lo largo en `llms-full.txt` | `scripts/llms-*.mjs` | código |
| 7 | `/carreras` (143 palabras) y `/br` (146) casi sin texto en el HTML | `scripts/lib/contenido-grafo-profesional.mjs`, `contenido-brasil.mjs` | código y contenido |
| 8 | Calidad de las tandas generadas (unos 3.500 artículos) frente a la caída desde el 22-nov | medir con `/seo content` en muestras antes de decidir | diagnóstico |
| 9 | Pendientes anteriores: perfiles de marca y `sameAs`, verificación en Bing Webmaster Tools, chunk de artículos de 1,66 MB que carga el inicio, VideoObject (falta la clave de la API de YouTube) | varios | Karla y código |

## Cambios

| Fecha | Hallazgo | Commit | URL | Verificación |
|---|---|---|---|---|
