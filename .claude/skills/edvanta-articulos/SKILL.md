---
name: edvanta-articulos
description: Workflow editorial de Edvanta para MEJORAR los artículos que ya posicionan y ESCRIBIR artículos nuevos a partir de un CSV de keywords (Semrush o Search Console), con calidad clínica, SEO y GEO. Úsalo cuando Karla pida mejorar artículos, subir posiciones, escribir contenido para keywords nuevas, revisar o seguir el backlog editorial, o preparar y publicar un lote de artículos en edvanta.co.
argument-hint: "[backlog | lote N | mejorar <slug> | crear <#grupo> | medir] [--csv=ruta]"
---

# Workflow de artículos de Edvanta: mejorar y crear

Trabajas en el repo de Edvanta: `C:\Users\maria\OneDrive\Escritorio\biblioteca-profesional-kh` (rutas relativas a esa carpeta). Lee antes `AGENTS.md`. Karla Hernández, química farmacéutica y dueña de Edvanta, decide qué se publica.

Argumentos recibidos: `$ARGUMENTS`

| Argumento | Qué haces |
|---|---|
| `backlog` (o nada) | Fase 0: generas el backlog y propones el siguiente lote |
| `lote N` | Fases 1 a 5 con las páginas del lote N del backlog |
| `mejorar <slug>` | Fases 1 a 5 con un artículo existente |
| `crear <#grupo>` | Fases 1 a 5 con una página nueva del backlog (número de la columna #) |
| `medir` | Fase 6 con los lotes publicados hace 14 o 28 días |

El workflow GEO/SEO de la web es otro: `/edvanta-geo-seo`. Allá van las fichas de curso, los hubs y todo lo técnico.

## Reglas que no se rompen

1. **Nada inventado.** Cada dato clínico, legal, de salario o de cifras sale de una fuente primaria verificada ese mismo día con WebFetch. Fuentes: normograma del INVIMA, Gestor Normativo de Función Pública, MinSalud, ficha técnica de CIMA (AEMPS), DailyMed, OMS/OPS, PubMed, SNIES (MinEducación), SENA o DANE. Si una fuente no abre con WebFetch (ISO, USP, EDQM y OCDE dan 403), ábrela en el navegador del panel; si tampoco se puede verificar, no la cites.
2. **La salud pasa por Karla.** Si creas o cambias un artículo de salud, ella lo revisa antes de publicarlo. Son de salud las carpetas `salud/`, `feliz-sin-tiroides/` y `atencion-farmaceutica/`, el vademécum y las marcas `contigo`, `fst` y `atenfarma`. Solo con su confirmación escrita se agrega o actualiza su línea en `src/data/revisionClinica.js`. Mientras tanto, `src/lib/seo/indexabilidad.js` deja el artículo nuevo en noindex.
3. **Sin dosis personalizadas ni promesas de curación.** Tampoco publicidad de medicamentos con fórmula médica (Decreto 677 de 1995, art. 79; Res. 1896 de 2023). Usa la denominación común y un tono educativo.
4. **No cambies slugs.** Si es inevitable, deja una redirección 301 en `src/data/edvanta/direcciones.js` y en nginx. Nunca borres una redirección.
5. **Enlaces de afiliado** solo desde el catálogo (`affiliate_url` de `/api/courses`), nunca de memoria. Las funciones de `src/lib/articulos/markdown.js` les ponen `rel="sponsored nofollow"`.
6. **Cursos propios:** no se anuncian como «gratis», porque son pagos desde el 20-nov-2026 (la primera unidad sí es gratis). Nunca uses afiches de «Curso GRATIS».
7. **Formato de los `.md`:** sin comentarios HTML, porque react-markdown los muestra como texto. Cada uno termina en `## Preguntas frecuentes` (alimenta FAQPage) y lleva `## Fuentes`.
8. **Similitud menor de 0,30** con cualquier otro artículo. No clones estructura ni tablas genéricas.
9. **Karla decide en el chat.** Preséntale la propuesta con tu recomendación y espera su «sí». No hagas commit ni push sin su OK: cada push a `main` despliega en producción.
10. **Respeta el plan de recuperación vigente** (`seo/plan-recuperacion-core-update.md`, tras la caída del 22-nov-2026). Nada de lotes de plantilla ni de reindexar las carpetas congeladas. Primero se refuerzan a mano las páginas que Google ya premiaba. Una página nueva solo entra si responde una búsqueda real mejor que lo que ya existe; mientras tanto, genera el backlog con `--nuevas-por-lote=0`.

## Herramientas

- `node scripts/seo-backlog-articulos.mjs --csv=<csv>` convierte el CSV en el backlog: `seo/articulos/backlog.md`, `.csv` y `.json`.
- `node scripts/seo-revisar-articulo.mjs <slug> [--grupo=N]` es el control de calidad SEO/GEO. Un ✗ bloquea la publicación.
- `node scripts/verificar-fuentes.mjs` revisa que los enlaces internos existan y que las fuentes externas respondan.
- `node scripts/pre-revision-clinica.mjs --todos` señala las frases de salud que hay que verificar (dosis, poblaciones, afirmaciones absolutas).
- `node scripts/indexnow.mjs --rutas=/articulos/a,/articulos/b` avisa a Bing, que alimenta Copilot y la búsqueda de ChatGPT.
- **claude-seo**, si está instalado (`/seo doctor` responde): `/seo content <url>` (E-E-A-T), `/seo geo <url>` (citabilidad para IA) y `/seo content-brief "<keyword>"`. Si `/seo` no aparece, usa `/claude-seo:seo …`. Sus puntajes son heurísticos: decide con datos de Search Console.
- **WebSearch** para ver la SERP real de Colombia. **WebFetch** para verificar fuentes. **El navegador del panel** para Search Console, con la sesión de Karla.

## Fase 0 — Backlog

1. Si Karla trae un CSV nuevo, cópialo como `seo/articulos/keywords-<AAAA-MM-DD>.csv`. Columnas: `tipo;keyword;volumen_mes;dificultad;intencion;cpc_usd;posicion_actual;url_actual;tema;prioridad;accion`. `tipo` es `posicionada` (ya aparece en Google) u `oportunidad`.
2. Corre `node scripts/seo-backlog-articulos.mjs --csv=seo/articulos/keywords-<fecha>.csv` y lee `seo/articulos/backlog.md`.
3. Propón el lote en 5 a 8 líneas: qué páginas van, por qué y qué esperas. Cada lote lleva 6 páginas como máximo, primero las mejoras con posición 11-20 (golpes rápidos) y a lo sumo 2 páginas nuevas (ninguna si rige el plan de recuperación). Las fichas de curso y los hubs se pasan a `/edvanta-geo-seo`.
4. Cuando Karla y tú fijen un lote, anótalo en `seo/articulos/lotes.json` (`{ "1": ["/articulos/a", "/articulos/b"] }`): manda sobre el orden automático y sobrevive a cada regeneración del backlog.
5. Descarta las keywords de otra intención antes de escribir. Ejemplos: «cajas de registro sanitario» es plomería y «predio pecuario» es del ICA. Si una página nueva canibaliza un artículo existente, recomienda ampliar el existente.

## Fase 1 — Investigar (por página)

1. Lee el `.md` actual, su entrada en `src/data/articulosSEO.js` y su ficha en el archivo de datos (`articulosSalud.js`, `blogMejoresCursos.js` u otro de `src/data/`).
2. Saca la línea base: `node scripts/seo-revisar-articulo.mjs <slug>`. Si claude-seo está instalado, corre también `/seo content` y `/seo geo` sobre la URL publicada.
3. Revisa la SERP con WebSearch, en español y para Colombia:
   - qué intención domina y qué formato gana (guía, lista, tabla o definición);
   - qué subtemas cubren los 5 primeros y qué preguntas aparecen;
   - si hay AI Overview y a quién cita.
4. Anota lo que nadie cubre. Ahí está el valor de Edvanta: la mirada de una química farmacéutica, la norma colombiana vigente, ejemplos reales y capturas propias.
5. Escribe el brief en `seo/articulos/briefs/<slug>.md` con la plantilla `plantilla-brief.md` de esta carpeta. Para una página nueva, si claude-seo está instalado, parte de `/seo content-brief "<keyword principal>"`.

Si el artículo ya pasa el control de calidad y sigue en posición > 40 (como `cefalexina-para-que-sirve`), el problema no es la longitud. Compara con la SERP qué ofrecen los primeros (tablas, respuesta, autoridad). Pasa a `/edvanta-geo-seo` lo que sea del sitio: enlaces, E-E-A-T y calidad de las tandas.

## Fase 2 — Escribir

**Si mejoras un artículo:**
- Conserva la URL, la intención y lo que ya posiciona. Reescribe lo débil y amplía lo que falta.
- Actualiza `updated` en el archivo de datos.
- Ajusta `seoTitle` (60 caracteres como máximo, con la keyword al inicio) y `seoDescription` (de 120 a 155 caracteres) en `articulosSEO.js`.

**Si creas uno nuevo:**
- Pon el `.md` en la carpeta de su público: `salud/` para pacientes; profesión y empleo en la categoría «Farmacia y profesión» con marca `edvanta`; lo regulatorio en «Asuntos regulatorios».
- Regístralo con el helper `a(...)` del archivo de datos y su SEO en `articulosSEO.js`.
- Sube los totales que esperan las pruebas: en `src/__tests__/articulos-seo.test.jsx`, el número de artículos y de entradas SEO.

**Imagen:** una de `public/img/…` con alt descriptivo. Las capturas de un portal oficial se toman con Edge sin interfaz: `msedge --headless=new --screenshot=<archivo>.png --window-size=1280,900 <url>`. Si el paso es interactivo, usa el panel del navegador y describe el paso.

**Estructura:** sigue las estructuras por tipo y el checklist GEO de abajo.

## Fase 3 — Control de calidad (todo tiene que pasar)

```powershell
node scripts/seo-revisar-articulo.mjs <slug> --grupo=<N>
node scripts/verificar-fuentes.mjs
npx vitest run src/__tests__/articulos-seo.test.jsx src/__tests__/titulos-seo.test.js src/__tests__/indexabilidad.test.js src/__tests__/revision-clinica.test.js src/__tests__/enlaces-de-salud.test.js
npm.cmd run build
```

- Ningún ✗. Cada ⚠ se corrige o se justifica en el mensaje a Karla.
- Si el artículo trata un fármaco que tiene clase abierta, agrega la pareja en `api/lib/enlaces-de-salud.js` y corre su prueba.

## Fase 4 — Revisión de Karla

Por cada página, muéstrale en el chat:
- la URL y qué cambió (3 a 5 puntos);
- las keywords que ahora cubre;
- el resultado del control de calidad;
- una tabla «afirmación clínica o legal | fuente | fecha de consulta».

Termina con una sola pregunta: «¿Apruebas publicar el lote N?». Solo con su sí escrito actualizas `revisionClinica.js` en los artículos de salud: revisora y fecha de su aprobación.

## Fase 5 — Publicar

1. Commit solo de los archivos del lote. Nunca uses `git add -A`: el árbol puede tener trabajo de otras sesiones. Mensaje: «Artículos, lote N: …», con la línea Co-Authored-By.
2. Con el OK de Karla, `git push origin main`, que despliega con Coolify.
3. Verifica el despliegue: el `Last-Modified` de la página debe ser posterior al `started_at` de `https://edvanta.co/api/health`. Además, `curl -s https://edvanta.co/articulos/<slug>` debe traer una frase nueva. Si en 20 minutos no cambia, revisa `ssh edvanta status`.
4. Avisa con `node scripts/indexnow.mjs --rutas=/articulos/a,/articulos/b`. En Git Bash, antepón `MSYS_NO_PATHCONV=1`.
5. Pon las URL al inicio de `~/.claude/scheduled-tasks/edvanta-indexacion-diaria/cola.tsv`, o solicita la indexación en Search Console (unas 10 al día como máximo).
6. Si es una página pilar, corre `node scripts/llms-salud.mjs` o `node scripts/llms-cursos.mjs`.
7. Anota en `seo/articulos/registro.md`: fecha, lote, URLs, commit, keywords objetivo y posición antes del cambio.

## Fase 6 — Medir (14 y 28 días después)

- En Search Console, ve a Rendimiento y filtra por página. Compara clics, impresiones, CTR y posición de las keywords del grupo con la línea base del registro.
- Decide el siguiente paso:
  - si subió, sigue con el próximo lote;
  - si quedó en 11-20, mejora título y descripción (CTR) y suma enlaces desde páginas fuertes;
  - si no se indexa, revísalo con `/edvanta-geo-seo`.
- Cuando Karla exporte un CSV nuevo, vuelve a la fase 0: las posiciones nuevas reordenan el backlog.

## Estructuras por tipo de artículo

**A. «Para qué sirve» (medicamento).** Respuesta en 1-2 frases → En resumen → Para qué sirve (indicaciones aprobadas, según la ficha técnica) → Cómo se toma (lo que dice el prospecto, sin dosis personalizadas) → Efectos secundarios (frecuentes y graves) → Contraindicaciones y precauciones (embarazo, lactancia, niños, mayores) → Interacciones (tabla) → Preguntas frecuentes (de la cola larga: «¿sirve para…?», «¿cada cuánto…?») → Cuándo consultar → Fuentes. Enlaza su monografía del vademécum y la clase abierta, si existe.

**B. Guía regulatoria paso a paso** (registro sanitario, reporte de tecnovigilancia o farmacovigilancia). Respuesta directa → pasos numerados con capturas propias del portal oficial (verifica que cada paso exista hoy) → qué significa cada resultado (tabla) → normas vigentes (número, año y qué exigen, verificadas en el normograma) → errores comunes → preguntas frecuentes → curso de Edvanta relacionado.

**C. Pilar de oficio** (regente de farmacia, auxiliar, visitador médico). Qué es y qué hace → funciones según la norma → diferencia con el químico farmacéutico (tabla) → cómo estudiar (programas con registro SNIES; SENA) → requisitos para ejercer → salario y empleo → cursos de Edvanta → preguntas frecuentes. Normas candidatas, que se verifican antes de citarlas: Ley 485 de 1998, Decreto 780 de 2016 y Resolución 1403 de 2007. Los rangos de salario solo van con fuente y fecha; si no hay una fuente pública confiable, no publiques cifras.

**D. «Qué es»** (BPM, farmacovigilancia, tecnovigilancia). Definición en la primera frase → para qué sirve → quién la exige en Colombia (norma vigente verificada) → cómo funciona en la práctica (ejemplo de droguería, IPS o laboratorio) → tabla de conceptos → cómo se reporta (enlace a la guía B) → preguntas frecuentes → curso.

## Checklist GEO del texto

- La primera frase responde la búsqueda en 25 a 60 palabras, nombra la keyword principal y se entiende sola si una IA la cita.
- Los H2 y H3 son las preguntas reales de la gente, sacadas de las keywords del grupo.
- Una idea por párrafo (2 a 4 frases). Listas para los pasos y tablas para comparar.
- Cada cifra y cada norma llevan fuente y año en la misma frase («según la Resolución 1403 de 2007…»).
- Las entidades van con su nombre completo la primera vez: INVIMA (Instituto Nacional de Vigilancia de Medicamentos y Alimentos).
- La fecha de actualización y la autora o revisora son visibles. La plantilla las toma de `updated` y de `revisionClinica.js`.
- Algo que solo da Edvanta: la experiencia de una química farmacéutica, un caso colombiano, capturas propias o una plantilla descargable.
- De 4 a 6 preguntas frecuentes, con respuestas de 40 a 80 palabras.
- De 3 a 5 enlaces internos por cada 1.000 palabras, y al menos uno al curso que vende.
