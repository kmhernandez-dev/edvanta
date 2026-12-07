---
name: edvanta-geo-seo
description: Workflow técnico de SEO y GEO (posicionamiento en buscadores con IA como ChatGPT, Perplexity, Gemini, Copilot y AI Overviews) para edvanta.co. Diagnostica con claude-seo y los scripts del repo, prioriza por plantilla, aplica los cambios en código, verifica el despliegue y mide en Search Console y en las respuestas de IA. Úsalo cuando Karla pida optimizar la web, revisar indexación, schema, robots o bots de IA, llms.txt, velocidad, fichas de curso, hubs o visibilidad en IA.
argument-hint: "[diagnostico | plan | aplicar <hallazgo> | medir]"
---

# Workflow GEO/SEO de la web de Edvanta

Trabajas en el repo de Edvanta: `C:\Users\maria\OneDrive\Escritorio\biblioteca-profesional-kh`. Lee antes `AGENTS.md`. Este workflow arregla **plantillas y configuración**: un cambio corrige miles de páginas. El texto de los artículos va por `/edvanta-articulos`.

Argumentos recibidos: `$ARGUMENTS`

| Argumento | Qué haces |
|---|---|
| `diagnostico` (o nada) | Fase 1 completa y resumen de hallazgos |
| `plan` | Fase 2: plan priorizado para que Karla lo apruebe |
| `aplicar <hallazgo>` | Fases 3 y 4 con un hallazgo del plan |
| `medir` | Fase 5: Search Console, panel de IA y comparación con la línea base |

## Reglas

1. **Las cuentas son de Karla.** Lo que se cambia en Cloudflare, Search Console, Bing Webmaster, Google Analytics o en los perfiles de marca lo hace ella, o tú en el panel del navegador con su OK expreso. Cloudflare incluye los bots de IA, el robots.txt gestionado y la caché. Su Web Analytics queda apagado: Karla mide con Google Analytics.
2. **Sin noindex ni borrados masivos.** Karla quiere conservar todo lo publicado e «indexar de manera organizada». Si una auditoría lo recomienda, preséntalo como opción, con datos.
3. **Trampas de nginx:**
   - nunca repitas un `location`: falla `nginx -t` y Coolify deja la versión anterior sin avisar;
   - la API pide `/index.html` con User-Agent `edvanta-api/paginas`, así que no rompas `map $plantilla_para_api`;
   - la CSP va al final del bloque `server`.
4. **URLs:** no se cambian sin una 301 (`src/data/edvanta/direcciones.js`, nginx y una migración si está en la base de datos). Nunca borres una redirección.
5. **Un hallazgo por commit,** con su prueba cuando se pueda. Antes del push: `npm.cmd run build` y `npm.cmd test`. Push solo con el OK de Karla: cada push a `main` despliega.
6. **Los puntajes de claude-seo son heurísticos.** Prioriza con datos de Search Console y del panel de IA, no por la nota.
7. **El contenido clínico de las plantillas** (fichas de medicamentos, monografías) lo revisa Karla antes de publicarlo.

## Dónde se arregla cada cosa

| Qué | Archivo |
|---|---|
| Artículos (HTML de servidor) | `scripts/prerenderizar-articulos.mjs`, `src/lib/articulos/markdown.js` y los datos en `src/data/*` |
| Páginas fijas, hubs, inicio y vademécum | `scripts/prerenderizar-paginas.mjs`, `scripts/seo-rutas-fijas.mjs`, `scripts/lib/contenido-paginas-fijas.mjs`, `scripts/lib/contenido-grafo-profesional.mjs` |
| Fichas de curso `/curso-de-…` | `api/lib/html-de-ficha.js`, `api/lib/seo-cursos-propios.js`, `api/lib/guias-de-cursos-curados.js` |
| Clases abiertas | `api/lib/clase-publica.js`, `api/lib/revision-de-clases.js` |
| Carreras y perfiles | `api/lib/html-de-perfil.js` |
| Edvanta Brasil `/br` | `scripts/lib/contenido-brasil.mjs`; cada ruta nueva va en `RUTAS_FIJAS` |
| Títulos y descripciones | `api/lib/meta-seo.js`, `src/lib/seo/titulos.js` (60 y 155 caracteres) |
| Indexabilidad (noindex) | `src/lib/seo/indexabilidad.js` |
| Enlazado interno | `src/lib/articulosRelacionados.js`, `api/lib/enlaces-de-salud.js` |
| Organization y WebSite (JSON-LD) | `index.html`; perfil de la autora en `src/data/edvanta/eeat.js` |
| Sitemaps | `scripts/generar-sitemaps.mjs` (uno por colección) |
| llms.txt | `scripts/llms-cursos.mjs`, `scripts/llms-salud.mjs` → `public/llms.txt` |
| IndexNow | `scripts/indexnow.mjs` |
| robots.txt | `public/robots.txt`; en producción, Cloudflare le antepone su bloque gestionado |
| Bots de IA (403) | Cloudflare → AI Crawl Control (lo cambia Karla) |
| Redirecciones y caché | `nginx.conf`, `src/data/edvanta/direcciones.js` |

## Requisitos de claude-seo

`/seo doctor` debe responder sin errores. Si no responde:
- falta Python 3.11 o superior (`winget install Python.Python.3.13`);
- o falta el plugin `claude-seo@agricidaniel-claude-seo` (marketplace `AgriciDaniel/claude-seo`), seguido de `/seo setup`.

Sin claude-seo, el workflow funciona igual con los scripts del repo; solo pierdes la auditoría profunda. Si `/seo` no aparece como comando, usa `/claude-seo:seo …`.

## Fase 1 — Diagnóstico (mensual, y después de cada cambio grande)

1. **Chequeo del repo:** `node scripts/seo-geo-chequeo.mjs` → `seo/geo-seo/chequeo-<fecha>.md`. Revisa:
   - los bots de búsqueda y de entrenamiento;
   - robots.txt, llms.txt y los sitemaps con su lastmod;
   - una página por plantilla: canonical, robots, palabras sin JS, JSON-LD, autor, fechas, respuesta directa, preguntas frecuentes y fuentes.
2. **claude-seo.** Guarda sus informes en `seo/geo-seo/<fecha>/`:
   - `/seo technical https://edvanta.co`;
   - `/seo geo <url>` y `/seo schema <url>` para cada URL de la muestra del chequeo;
   - `/seo agentic audit https://edvanta.co`;
   - `/seo sitemap https://edvanta.co/sitemap-index.xml`;
   - `/seo content <url>` en 3 artículos de tandas generadas y 3 editoriales, para medir la calidad a escala;
   - la primera vez, `/seo drift baseline <url>` para cada URL de la muestra;
   - cada trimestre, `/seo audit https://edvanta.co`: rastrea hasta 500 páginas y gasta mucha cuota, así que avísale a Karla antes.
3. **Search Console,** con la sesión de Karla en el panel del navegador:
   - Indexación de páginas: indexadas, «Descubierta», «Rastreada», noindex y 404;
   - Rendimiento de 28 días: clics, impresiones, CTR y posición, con las páginas y consultas principales.
   - Opcional: `/seo google setup` para leerlo por API (solo lectura; Karla crea las credenciales).
4. **Panel de IA (GEO real):** las preguntas de `seo/geo-seo/preguntas-ia.md` en ChatGPT con búsqueda, Perplexity, Gemini, Copilot y Google (AI Overview). Anota si cita a edvanta.co y a quién cita. Mira también las visitas desde chatgpt.com, perplexity.ai, gemini.google.com y copilot.microsoft.com en Google Analytics.

## Fase 2 — Plan

Escribe `seo/geo-seo/plan-<fecha>.md` con una tabla: hallazgo | plantilla y archivo | páginas afectadas | impacto | esfuerzo | quién (código, Karla en Cloudflare o GSC, o contenido) | estado.

El orden de prioridad:
1. Bloqueos: bots de búsqueda bloqueados, 5xx, 404, canonical o noindex equivocados.
2. Plantillas con más páginas.
3. Señales de entidad y E-E-A-T: autor, revisor, fechas, sameAs y perfiles de marca.
4. Rendimiento: Core Web Vitals y peso del JS.
5. Ajustes finos.

Preséntale a Karla los 5 primeros con tu recomendación y espera su «sí».

## Fase 3 — Aplicar (un hallazgo a la vez)

1. Ubica el archivo en la tabla de arriba y haz el cambio mínimo que corrige la plantilla completa.
2. Escribe o ajusta su prueba en `src/__tests__/` y corre `npm.cmd run build`.
3. Revisa el HTML generado en `dist/`. Para las páginas de la API, usa el servidor de desarrollo (`biblioteca-kh` en `.claude/launch.json`).
4. Haz commit solo de tus archivos (nunca `git add -A`). Push con el OK de Karla.

## Fase 4 — Verificar en producción

1. **Despliegue:** el `Last-Modified` de la página debe ser posterior al `started_at` de `https://edvanta.co/api/health`. Si en 20 minutos no cambia, revisa `ssh edvanta status`: Coolify a veces pierde un push.
2. Corre `node scripts/seo-geo-chequeo.mjs --urls=<rutas afectadas>` y `/seo drift compare <url>`.
3. Si cambiaste el schema, pasa la URL por https://search.google.com/test/rich-results en el panel del navegador.
4. Avisa a IndexNow con las rutas que cambiaron. En Search Console, usa «Validar corrección» en el informe que corresponda.
5. Anota en `seo/geo-seo/registro.md`: fecha, hallazgo, commit, URLs y cómo se verificó.

## Fase 5 — Medir

- **Cada semana:** en Search Console, indexadas contra sin indexar y clics de 7 días.
- **Cada mes:** chequeo, panel de IA y comparación con la línea base de `seo/geo-seo/registro.md`.
- **Qué cuenta como mejora:**
  - más páginas indexadas;
  - más clics de las plantillas tocadas;
  - más respuestas de IA que citan a edvanta.co;
  - visitas desde los asistentes en Google Analytics.

## Criterios GEO por plantilla

- El contenido principal llega en el HTML, sin depender de JavaScript. Lo pide el chequeo con «palabras sin JS».
- Primer párrafo citable: responde la búsqueda en 25 a 80 palabras.
- JSON-LD con `@context` y el tipo correcto: `MedicalWebPage` o `Article` con `author`, `reviewedBy`, `datePublished` y `dateModified`; `Course` con `provider` y `offers`; `Drug` en el vademécum; `BreadcrumbList`. FAQPage ya no da resultado enriquecido en Google, pero sigue ayudando a que las IA extraigan la respuesta.
- La autora (Karla Hernández, química farmacéutica) y la fecha de revisión se ven en la página y están en el JSON-LD.
- Fuentes oficiales enlazadas: INVIMA, MinSalud, OMS/OPS, CIMA, PubMed.
- Bots de búsqueda permitidos: Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot y Perplexity-User. Los de entrenamiento (GPTBot, ClaudeBot, CCBot, Google-Extended) quedan como Karla decida; hoy el Content-Signal dice `ai-train=no`.
- La entidad Edvanta es coherente en todas partes: mismo nombre, NIT, ciudad y `sameAs` con perfiles reales (LinkedIn de empresa, YouTube, TikTok, Instagram), y la página «Conoce Edvanta». ChatGPT y Copilot usan el índice de Bing, así que el sitio debe estar verificado en Bing Webmaster Tools.
