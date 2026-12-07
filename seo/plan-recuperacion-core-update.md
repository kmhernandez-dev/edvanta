# Plan de recuperación tras el core update de noviembre 2026

Fecha: 30-nov-2026. Datos: Search Console (propiedad https://edvanta.co/), sitemaps en vivo y git.

## Qué pasó

| Periodo | Impresiones/día | Clics/día | Posición media |
|---|---|---|---|
| 5–10 nov (antes) | 110–230 | ~2 | ~8 |
| 12–21 nov (durante el core update) | 1.000–2.700 | ~14 | 17–20 |
| 22–28 nov (después) | 130–220 | 0–2 | 65–70 |

Google lanzó el core update de noviembre el 10-nov (despliegue de ~2 semanas). Mientras corría, probó a Edvanta mucho más arriba; al terminar (≈22-nov) lo dejó donde estaba antes, con peor posición media.

Descartado: acción manual (ninguna), problemas de rastreo (97 % respuestas 200, host sin problemas), desindexación (1.480 indexadas; la URL que más perdió sigue «en Google»), robots/noindex/canónicas (correctos). Las páginas que más perdieron no se modificaron esos días.

Hipótesis principal: señal de calidad de todo el sitio. En noviembre el sitio pasó de ~180 artículos (octubre) a 3.167, más 1.583 clases abiertas, 238 fichas, 167 monografías y 100 fichas de medicamentos: 5.874 URL en los sitemaps. Google tiene 3.220 en «Descubierta: actualmente sin indexar», es decir, no valora la mayoría. Los core updates bajan sitios enteros cuando una parte grande del contenido es en serie y poco útil.

## Riesgo urgente (después de la caída)

El 26-nov se publicaron 2.500 artículos de plantilla (commits 9788159, 6eecd50, 8f8ab75), 500 en cada carpeta:

- `vademecum/` (p. ej. `vademecum-abemaciclib-atencion-farmaceutica`)
- `materias-qf/` (p. ej. `materia-analisis-instrumental-como-estudiar`)
- `estudiantes-cursos/` (p. ej. `estudiante-…-curso-vs-materia`)
- `cursos-recomendados/` (p. ej. `aplicar-…-en-el-trabajo`)
- `cursos-comunidades/`: 23 comunidades × 4 plantillas iguales (`comunidad-X-como-participar`, `-como-acompanar`, `-preguntas-frecuentes`, `-recursos-vademecum-curso`)

Es el patrón que Google llama *scaled content abuse*. No causó la caída del 22-nov, pero puede impedir la recuperación y bajar más el sitio.

## Plan

### Fase 0 — Frenar el daño (esta semana; necesita el sí de Karla)

1. Congelar la publicación masiva: ningún lote generado por plantilla hasta la siguiente medición.
2. Las 2.500 del 26-nov: `noindex,follow` y fuera de los sitemaps. Las URL siguen respondiendo (sin 404) para no romper enlaces. Después, por carpeta, decidir con datos: unir en pocas guías buenas (301) o borrar.
3. Quitar el texto repetido en serie de los datos estructurados: las 4 preguntas del curso que se agregaron al FAQPage de cada una de las 1.583 clases (se quedan visibles en la página, pero no como FAQ repetida en todas).

### Fase 1 — Podar con datos (semana 1–2)

4. Exportar de Search Console las impresiones de los últimos 3 meses por URL y cruzarlas con el sitemap por plantilla.
5. Clases abiertas (1.583): mantener indexables las escritas a mano (Gestión de Calidad, Auditoría) y las que tuvieron impresiones; las generadas por plantilla sin impresiones pasan a `noindex,follow` hasta reescribirlas.
6. Artículos sin impresiones en 90 días y con plantilla repetida: unir o `noindex`.
7. Meta: que lo indexable sea lo que Google ya considera útil (hoy ~1.480 páginas), no 5.874.

### Fase 2 — Reforzar lo que Google ya premiaba (semana 1–4)

Las 20 páginas que más impresiones tenían el 14–21 nov, con su posición entonces:

| Página | Impr. 14–21 nov | Pos. |
|---|---|---|
| /articulos/como-consultar-registro-sanitario-invima | 2.460 | 8,5 |
| /articulos/buscapina-para-que-sirve | 788 | 23,2 |
| /articulos/te-verde-tiroides-beneficios-precauciones | 667 | 5,4 |
| /articulos/alimentos-suplementos-levotiroxina | 497 | 5,3 |
| /articulos/levotiroxina-hierro-calcio | 384 | 5,4 |
| /articulos/cefalexina-para-que-sirve | 326 | 22,8 |
| /articulos/diclofenaco-para-que-sirve | 295 | 36,2 |
| /articulos/infusion-jengibre-curcuma-tiroides | 262 | 5,2 |
| /articulos/olvide-tomar-levotiroxina | 216 | 8,6 |
| /articulos/desayunos-compatibles-levotiroxina | 191 | 5,0 |
| /articulos/carrera-de-quimica-farmaceutica-en-colombia | 187 | 15,4 |
| /vademecum/tirzepatida | 154 | 9,0 |
| /articulos/fosfomicina-para-que-sirve | 150 | 24,8 |
| /articulos/funciones-auxiliar-de-farmacia | 140 | 10,0 |
| /articulos/ozempic-wegovy-mounjaro-aprobados-colombia | 132 | 6,5 |
| /articulos/menu-semanal-saludable-para-bajar-de-peso | 84 | 17,8 |
| /articulos/nitroimidazoles-metronidazol-secnidazol | 83 | 7,7 |
| /articulos/caldo-de-huesos-tiroides | 51 | 4,5 |
| /articulos/cursos-gratis-hplc | 47 | 9,4 |
| /articulos/desabastecimiento-medicamentos-proyecto-resolucion-2026 | 42 | 5,3 |

Para cada una, a mano y con revisión de Karla: responder la búsqueda en el primer párrafo, actualizar datos y fecha, experiencia propia (casos de farmacia, capturas reales del portal del INVIMA en la de consulta), fuentes primarias citadas, autora visible y enlaces internos solo a páginas fuertes. Lo clínico nuevo pasa por su aprobación.

### Fase 3 — Señales de confianza (continuo)

8. Menos páginas, más profundas: cada página nueva solo si responde una búsqueda real mejor que lo que ya existe.
9. Mantener visible la revisión de Karla (química farmacéutica, tarjeta profesional) en todo lo clínico.
10. Enlazado interno hacia las 20 páginas fuertes y la ficha del curso relacionado.

### Medición

- Semanal en Search Console: impresiones y clics por plantilla, y «Descubierta: actualmente sin indexar».
- La recuperación de un core update suele verse en el siguiente core update (meses), no en días. Mientras tanto, la señal buena es que suban las páginas reforzadas y baje el número de páginas sin indexar.

## Avance

- 30-nov · Fase 0 aplicada con el sí de Karla (3580e11): los 2.500 artículos del 26-nov quedan `noindex,follow` y fuera del sitemap (`esLoteMasivo()` en `src/lib/seo/indexabilidad.js`); el sitemap de artículos pasa de ~3.150 a 653 URL. Las clases ya no repiten las 4 preguntas del curso en su FAQPage (se siguen viendo en la página). Verificado en producción. Congelamiento de lotes avisado a la sesión principal.
- 6-dic · Semrush, captura de Karla (visión general del dominio, base Colombia). Es una estimación por posiciones, no clics reales; se contrasta con Search Console.
  - 401 keywords posicionadas (+12 %). Tráfico estimado 554 (−60 % frente al periodo anterior, que incluye los días del core update en que Google probó el sitio más arriba). Tráfico de marca: 0.
  - El 71 % del tráfico estimado depende de una sola búsqueda: «diclofenaco sódico», posición 1 (4.400 búsquedas/mes).
  - En primera y segunda página: «presión alta síntomas» 8 (4.400; el 29-nov su página estaba en 45), «enalapril para qué sirve» 9 (2.900; no estaba en el CSV del 29-nov), «vancomicina» 15 (6.600), «vitamina E» 30 (27.100).
  - Entran nuevas entre 59 y 91: «componentes de metformina», «omeprazol presentación», «buscapina para la fiebre», «cómo se baja la presión alta», «giardameb secnidazol para qué sirve».
  - Lectura: las páginas reforzadas y revisadas suben; el tráfico sigue concentrado y frágil. No cambia el plan: reforzar a mano lo que ya está cerca de la primera página y no publicar en serie.
  - Propuesta de lote 2 (pendiente del sí de Karla y del CSV completo de Semrush): `/articulos/presion-alta-sintomas-y-como-bajarla`, `/articulos/enalapril-para-que-sirve`, la página de vancomicina (probablemente `/medicamentos/vancomicina`; confirmar la URL con el CSV), más lo pendiente del lote 1 (diclofenaco, cefalexina, amoxicilina).
