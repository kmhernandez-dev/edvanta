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
| 2026-12-02 | Ficha de curso: decía «Gratis: todo el contenido» y «comprar cuando quieras», aunque la primera unidad es gratis y el curso completo se paga; el precio no explicaba 60.000/65.000/199.000 ni el plazo de 7 días | Sin commit (árbol de trabajo) | `/curso-de-buenas-practicas-de-manufactura-bpm`, `/curso-de-aseguramiento-de-la-calidad-farmaceutica`, `/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica` y todas las fichas propias | `node --check`; 44 archivos y 573 pruebas API; 53 archivos y 842 pruebas frontend; build final correcto |
| 2026-12-02 | JSON-LD de curso: `isAccessibleForFree: true` prometía el curso entero; sin autor ni fechas; descripción truncada con puntos suspensivos | Sin commit (árbol de trabajo) | fichas de curso | `datos-de-curso.test.js`, `direcciones-publicas.test.js` |
| 2026-12-02 | Escuela de Calidad: 111 palabras y ningún curso propio en el HTML inicial | Sin commit (árbol de trabajo) | `/escuelas/calidad-y-produccion-farmaceutica` | HTML local: 240 palabras y 12 cursos propios enlazados; `escuela-calidad-html.test.js` |
| 2026-12-02 | `sitemap-paginas.xml`: 186/186 URL con la fecha del build como `lastmod` | Sin commit (árbol de trabajo) | `/sitemap-paginas.xml` | Se omite `lastmod` cuando el HTML no declara fecha real; el índice deja de anunciar fechas falsas |
| 2026-12-02 | Títulos y descripciones de BPM, aseguramiento y riesgos sin la sigla o la modalidad | Sin commit (árbol de trabajo) | tres fichas prioritarias | `meta-seo.test.js`; longitudes 56/53/55 y 144/150/149 |
| 2026-12-11 | Google renderizaba fichas y clases como «No encontramos este curso» / «No pudimos cargar la clase»: robots.txt bloqueaba `/api/ficha` y `/api/clase-publica` | `2ffb297` (+ merge `b5438a9`) | todas las fichas y clases de `sitemap-cursos.xml` | Desplegado (API reiniciada 17:49 UTC). Prueba en tiempo real de GSC: la ficha muestra «Curso de Manipulación de Alimentos» y la clase «Agonistas beta-2…». `robots.txt` y `X-Robots-Tag: noindex` comprobados en producción |
| 2026-12-11 | Valoraciones y precio del certificado bloqueados para Google en la clase | `7c722c1` | clases abiertas | Desplegado; `robots.txt` en producción con las dos reglas y `X-Robots-Tag: noindex`. Falta que Google relea robots.txt (hasta 24 h) |
| 2026-12-11 | Tres sitemaps vacíos («falta la etiqueta url/XML» en GSC) | `2ffb297` | `sitemap-articulos-{cursos,vademecum,estudiantes}.xml` | Ya no se generan (404). Quitados en Search Console por Claude con el OK de Karla; quedan 8 sitemaps |
| 2026-12-11 | Duplicada: `/curso-de-manipulacion-de-alimentos-en-edutin` con título casi igual al del curso propio | `a54490d` | esa ficha | Desplegado: «Curso de manipulación de alimentos en Edutin Academy». Indexación de la ficha propia solicitada en GSC (11-dic, 12:5x) |
| 2026-12-11 | LCP 2,9 s (43 URL de artículos): Google Fonts bloqueante y capturas del cuerpo pedidas al inicio | `bec657f` | plantilla de artículos (y todo el sitio por `index.html`) | Desplegado; hoja de fuentes `non-blocking` y fuentes aplicadas; imágenes del cuerpo con `loading=lazy`. El dato real lo da GSC/CrUX en ~28 días; validación de CWV ya estaba «Iniciada» |
| 2026-12-11 | Prueba de Assist que fallaba según la fecha del día | `6489bf1` | — | 703/703 pruebas API, 880/880 frontend |

### Pendiente tras el 11-dic

- **No pedir indexación ni validar** hasta que la prueba en tiempo real salga sin bloqueos de lecturas públicas (decisión de Karla, 11-dic). Repetir la prueba de la clase de agonistas beta-2 cuando Google relea robots.txt; si sale limpia, validar «Rastreada: actualmente sin indexar» filtrando por `sitemap-cursos.xml`.
- La indexación de `/curso-de-manipulacion-de-alimentos` se pidió antes de esa decisión, con la ficha ya bien renderizada pero con robots.txt aún en caché de Google. No se repite.
- Logo de 135 KB pedido dos veces (`/img/logo-edvanta.png` y `?v=…`) en la ficha: «Otro error» en la prueba de Google; candidato a optimizar.
- Contenido delgado (competencias, rutas, `/br`, páginas fijas) y fichas de salud breves: siguientes lotes; las de salud con revisión de Karla.
