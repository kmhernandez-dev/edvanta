# Indexación de edvanta.co: diagnóstico y lote 1 (11-dic-2026)

Fuentes: informe de indexación de Search Console del 6-dic (propiedad de prefijo `https://edvanta.co/`), rendimiento del 12-nov al 9-dic, la auditoría del 11-dic y peticiones HTTP propias hechas hoy sin ejecutar JavaScript.
Lo que no se midió se marca como **no verificado**.

Estados de cada cambio, de menor a mayor: **código** (corregido en el repo) → **probado** (pruebas o build locales) → **desplegado** → **rastreado** por Google → **indexado** → **con tráfico**.
Este lote llega hasta **probado**: no hay push ni cambios en Search Console.

## 1. Arquitectura comprobada en el repo

| Pieza | Dónde | Comprobado |
|---|---|---|
| Front | React 18 + Vite, SPA con `createRoot` (sin hidratación) | `src/main.jsx` |
| HTML de servidor, artículos y páginas fijas | prerender en `postbuild`: `scripts/prerenderizar-articulos.mjs`, `scripts/prerenderizar-paginas.mjs` | build del 11-dic: 3.131 artículos, 846 páginas fijas |
| HTML de servidor, fichas `/curso-…` y clases | API Express: `api/routes/paginas-publicas.js` + `api/lib/html-de-ficha.js`, vía nginx | curl del 11-dic |
| Sitemaps estáticos | `scripts/generar-sitemaps.mjs` (dentro de `postbuild`) | build del 11-dic |
| Sitemaps dinámicos | `sitemap-cursos.xml` y `sitemap-profesional.xml`, servidos por la API (`nginx.conf` líneas 364 y 487) | curl del 11-dic |
| Política noindex | `src/lib/seo/indexabilidad.js` (lotes masivos, noticias de plantilla, salud sin revisión clínica, categorías con menos de 3) | lectura del código |
| Redirecciones | `nginx.conf` (`location = … return 301`) y `src/data/edvanta/direcciones.js`; slugs históricos de cursos en `public_slugs` | lectura del código |
| Despliegue | Coolify; cada push a `main` despliega | `CLAUDE.md` |

## 2. Diagnóstico por motivo

| Motivo (6-dic) | N.º | Evidencia de hoy | Causa | ¿Es un error? | Acción |
|---|---|---|---|---|---|
| Descubierta, sin indexar | 4.095 | Acetaminofén y abemaciclib: 200, index, H1. «aplicar-aseguramiento…»: 200 **noindex** (lote masivo, política del 30-nov) | Hipótesis: volumen reciente (2.500 artículos de lote del 26-nov) y prioridad de rastreo baja. Google no da la causa por URL | Parcial: incluye URL que hoy son noindex a propósito | No validar en bloque. Reforzar enlaces internos hacia las URL indexables prioritarias (lote 2). El inventario separa las indexables de las noindex |
| Rastreada, sin indexar | 138 | «cursos-gratis-desarrollo-de-medicamentos»: 200, index, contenido real. `/salud/cabergolina`: 200, index, contenido breve, «Evidencia sólida» sin cita específica | Hipótesis de calidad o valor percibido; no demostrada | Sí, para las prioritarias | Mejora editorial con revisión de Karla (`/edvanta-articulos`); nada de umbrales de palabras |
| Excluida por noindex | 88 | Categoría auditoría (2 artículos, regla de mínimo 3), clases noindex fuera del sitemap. `/nutrifst` hoy está en index y con canonical propia | Política intencional en casi todas | No, salvo excepción probada | **No pulsar «Validar corrección» en bloque** (ya falló porque son exclusiones queridas). `/nutrifst`: confirmar con Karla si debe indexarse; si sí, agregarla al sitemap |
| Alternativa con canonical adecuada | 70 | `?v=`, `/recursos?tipo=research`, `/cursos?career=…` | Variantes con parámetros que apuntan a su canonical | No | Mantener. No quitar parámetros funcionales |
| Con redirección | 56 | `/cursos/power-bi` → `/curso-de-power-bi`, final 200, canonical correcta, fuera del sitemap | 301 de URL antiguas | No | Mantener. El inventario guarda la cadena exacta de las URL de muestra |
| Duplicada, Google eligió otra canonical | 17 | `…-en-edutin` frente a `/curso-de-manipulacion-de-alimentos`: ambas 200, canonical propia, en el sitemap. Títulos casi iguales («…online \| Edvanta» frente a «…online con certificado»); H1 iguales salvo una mayúscula | El título manual de la guía (`guia.tituloSeo`) omite al proveedor, y el título automático sí lo pondría (`api/lib/meta-seo.js:128`). Hipótesis fuerte, no demostrada | Sí: son ofertas distintas | Lote 2: diferenciar título y H1 de los curados con el proveedor y la condición («en Edutin Academy, gratis»). Hace falta la lista de las 16 parejas restantes de GSC |
| Bloqueada por robots.txt | 11 | `/fst-app`, `/vida-360`, `/cuenta?next=` → `Disallow` correcto. `/api/cursos-edvanta/7/portada` → **`Allow`** (la regla más larga gana) | Áreas privadas o de aplicación. La portada ya se desbloqueó | No | Mantener. La portada saldrá del informe cuando Google vuelva a leer robots.txt |
| Error 5xx | 1 | `/guias/dieta-antiinflamatoria` → 301 → `/guia/alimentacion-antiinflamatoria` 200 (`nginx.conf:314`) | Histórico (10-nov) | Ya no | Ninguna en código. Cierra cuando Google vuelva a rastrear |
| 404 | 1 | `/enfermedades/hipertiroidismo` hoy 200, index, H1 | Histórico (11-nov) | Ya no | Igual que el 5xx |
| Soft 404 | 0 | Validación correcta desde el 16-nov. Una ruta inventada da 404 real (`/ruta-que-no-existe-xyz` → 404 el 11-dic) | — | No | Prevención: el verificador marca cualquier URL del sitemap que no dé 200 |

## 3. Los tres sitemaps vacíos: causa confirmada y corregida en código

- **Reproducido el 11-dic:** `/sitemap-articulos-{estudiantes,vademecum,cursos}.xml` responden 200 `text/xml` con un `<urlset>` sin `<url>` (110 bytes). No están en el índice.
- **Causa:** `scripts/generar-sitemaps.mjs` los escribía a propósito («para que no dé 404 si Search Console lo tiene enviado»). Esas colecciones están en noindex por el plan de recuperación del 30-nov (`CARPETAS_DE_LOTE_MASIVO`). Google lee el archivo enviado y da el error «falta la etiqueta url».
- **Decisión:** **retirar el envío**, no rellenarlo. No hay páginas elegibles. Si una colección vuelve a tener URL indexables (`contenidoPropio: true`), su sitemap reaparece solo.
- **Cambio:** un sitemap sin URL ya no se escribe ni se anuncia. Tras el despliegue esas tres rutas darán 404 (nginx ya da 404 a un `.xml` inexistente).
- **Pendiente de Karla en GSC:** Sitemaps → abrir cada uno de los tres → ⋮ → **Quitar sitemap**. No hace falta volver a enviar el índice.

Además, el índice ponía la **fecha del build** como `lastmod` de `sitemap-cursos.xml` y `sitemap-profesional.xml`. Ahora van sin `lastmod`, porque los genera la API y el build no sabe cuándo cambiaron.
Los `lastmod` por URL ya salían del HTML (`dateModified`), por un cambio previo sin commit que quedó en el mismo archivo.

Los dos índices (`/sitemap-index.xml` y `/sitemap.xml`) son idénticos: se escriben con el mismo contenido. No es un error. El principal es el que declara robots.txt (`sitemap-index.xml`); `sitemap.xml` se conserva para no romper envíos antiguos.

## 4. Renderizado de la ficha de curso: causa confirmada y corregida en código

- **HTTP inicial, 11-dic:** `/curso-de-manipulacion-de-alimentos` da 200 con H1, canonical propia, `index, follow` y 24,7 KB de ficha escrita por la API. Es igual con un User-Agent genérico y con el de Googlebot móvil. **No hay cloaking.**
- **De dónde sale «Cargando el curso…» sin H1:** al cargar, la app (`createRoot`) reemplaza ese HTML y, mientras pide `/api/ficha/…`, pinta `Cargando el curso…` (`src/pages/FichaDeCurso.jsx`). Un renderizador que toma la foto en ese momento ve una página sin H1. Es lo que vio Firecrawl.
- **Qué vio Google: no verificado.** Falta la prueba de URL publicada en Search Console, con su HTML y su captura.
- **Corrección:**
  1. La API incrusta en el HTML los mismos datos que devuelve `/api/ficha` (`<script type="application/json" id="datos-iniciales">`, con `<` escapado).
  2. La app arranca con ellos y solo pide la API para completar los relacionados.
  3. Si la API falla, ya no tapa la ficha con un error.

  No hace falta migrar a SSR ni cambiar de framework.
- **Prueba:** `src/__tests__/ficha-sin-cargando.test.jsx`. Con la API sin responder nunca, la ficha muestra su H1. Sin datos en el HTML reproduce el «Cargando».

## 5. Otros puntos

- **Vídeos (11):** «el vídeo no está en una página de visualización». En las clases el vídeo de YouTube acompaña al texto, que es el contenido principal. Recomendación: **no** crear páginas de visualización. El informe de vídeo no afecta a la indexación de la página de texto.
- **LCP (43 móvil / 43 escritorio, grupos que se solapan):** grupo móvil de 2,9 s, con `/articulos/como-consultar-registro-sanitario-invima` como ejemplo. El elemento LCP y el reparto de tiempo están **sin verificar**: no se ha tomado un perfil. Paso siguiente (lote 3): un trace de Lighthouse o DevTools en móvil, antes y después, en las mismas condiciones.
- **Caída del 74 % en trimetoprim-sulfametoxazol:** sin analizar. Hace falta la vista de GSC de la página × consultas × dispositivo, 2–8 dic frente a 25-nov–1-dic.
- **Medición:** no hay acceso a GA4 en esta sesión. Sesiones orgánicas y conversiones: **no verificado**.

## 6. Comprobaciones creadas y resultados reales

| Comprobación | Comando | Resultado del 11-dic |
|---|---|---|
| Sitemaps en dist: XML, namespace, no vacíos, sin duplicados, sin noindex, canonical propia, sin huérfanos | `node scripts/verificar-sitemaps.mjs` | 1.476 URL estáticas, **0 errores, 0 avisos** (`verificacion-sitemaps-2026-12-11-dist.json`) |
| Sitemaps en producción, con una muestra repartida de 25 URL por sitemap | `node scripts/verificar-sitemaps.mjs --live --muestra=25` | 8 hijos, 2.409 URL únicas, 161 páginas pedidas, **0 errores** (`verificacion-sitemaps-2026-12-11-produccion.json`) |
| Inventario por URL (las 2.409 del CSV y las muestras de GSC) | `node scripts/inventario-indexacion.mjs --csv=…` | ver `inventario-indexacion-2026-12-11.csv` |
| Datos iniciales sin inyección | `api/tests/datos-iniciales-ficha.test.js` | 2/2 |
| Generador, verificador y `fichaDelHtml` | `src/__tests__/sitemaps-y-ficha-inicial.test.jsx` | 7/7 |
| Ficha sin «Cargando» | `src/__tests__/ficha-sin-cargando.test.jsx` | 2/2 |
| Build completo | `npm.cmd run build` | correcto; los 3 vacíos ya no se publican |

## 7. Pasos que quedan fuera del código

| Paso | Quién | Evidencia de cierre |
|---|---|---|
| Commit y push del lote 1 (despliega) | Karla da el OK | `Last-Modified` posterior al `started_at` de `/api/health` |
| Tras el despliegue: `node scripts/verificar-sitemaps.mjs --live` y `curl -I` a los 3 sitemaps (esperado: 404) | Claude | salida guardada |
| GSC → Sitemaps → quitar los 3 envíos vacíos | Karla | ya no aparecen en la lista |
| GSC → Inspección → `/curso-de-manipulacion-de-alimentos` → **Probar URL publicada** → revisar el HTML y la captura (el H1 visible) | Karla, o Claude en el navegador con su OK | captura guardada |
| No pulsar «Validar corrección» en noindex ni en «Rastreada» de forma global | — | — |
| Exportar las 17 parejas de «Duplicada, Google eligió otra canonical» | Karla (exportación de GSC) | CSV en `seo/geo-seo/` |
| Acceso de lectura a GA4 para sesiones orgánicas y conversiones | Karla | — |

## 8. Lotes siguientes (propuestos, sin hacer)

1. **Lote 2, curados frente a propios:** título y H1 con el proveedor cuando `guia.tituloSeo` lo omite, con las 17 parejas reales. Antes de tocarlo, revisar el texto con Karla.
2. **Lote 3, LCP:** perfil del artículo del INVIMA y de una ficha de curso, y solo después tocar imágenes, fuentes o JS.
3. **Lote 4, enlazado interno** hacia las URL indexables en «Descubierta» de calidad/BPM, regulatorio colombiano y farmacia clínica.
4. **Lote 5, editorial** (`/edvanta-articulos`): las fichas de salud rastreadas sin indexar (cabergolina y similares), con fuente primaria concreta y revisión real.

## 9. Plan de 90 días hacia 10.000 sesiones orgánicas al mes

La definición de trabajo es 10.000 sesiones orgánicas al mes en GA4. Los clics de Google se cuentan aparte; hoy son 172 en 28 días.
No es una promesa: los hitos son de ejecución y medición.

| Día | Ejecución | Medición |
|---|---|---|
| 7 | Lote 1 desplegado; 3 sitemaps quitados; prueba publicada de la ficha | Verificador en vivo sin errores; captura de GSC con H1 |
| 14 | Lote 2 (curados) con las parejas exportadas; acceso a GA4 | Línea base de GA4: sesiones orgánicas, inscripciones y compras de 28 días |
| 28 | Lote 3 (LCP) y lote 4 (enlazado) | 28 días contra los 28 anteriores por página, consulta, país, dispositivo y marca/no marca |
| 60 | Primer bloque editorial en calidad/BPM, regulatorio y farmacia clínica; salud tiroidea para pacientes por separado | Indexadas de la lista prioritaria; CTR de las consultas ya visibles (posición 5–20) |
| 90 | Revisión del plan según los datos | Panel completo (sección 10) |

## 10. Panel de seguimiento (semanal)

Sesiones orgánicas (GA4) · clics, impresiones, CTR y posición por grupo (cursos propios, curados, artículos, salud, herramientas) · indexadas de la lista prioritaria · errores reales activos (verificador en vivo) · inscripciones y compras verificadas.

## 11. Qué quedó resuelto y qué falta

**Resuelto en código y probado localmente (sin desplegar):**
- los sitemaps vacíos ya no se publican;
- el `lastmod` del índice ya no es la fecha del build;
- la ficha de curso ya no pasa por «Cargando el curso…»;
- hay un verificador de sitemaps, un inventario por URL y pruebas nuevas.

**Falta:**
- el despliegue;
- las acciones en GSC;
- la prueba publicada;
- las 17 parejas;
- GA4;
- el perfil del LCP;
- el análisis de la caída de trimetoprim;
- el contenido.

Ninguna indexación ni ningún aumento de tráfico se puede atribuir todavía a estos cambios.
