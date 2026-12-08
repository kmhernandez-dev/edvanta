# Registro editorial: artículos mejorados y creados

Lo usa el workflow `/edvanta-articulos`, en la fase 5 (publicar) y la fase 6 (medir a los 14 y 28 días).

- **Backlog vigente:** `seo/articulos/backlog.md`, generado desde `keywords-2026-11-29.csv` (573 keywords). Los lotes fijados a mano están en `lotes.json`.
- **Línea base de ese CSV:** 187 keywords ya posicionadas en 49 páginas (casi todas entre las posiciones 40 y 90) y unos 113 clics estimados al mes.
- **Plan vigente:** `seo/plan-recuperacion-core-update.md` (30-nov-2026). Se refuerzan a mano las páginas que Google ya premiaba y las páginas nuevas esperan.

## Lote 1 (1-dic-2026)

Ajustado al plan de recuperación: 6 mejoras y ninguna página nueva. Regente de farmacia, empleo de auxiliar, BPM, tecnovigilancia y farmacovigilancia quedan «en espera».

| # | Página | Estado |
|---|---|---|
| 1 | `/articulos/como-consultar-registro-sanitario-invima` | Publicado el 1-dic (1.888 palabras, 3 capturas del portal, revisión de Karla del 1-dic) |
| 2 | `/articulos/buscapina-para-que-sirve` | Publicado el 3-dic con la revisión de Karla: 1.856 palabras, 100 % de sus keywords; corrige «Compositum con metamizol» (el CUM dice paracetamol) y actualiza dipirona y la monografía con la ficha AEMPS de octubre de 2026 |
| 3 | `/articulos/cefalexina-para-que-sirve` | Publicado el 7-dic con la revisión de Karla: 2.034 palabras, las 7 keywords; el problema no era la longitud sino la plantilla duplicada (párrafos repetidos, dos «Cómo actúa», dos «Colombia», respuesta rota). Suma garganta (CDC 2025), gripe, cada cuánto (etiqueta FDA oct-2026) y alergia por tipo de reacción |
| 4 | `/articulos/diclofenaco-para-que-sirve` | Publicado el 7-dic con la revisión de Karla: 2.283 palabras; «crema» = gel en el CUM (19 tópicos, ninguno crema); pastillas vigentes todas sódicas; dolor de muela con Cochrane 2015 (el sódico tiene eficacia limitada en dolor agudo) |

**Lote 1 completo (6 de 6).** Siguiente: medir antes de abrir el lote 2.
| 5 | `/articulos/funciones-auxiliar-de-farmacia` | Publicado el 3-dic con la revisión de Karla: 1.800 palabras, 99 % de las keywords de auxiliar y empleo (grupos #43, #7 y #4); corrige que el dispensador pueda recomendar medicamentos (Decreto 2200, art. 20) |
| 6 | `/articulos/amoxicilina-para-que-sirve` | Publicado el 6-dic con la revisión de Karla: 2.176 palabras, las 19 keywords de su grupo; quita la plantilla (respuesta rota, errores genéricos, enlace a sí misma) y suma amigdalitis (CDC 2025), presentaciones del CUM y mononucleosis |

## Publicados

| Fecha | Lote | URL | Acción | Commit | Keywords objetivo | Posición antes | +14 días | +28 días |
|---|---|---|---|---|---|---|---|---|
| 2026-12-01 | 1 | `/articulos/como-consultar-registro-sanitario-invima` | mejorar | dcc3463 | invima registro sanitario, registro sanitario invima, consultar registro sanitario (62 keywords, 51.410 búsquedas/mes) | 15-18 (CSV del 29-nov); 8,5 el 14-21-nov (GSC) | | |
| 2026-12-03 | 1 | `/articulos/buscapina-para-que-sirve` | mejorar y corregir (con dipirona y `/vademecum/butilescopolamina`) | d2ba18c | buscapina para desinflamar, componentes de la buscapina, buscapina compuesta que contiene (14 keywords, 4.000 búsquedas/mes) | 18-80 (CSV del 29-nov); 23,2 el 14-21-nov (GSC) | | |
| 2026-12-03 | 1 | `/articulos/funciones-auxiliar-de-farmacia` | mejorar (absorbe «auxiliar de farmacia» y empleo) | «Artículos lote 1: auxiliar de farmacia» (ver `git log`) | auxiliar de farmacia, funciones del auxiliar de farmacia, empleo y vacantes (58 keywords, 23.230 búsquedas/mes) | 86-97 (CSV del 29-nov, «auxiliar de servicios farmacéuticos»); 10,0 el 14-21-nov (GSC) | | |
| 2026-12-06 | 1 | `/articulos/amoxicilina-para-que-sirve` | mejorar (reescrita a mano) | c796a6a | amoxicilina para amigdalitis, amoxicilina tabletas, contraindicaciones de la amoxicilina, como se toma la amoxicilina (19 keywords, 6.820 búsquedas/mes) | 49-103, casi todas 60-71 (CSV del 29-nov) | | |
| 2026-12-07 | 1 | `/articulos/diclofenaco-para-que-sirve` | mejorar (reescrita a mano) | 50a02f9 | diclofenaco crema para que sirve, diclofenaco gel 1 para que sirve, diclofenaco pastillas para que sirve, diclofenaco sirve para el dolor de muela (5 keywords, 1.600 búsquedas/mes) | 69-81 (CSV del 29-nov) | | |
| 2026-12-07 | 1 | `/articulos/cefalexina-para-que-sirve` | mejorar (sin plantilla duplicada) | 50a02f9 | cefalexina para que sirve, cefalexina para la garganta, cefalexina sirve para la gripe (7 keywords, 42.100 búsquedas/mes) | 43-79; la principal en 61 (CSV del 29-nov) | | |

Publicación del 1-dic (push a las 01:05 UTC del 2-dic): en vivo con el texto nuevo; IndexNow HTTP 200; indexación pedida en Search Console; medir el 15-dic y el 29-dic.

Publicación del 3-dic (d2ba18c): buscapina, dipirona y la monografía verificadas en producción; IndexNow HTTP 200 (3 URL); indexación pedida en Search Console para buscapina y `/vademecum/butilescopolamina` (Google todavía no conocía la monografía). Medir el 17-dic y el 31-dic. Va con el próximo envío: `actualizado: '2026-12-03'` en la monografía (su fecha seguía en 16-nov).

**Trampa de Cloudflare:** las imágenes nuevas se pidieron mientras el despliegue cambiaba de contenedor y Cloudflare guardó el 404 unos minutos (el origen sí las servía: con `?v=…` daban 200). No pidas imágenes nuevas hasta confirmar que el despliegue terminó (`ssh edvanta status` en «finished» y `started_at` de `/api/health` posterior al push).

Publicación del 6-dic (c796a6a, push a las 02:32 UTC del 7-dic): en vivo con el texto nuevo a los 140 s, `index,follow`; IndexNow HTTP 200; en la cola de indexación diaria de Search Console. Medir el 20-dic y el 3-ene.

Publicación del 7-dic (50a02f9): diclofenaco y cefalexina en vivo a los 120 s, `index,follow`, títulos nuevos; IndexNow HTTP 200 (2 URL); al inicio de la cola de indexación diaria. Medir el 21-dic y el 4-ene. Cefalexina es la de más potencial del lote (40.500 búsquedas/mes en la principal).

Limpieza del 8-dic (acc46e7, aprobada por Karla tras ver la muestra de omeprazol): 46 fichas «para qué sirve» sin restos de plantilla (sección genérica «Errores frecuentes», 3 FAQ de plantilla, enlace a sí misma, línea «Pertenece al grupo farmacológico de…»); 13.098 palabras menos, todas siguen sobre 1.000. Quedan 23 con secciones duplicadas («Colombia» y mecanismo dos veces) para fundir a mano. En vivo a los 140 s; IndexNow HTTP 200 (46 URL). Medir junto con el lote 1 (22-dic y 5-ene) contra la posición del 8-dic.

Fusión del 8-dic (aprobada por Karla): 22 fichas «para qué sirve» sin secciones duplicadas. La segunda sección de mecanismo («Cómo actúa») se fundió en «Cómo funciona», con el párrafo sencillo primero y el técnico después; «Evidencia y situación en Colombia» pasa a «Qué dice la evidencia», sin las viñetas de países que repetían la sección de Colombia. Pendiente para el lote 2: doxiciclina no cubre «jarabe», «MK» ni «Doxiclat» (ya faltaban antes).

Doxiciclina del 8-dic (aprobada por Karla): cubre «doxiciclina MK» (Tecnoquímicas, INVIMA 2022M-0011191-R2), «doxiciclina jarabe» (no hay presentación líquida vigente en el CUM) y «Doxiclat» (marca española de Pierre Fabre Ibérica, AEMPS 50404, no registrada en Colombia). Tabla de presentaciones con los 15 registros vigentes y activos; descripción SEO nueva. Medir el 22-dic y el 5-ene.

Omeprazol del 8-dic (lote 2, aprobada por Karla): reescrita a mano, 2.417 palabras, las 9 keywords del grupo #13 (2.690 búsquedas/mes; posición 47-86 en el CSV del 29-nov). Corrige «30 a 60 minutos antes del desayuno» (la ficha técnica AEMPS dice «por la mañana» y que la comida no cambia la absorción; MedlinePlus: antes de una comida, y ≥1 hora en el de venta libre). Suma dosis por indicación de la ficha técnica, «¿se puede tomar en la noche?», venta libre (14 días, máx. 1 vez cada 4 meses), uso prolongado (magnesio desde 3 meses, B12, fracturas, cromogranina A) y el CUM (36 registros: 10, 20 y 40 mg e inyectable; sin jarabe). Quitado por no verificable hoy: el rebote de acidez. Medir el 22-dic y el 5-ene.

Atorvastatina del 8-dic (lote 2, aprobada por Karla): reescrita a mano, 1.987 palabras, las 10 keywords del grupo #17 (2.430 búsquedas/mes; posición 19-64 en el CSV del 29-nov). Ficha técnica AEMPS (oct-2024): a cualquier hora con o sin comida, 10-80 mg con ajustes cada ≥4 semanas, topes por interacción, contraindicaciones, CK (>5 y >10 veces el LSN) y diabetes; MedlinePlus (15-mar-2026); CUM (53 registros solos + 6 con ezetimiba). Quitado por no verificable hoy: «baja el LDL 30-50 %» y los porcentajes por dosis. En el mismo envío: tildes dañadas (UTF-8 leído como Windows-1252) reparadas en la ficha, la monografía y 4 clases de atorvastatina, sin cambiar el texto. Medir el 22-dic y el 5-ene.

Metformina del 8-dic (lote 2, aprobada por Karla): reescrita a mano, 2.241 palabras, las 6 keywords del grupo #19 (2.030 búsquedas/mes; mejor posición 14). Título nuevo «Metformina: para qué sirve y cómo se toma (500 y 850 mg)» (también en enlaces-de-salud.js y su prueba). Ficha técnica AEMPS (mar-2025): inicio 500/850 mg 2-3 veces al día, ajuste a los 10-15 días, máx. 3 g; tabla por TFG; contraste y cirugía (reanudar a las 48 h). MedlinePlus (15-nov-2026): liberación prolongada una vez al día con la cena, entera; cubierta en las heces. CUM: 39 registros solos (500/750/850/1.000 mg) y 54 combinados. Quitadas las secciones repetidas. Medir el 22-dic y el 5-ene.
