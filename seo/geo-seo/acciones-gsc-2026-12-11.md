# Search Console, error por error: causa y acción correctiva (11-dic-2026)

**Fuente.** Lo revisé en Search Console con la sesión de Karla el 11-dic. Los datos de indexación son del 6-dic. Copié los ejemplos de cada motivo (Google muestra hasta 1.000 por motivo) a `seo/geo-seo/gsc-ejemplos-2026-12-06/` y crucé cada uno con lo que responde hoy la web, sin ejecutar JavaScript. El cruce está en `scripts/inventario-indexacion.mjs` y el resultado en `inventario-indexacion-2026-12-11.csv`.

**Lo que hice en Search Console:** solo lectura y dos «Probar URL publicada». No validé, no pedí indexación y no quité sitemaps.

## 0. El hallazgo que explica la mayor parte

**Google renderiza las fichas de curso y las clases como páginas de error.**

| URL probada (prueba en tiempo real del 11-dic) | Lo que renderiza Google |
|---|---|
| `/curso-de-manipulacion-de-alimentos` | «No encontramos este curso.» |
| `/curso-de-farmacologia-respiratoria/clase/agonistas-beta-2-saba-y-laba-salbutamol-formoterol` | «Esta clase no está disponible. No pudimos cargar la clase.» |

- **Evidencia de Google.** En la versión rastreada, «Recursos de la página», Google lista: *«Un archivo robots.txt bloquea el robot de Google — XHR https://edvanta.co/api/ficha/curso-de-manipulacion-de-alimentos»*.
- **Causa confirmada.**
  1. `robots.txt` tiene `Disallow: /api/`.
  2. El renderizador de Google no puede pedir `/api/ficha/…` ni `/api/clase-publica/…`.
  3. La app reemplaza el HTML del servidor, que sí trae la ficha completa con H1, y pinta el error.
- **Afecta a:** 863 URL de `sitemap-cursos.xml` (239 fichas y 624 clases). Ahí Search Console cuenta 929 indexadas y 893 sin indexar.
- **Afecta probablemente también a:** las páginas que cargan datos de `/api/skills`, `/api/learning-paths` y `/api/careers`. Son `/competencias/*` (50 en el sitemap, con 30–50 palabras en el HTML), `/rutas/*` y `/carreras/*`. Esto no lo probé en Search Console.
- **Lo que esto no prueba:** que sea la única causa de «Rastreada/Descubierta». Sí es un defecto real, y es grave.

**Corrección (código, probado en local, sin desplegar):**
1. `public/robots.txt` permite solo las 14 lecturas públicas del catálogo, la misma lista cerrada que `nginx.conf` ya trata como públicas: `Allow: /api/ficha/`, `/api/clase-publica`, `/api/courses`, `/api/skills`… El resto de `/api/` sigue bloqueado: aula, admin, pagos, CV y FST.
2. `api/lib/api-de-lectura.js` añade `X-Robots-Tag: noindex` al JSON de esas rutas, salvo las portadas, para que nunca salga como resultado.
3. La ficha y la clase llevan sus datos en el HTML (`<script id="datos-iniciales">`). La app arranca con ellos y no muestra «Cargando…» ni el error aunque la API falle (`src/lib/datosIniciales.js`, `FichaDeCurso.jsx`, `ClasePublica.jsx`, `api/routes/paginas-publicas.js`).
4. **Pruebas:**
   - `api/tests/api-de-lectura.test.js`: robots.txt, nginx y la lista sincronizados; las áreas privadas siguen bloqueadas.
   - `src/__tests__/ficha-sin-cargando.test.jsx` y `src/__tests__/clase-sin-error.test.jsx`: con la API bloqueada se ve el H1; sin los datos se reproduce lo que vio Google.

**Cierre:**
1. Desplegar.
2. Repetir «Probar URL publicada» en las dos URL. La captura debe mostrar el título del curso y de la clase.
3. Solo entonces, «Solicitar indexación» de esas dos.
4. Validar «Rastreada: actualmente sin indexar» **filtrado por `sitemap-cursos.xml`**, no global.

## 1. Motivo por motivo

### Descubierta: actualmente sin indexar (4.095; validación «Iniciada»)

Muestra de 1.000 ejemplos cruzados con la web de hoy:

| Estado hoy | N.º | Qué significa |
|---|---|---|
| 200 con **noindex** | 715 | Lotes masivos del 26-nov en noindex por el plan del 30-nov (`aplicar-…-en-el-trabajo`, `…-para-que-sirve` de vademécum, etc.). **Exclusión querida**: pasarán a «noindex» cuando Google los rastree |
| 200, index, canonical propia, en el sitemap | 281 | El atraso real. Fichas, clases, artículos de salud y Brasil. 23 de ellas con menos de 150 palabras en el HTML |
| 301 a una página vigente | 4 | `materia-farmacologia-general-*` → guía unificada. Correcto |

Si la muestra representa el total, unos 2.900 de los 4.095 son noindex por política y unos 1.150 son indexables pendientes.

**Acciones:**
1. Desplegar la corrección del punto 0: cursos y clases.
2. Enlazado interno hacia las ~1.150 indexables, con prioridad en calidad/BPM, regulatorio y farmacia clínica (lote 4).
3. Las 23 delgadas (`/br/*`, categorías y competencias) llevan contenido en el prerender: `scripts/lib/contenido-paginas-fijas.mjs` y `contenido-brasil.mjs` (lote 3).
4. **No** pulsar «Validar corrección» global: hoy hay una validación «Iniciada» que va a fallar por los 715 noindex. Eso es esperado y no es un error.

### Rastreada: actualmente sin indexar (138; validación «Error»)

| Estado hoy | N.º | Acción |
|---|---|---|
| 200, index, en el sitemap | 79 | 46 son clases y fichas de curso: afectadas por el punto 0. Las fichas de salud (`/salud/cabergolina`, `ginseng`, `chancapiedra`, `espirulina`, `carnitina`, de 139 a 158 palabras) piden contenido específico con fuentes primarias y revisión de Karla (`/edvanta-articulos`). Los artículos de tiroides y de farmacia clínica, revisión editorial |
| 200 con noindex | 38 | Clases sin revisar y categorías con menos de 3 artículos. Exclusión querida; la validación «Error» viene de aquí |
| 301 a una página vigente | 19 | URL antiguas (`/feliz-sin-tiroides/*`, `/guias/*`, `/cursos-gratis`, `/herramientas/emprende`). Correcto |
| `/feed.xml` | 1 | Es el feed RSS; no es un error |
| Con `?v=` | 1 | Ver «Alternativa» |

**Acción en GSC:** no repetir la validación global. Tras desplegar, validar filtrando por `sitemap-cursos.xml`.

### Excluida por noindex (88; validación «Error»)

| Estado hoy | N.º | Acción |
|---|---|---|
| Sigue en noindex | 28 + 38 noticias | Querido: noticias de plantilla, categorías con menos de 3 (`/articulos/categoria/auditoria`), `/nutrifst` (noindex en `scripts/seo-rutas-fijas.mjs:482`), clases sin revisar, `/contigo/*/interes`, retos por día y `/atenfarmaclinic/workspace`. **Mantener** |
| **Hoy en index**, en el sitemap | 21 | 17 artículos de tiroides y de antibióticos que ya pasaron la revisión clínica, `/casos-clinicos`, una clase y 4 retos. **Corregidas desde el rastreo** |
| `/cuenta`, `/cuenta?modo=registro` | 2 | Ya bloqueadas por robots.txt. Mantener |

**Acción en GSC:** no validar el motivo completo, porque fallará por las 66 queridas. Para que Google relea las 21, basta con que estén en el sitemap; ya lo están.

**Corrección al contexto previo:** `/nutrifst` hoy está en **noindex,follow** a propósito; no en «index, follow».

### Página alternativa con canonical adecuada (70)

- 41 son variantes `?v=<hora>`. Las crea `src/components/ErrorBoundary.jsx` al recargar tras un despliegue.
- 29 son filtros (`/cursos?career=`, `?skill=`, `/recursos?tipo=`, `/conecta?tipo=`), pestañas de `/atenfarmaclinic/workspace?tab=` y `?camino=certificado`.
- Todas apuntan a su canonical. **La exclusión es correcta.**
- **Corrección menor (hecha):** `src/main.jsx` quita el `?v=` de la barra en cuanto carga la versión nueva, para que no se comparta ni se descubra.
- No se tocan los parámetros funcionales.

### Página con redirección (56)

Las 56 terminan hoy en 200, en una página indexable con canonical propia. Son 301 de URL antiguas: `/cursos-gratis/sh-*`, `/curso/41`, `/cursos/*`, `/rutas/*`, `/index.html`, retos antiguos y `?categoria=` → `/categoria/`.

- **Correcto.** No validar.
- El sitemap no incluye ningún origen de estas redirecciones (verificador: 0 redirecciones en el sitemap).
- `/academia/curso/autocuidado-de-la-tiroides` sale aquí, pero hoy responde 200 y está en el sitemap con solo 37 palabras en el HTML. Revisar su contenido inicial (lote 3).

### Duplicada: Google eligió otra canonical (17)

- 16 son URL antiguas que hoy redirigen con 301 (`/cursos-gratis/sh-*`, `/linkedin`, `/herramientas/practicas`…). Google ya las trata bien; cuando las vuelva a rastrear pasarán a «redirección». **Sin acción.**
- **`/curso-de-manipulacion-de-alimentos-en-edutin`: causa confirmada.**
  1. La migración `api/migrations/163_publicar_manipulacion_de_alimentos.sql` (18-nov) pasó la URL principal del curso de Edutin al curso propio.
  2. La copia indexada de la principal es del **16-nov** y tiene el título y la descripción de **Edutin** (lo muestra «Ver página rastreada»).
  3. El 19-nov Google rastreó `-en-edutin`, vio el mismo contenido y la tomó como duplicada.
- **Acciones:**
  1. Tras desplegar el punto 0, hacer la prueba publicada de la principal y solicitar su indexación, para que Google guarde el curso propio.
  2. Diferenciar el título de `-en-edutin`: hoy es «Curso de manipulación de alimentos online | Edvanta», sin el proveedor, porque `guia.tituloSeo` lo omite (`api/lib/meta-seo.js:128`). Propuesta: añadir «en Edutin Academy». **Pendiente del OK de Karla**, porque cambia un título revisado a mano.
  3. **No** redirigir una a la otra: son ofertas distintas.

### Bloqueada por robots.txt (11)

- `/fst-app/*`, `/vida-360` y `/cuenta?next=…#valoraciones`: áreas de aplicación y de cuenta. **Mantener.**
- `/cuenta?next=` sale del enlace «inicia sesión para valorar».
- `/api/cursos-edvanta/7/portada` ya está permitida (`Allow` más largo); saldrá del informe al releer robots.txt.

### Error 5xx (1) y 404 (1)

- `/guias/dieta-antiinflamatoria` → 301 → `/guia/alimentacion-antiinflamatoria` (200).
- `/enfermedades/hipertiroidismo` → 200 con 815 palabras.
- Las dos están corregidas desde el rastreo de noviembre, con su validación «Iniciada». **Esperar** a que termine.

### Soft 404 (0)

Correcto. Una ruta inventada da 404 real. El verificador de sitemaps marca cualquier URL anunciada que no dé 200.

## 2. Sitemaps (pantalla de Sitemaps, 11-dic)

| Sitemap | Estado GSC | Acción |
|---|---|---|
| `/sitemap.xml` (índice enviado) | Correcto, 2.409 | Mantener. robots.txt declara `sitemap-index.xml`, con el mismo contenido |
| `articulos-estudiantes`, `articulos-vademecum`, `articulos-cursos` | 1 error, 0 páginas | Código: ya no se publican (lote 1). **Karla: «Quitar sitemap»** en cada uno |
| Los otros 8 | Correcto | Mantener |

Indexación por sitemap (6-dic). En la tabla, «sin indexar» suma también URL enviadas antes, no solo las actuales:

| Sitemap | Indexadas | Motivos sin indexar |
|---|---|---|
| `sitemap-cursos.xml` | 929 | Descubierta 843 · Rastreada 45 · noindex 4 · duplicada 1 |
| `sitemap-articulos.xml` | 306 | Descubierta 2.757 · noindex 57 · Rastreada 47 · alternativa 1 |
| `sitemap-salud.xml` | 195 | Descubierta 386 · Rastreada 16 · noindex 1 · 404 1 · alternativa 1 |
| `sitemap-paginas.xml` | no leído | Descubierta 479 · Rastreada 23 · redirección 6 · noindex 1 · 404 1 · alternativa 1 |
| `sitemap-profesional.xml` | no leído | Descubierta 16 · redirección 2 · alternativa 1 |
| `sitemap-brasil.xml` | no leído | Descubierta 15 |
| `sitemap-articulos-comunidades.xml` | no leído | Descubierta 132 |

## 3. Vídeos (11 sin indexar)

El motivo es «El vídeo no está en una página de visualización». Son clases con YouTube integrado y el contenido principal es el texto. **Recomendación:** no crear páginas de visualización. Sin acción.

## 4. Core Web Vitals

- **Móvil:** 43 URL «necesitan mejora», 0 buenas, 0 deficientes. Un solo grupo: LCP de 2,9 s, con `/articulos/como-consultar-registro-sanitario-invima` de ejemplo.
- **Ordenador:** el mismo grupo de 43, con LCP de 2,8 s.
- Validación «Iniciada».
- **Siguiente paso (lote 3):** un perfil de Lighthouse o DevTools de esa URL, para identificar el elemento LCP y el reparto del tiempo. Solo después cambiar imágenes, fuentes o JS.

## 5. Rendimiento: no hay caída general

28 días frente a los 28 anteriores (al 11-dic):

| Métrica | Últimos 28 días | 28 días anteriores |
|---|---|---|
| Clics | 172 | 41 |
| Impresiones | 24,4 mil | 1,44 mil |
| CTR | 0,7 % | 2,8 % |
| Posición media | 26,5 | 12,4 |

La posición empeora porque aparecen muchas más consultas en posiciones bajas, no porque se pierdan las de antes. `/articulos/como-consultar-registro-sanitario-invima` pasó de 6 a 2.874 impresiones.

**Trimetoprim-sulfametoxazol (aviso del −74 %):**
- Apareció el 16-nov; su pico fue el 20-nov, con 121 impresiones en posición 25.
- Después bajó a posición 70–90.
- Del 25-nov al 1-dic: 138 impresiones; del 2 al 8-dic: 36. **0 clics en todo el periodo.**
- Es el patrón de una URL nueva que Google probó y luego bajó.
- **Acción:** baja prioridad. Revisión editorial frente a la intención «para qué sirve», con fuentes primarias y revisión de Karla, dentro del lote de salud.

## 6. Resumen de acciones

| # | Acción | Quién | Estado |
|---|---|---|---|
| 1 | robots.txt permite las lecturas públicas de la API; JSON con noindex | código | hecho y probado; **sin desplegar** |
| 2 | Ficha y clase con datos en el HTML; sin pantalla de error si falla la API | código | hecho y probado; sin desplegar |
| 3 | No publicar sitemaps vacíos; `lastmod` del índice sin la fecha del build | código | hecho y probado; sin desplegar |
| 4 | Quitar `?v=` de la barra | código | hecho; sin desplegar |
| 5 | Desplegar (push a `main`) | Karla da el OK | pendiente |
| 6 | Quitar los 3 sitemaps vacíos en GSC | Karla | pendiente |
| 7 | Prueba publicada y solicitud de indexación de `/curso-de-manipulacion-de-alimentos` y de la clase probada | Karla, o Claude con su OK | pendiente, tras el despliegue |
| 8 | Validar «Rastreada» filtrando por `sitemap-cursos.xml` | Karla, o Claude con su OK | pendiente, tras el 7 |
| 9 | Título de `-en-edutin` con el proveedor | Karla aprueba el texto | propuesto |
| 10 | Contenido inicial de competencias, rutas, Brasil y páginas fijas delgadas | código (lote 3) | propuesto |
| 11 | Fichas de salud breves con fuentes primarias | contenido + revisión de Karla | propuesto |
| 12 | Perfil del LCP | código (lote 3) | propuesto |
