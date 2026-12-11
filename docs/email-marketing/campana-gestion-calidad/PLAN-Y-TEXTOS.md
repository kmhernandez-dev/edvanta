# Campaña: Curso de Gestión de Calidad Farmacéutica (diciembre 2026)

Estado: **publicada el 7 de diciembre de 2026; Karla aprobó ese día el envío real a hasta 500 personas.** El envío se enciende y se apaga con la variable `CAMPANA_GESTION_CALIDAD` en Coolify (sección 5).

Vistas previas: abre `index.html` en esta carpeta. Muestra un correo por segmento, armado con el mismo código que envía el servidor. Para regenerarlas: `node scripts/generar-campana-gestion-calidad.mjs`.

## 1. Qué se vende y a qué precio

- **Curso:** Curso de Gestión de Calidad Farmacéutica. 5 unidades y 35 clases. Cubre ICH Q10, **ISO 9001:2026** (publicada el 16-sep-2026) y la normativa colombiana: Decreto 677 de 1995, Resolución 1160 de 2016, Decreto 780 de 2016 y Resolución 1403 de 2007.
- **Precio real** (`api/lib/precio-certificado.js`): **COP 60.000 en Colombia** (COP 65.000 desde otros países) si se compra al inscribirse o dentro de los primeros 7 días. Después rige el precio de lista, **COP 199.000**. Es un pago único.
- **Sin cupón:** EDVANTA20 venció el 30-nov-2026 y no aparece en ningún correo.
- **Compra en un clic:** `https://edvanta.co/curso-de-gestion-de-calidad-farmaceutica/inscripcion?camino=certificado`. Crea la cuenta si hace falta, pide aceptar los términos y abre Mercado Pago (tarjeta, PSE, Nequi o Efecty). Cuando el pago se aprueba, el curso se abre solo.
- **Prueba gratis:** el mismo enlace con `?camino=gratis` abre la primera unidad.
- **Pago por WhatsApp:** el enlace fijo `mpago.li` es solo para ventas cerradas por WhatsApp (decisión del 26-nov). Por eso el correo lleva un botón de WhatsApp y no ese enlace.

## 2. Quién la recibe

- **Solo quien marcó "Quiero recibir novedades"** en algún formulario (`solicitudes.acepta_novedades`). Lo exigen la política de datos del sitio (`src/data/legal.js`), la Ley 1581 de 2012 y `FLUJO.md` §4.
  - Si después la persona envía otro formulario sin marcar la casilla, la autorización anterior sigue vigente.
  - Una baja sí la retira, salvo que la persona vuelva a autorizar después de darse de baja.
- **Quedan fuera:**
  - pacientes;
  - quien se dio de baja;
  - el equipo de Edvanta (administradores del aula);
  - quien ya pagó este curso o ya tiene su certificado;
  - quien tiene el curso asignado por su empresa.
- **Orden de envío:** el de la tabla de la sección 3, de arriba abajo. Dentro de cada segmento va primero quien tiene mayor puntaje en el CRM y, a igual puntaje, la autorización más reciente.
- **Tope: 500.** Pueden ser menos. El número real sale de la simulación en producción.

## 3. Segmentos, asunto y curso recomendado

A cada persona le toca **el primer segmento que coincide**, en este orden: inscrito, compró otro curso, institución, estudiante, servicio farmacéutico, control de calidad, regulatorio, producción, calidad, farmacia clínica y otros. La tabla va en orden de envío.

Cada correo recomienda **un solo** curso adicional, nunca un catálogo. Todos los asuntos empiezan con el primer nombre. Si no hay nombre, el asunto empieza con mayúscula y el saludo dice «Hola, colega:».

| Segmento | Cómo se detecta | Asunto | Curso adicional |
|---|---|---|---|
| Ya inscrito en el curso | Tiene matrícula en este curso y no ha pagado | Dentro de sus 7 días: «Luis, tu descuento en Gestión de Calidad vence el 12 de diciembre». Con el plazo vencido: «Luis, tu Curso de Gestión de Calidad te espera» | Auditoría de Calidad Farmacéutica |
| Ya compró otro curso | Pagó otro curso del aula | Ana, suma otro certificado: Gestión de Calidad Farmacéutica | Gestión de Riesgos en la Calidad Farmacéutica |
| Institución | Llegó como institución | Ana, ISO 9001:2026 para todo tu equipo | Ninguno: propuesta por WhatsApp |
| Calidad y BPM | Cargo, profesión o áreas con calidad, BPM, aseguramiento, auditoría, validación, ISO o CAPA | Ana, ISO 9001:2026 ya se publicó: pon tu sistema al día | Auditoría de Calidad Farmacéutica |
| Control de calidad y laboratorio | Control de calidad, laboratorio o analítica | Ana, un resultado vale lo que vale el sistema que lo respalda | Validación de Métodos Analíticos |
| Producción e industria | Producción, manufactura o planta en el cargo o la profesión | Ana, que cada desviación tenga respuesta en el sistema | Gestión de Desviaciones y CAPA |
| Asuntos regulatorios | Regulatorio, INVIMA, registro sanitario o dossier | Ana, calidad y regulatorio hablan el mismo idioma | Asuntos Regulatorios Farmacéuticos en Colombia |
| Regentes y servicio farmacéutico | Se registró como regente o auxiliar | Ana, la calidad también se juega en el servicio farmacéutico | Buenas Prácticas de Documentación Farmacéutica |
| Estudiantes y carrera | Se registró como estudiante o le interesa empleo, LinkedIn o carrera | Ana, calidad: una puerta de entrada a la industria farmacéutica | Buenas Prácticas de Manufactura (BPM) |
| Farmacia clínica y farmacología | Farmacia clínica, farmacología, farmacovigilancia, oncología o atención farmacéutica | Ana, la calidad del servicio farmacéutico empieza en un sistema | Farmacoterapia de la Diabetes |
| Otros profesionales | Nada de lo anterior | Ana, ISO 9001:2026 ya se publicó: qué cambia en calidad farmacéutica | Aseguramiento de la Calidad Farmacéutica |

El preencabezado es la línea que se ve junto al asunto en la bandeja. En todos los segmentos con descuento abre con **«Certifícate hoy con descuento: COP 60.000 en Colombia, en vez de COP 199.000.»** y sigue con el texto de su perfil. Cada uno está en `index.html`.

## 4. El correo

**Regla de la urgencia (Ley 1480).** El correo invita a certificarse hoy porque el descuento existe de verdad, pero sin inventar plazos:

- A quien se inscribe hoy, el precio de COP 60.000 le rige 7 días. Por eso nunca se dice «solo hoy» ni «termina hoy».
- Quien ya está inscrito ve **su** fecha real de vencimiento.
- Si no hay descuento (plazo vencido u oferta apagada), el correo no habla de descuento.

Las pruebas automáticas revisan las tres cosas.

**Estructura** (todos los segmentos, salvo las dos variantes de abajo):

1. Banda con la escuela y el nombre del curso.
2. Saludo con el primer nombre.
3. Gancho del segmento: un párrafo sobre su necesidad.
4. Qué te llevas: las 5 unidades y 35 clases, casos y quices, certificado verificable con código y QR, revisión docente, acompañamiento por WhatsApp, a tu ritmo.
5. Frase destacada: **«Certifícate hoy con descuento: COP 60.000 en Colombia, en vez de COP 199.000.»** Debajo va la condición: ese precio solo rige durante los primeros 7 días desde la inscripción (desde otros países, COP 65.000); después, COP 199.000. Pago único con Mercado Pago.
6. Botón **«Certificarme con descuento hoy»** (compra en un clic) y enlace «Prefiero probar la primera unidad gratis».
7. Recuadro **«Así de fácil es comprar»**:
   1. Creas tu cuenta en un minuto.
   2. Aceptas los términos.
   3. Pagas con Mercado Pago y el curso se abre solo.
8. Recuadro **«Para seguir después»**: el curso adicional y para qué le sirve a esa persona.
9. «Pago seguro con Mercado Pago. Es un pago único, sin suscripción.»
10. Firma de Karla.
11. Franja «Tus opciones»: «Certifícate hoy con descuento», con el botón «Certificarme hoy», o pagar por WhatsApp.
12. Pie con **«Dejar de recibirlos»** y el enlace al tratamiento de datos.

**Variantes:**

- **Ya inscrito:** muestra su avance y **su precio real**. Los botones llevan a su certificado en el aula y a «Seguir estudiando donde quedé».
  - Si sigue dentro de sus 7 días: el asunto y la frase destacada dicen «Tu descuento vence el 12 de diciembre: certifícate hoy por COP 60.000 en Colombia, en vez de COP 199.000», con su fecha real. El botón dice «Certificarme con descuento hoy».
  - Si ya pasaron: COP 199.000, el precio de lista que fija la regla actual, sin hablar de descuento. El botón dice «Obtener mi certificado con Mercado Pago».
- **Institución:** no muestra precio individual. Lleva el botón «Pedir una propuesta por WhatsApp», con el mensaje ya escrito, y un enlace a `/instituciones`.

**Medición:** cada enlace lleva `utm_campaign=gestion-calidad-2026-12` y `utm_content=<segmento>-<botón>`. Así se ve qué segmento y qué botón venden.

## 5. Cómo se envía

Las variables se ponen en Coolify y están declaradas en `docker-compose.yaml`.

| Variable | Valores | Por defecto |
|---|---|---|
| `CAMPANA_GESTION_CALIDAD` | vacía = apagada · `simular` = solo cuenta · `enviar` = envía | vacía |
| `CAMPANA_GESTION_CALIDAD_POR_HORA` | 1 a 200 | 50 |
| `CAMPANA_GESTION_CALIDAD_POR_DIA` | 1 a 1000 (día en hora de Bogotá) | 80 |
| `CAMPANA_GESTION_CALIDAD_TOPE` | 1 a 1000 | 500 |
| `BAJAS_SECRET` | opcional. Sin ella, la firma de las bajas usa `JWT_SECRET`, que solo se lee. | — |

- **Cuándo corre:** la primera vuelta, 5 minutos después de cada despliegue; luego, cada hora. Un candado de PostgreSQL asegura que envíe un solo proceso.
- **Horario:** solo envía entre las 8:00 y las 20:00, hora de Bogotá. Fuera de ese horario, la vuelta solo cuenta (`detenida: fuera-de-horario`), para que nadie reciba el correo de madrugada.
- **Sin repetidos:** cada envío se reserva en `embudo_correos` con la plantilla `campana-gestion-calidad`. Nadie recibe el correo dos veces, aunque haya reinicios o varios procesos.
- **Si Resend rechaza un envío:** la reserva se libera, la tanda se detiene y esa persona vuelve a la fila en la vuelta siguiente.
- **Ritmo:** con los valores por defecto (80 al día), 500 correos tardan unos 7 días: 50 en la primera vuelta, 30 en la segunda y lo mismo cada día siguiente, siempre en horario. Con 60 al día, unos 9 días.
- **Log:** `ssh edvanta logs api` muestra la línea «Campaña Gestión de Calidad», **solo con números**: elegibles, pendientes, por segmento, excluidos por motivo, ya enviados, enviados hoy, enviados en esta vuelta, fallidos y por qué se detuvo. Nunca muestra correos ni nombres.

## 6. Baja de un clic

- Cada correo lleva su propio enlace firmado, `https://edvanta.co/api/correos/baja?i=<envío>&t=<firma>`. Identifica el envío con un número; el correo de la persona no aparece en el enlace.
- Al abrir el enlace, la página pregunta si quiere dejar de recibir los correos. La baja solo se hace al pulsar el botón, para que los antivirus que abren enlaces no den de baja a nadie.
- Gmail y Apple Mail muestran su propio botón «Cancelar suscripción», que da de baja directamente. Funciona con los encabezados `List-Unsubscribe` y `List-Unsubscribe-Post` (RFC 8058).
- La baja queda en la tabla `correos_bajas` y apaga `acepta_novedades` en `solicitudes` y `comunidad_inscripciones`.

## 7. Pasos para enviar

1. **Publicar el código.** El commit se arma sobre `origin/main` solo con los archivos de la campaña, y el push a `main` despliega. Con la variable vacía, no hace nada.
2. **Simular:**
   1. `echo -n 'simular' | ssh edvanta set CAMPANA_GESTION_CALIDAD`
   2. `ssh edvanta deploy`, y esperar a que el despliegue diga `finished` y los contenedores salgan `healthy`.
   3. A los 5 minutos, leer la línea «Campaña Gestión de Calidad» en `ssh edvanta logs api 300`.
3. **Revisar con Karla** los conteos por segmento.
4. **Revisar el plan de Resend.** El plan gratuito permite 100 correos al día, contando todos los del sitio: pagos, certificados y embudo. Si es ese plan, bajar `CAMPANA_GESTION_CALIDAD_POR_DIA` a 50 o 60.
5. **Enviar, con la aprobación de Karla:** poner `enviar` con `set`, desplegar y revisar cada tanda en el log.
6. **Para pausar o detener:** `ssh edvanta unset CAMPANA_GESTION_CALIDAD` y `ssh edvanta deploy`, o volver a `simular`. Lo ya enviado queda registrado y no se repite al reanudar.

## 8. Ideas para una segunda fase (no construidas)

- **Día 3:** a quien no compró, un correo de contenido de valor: qué cambia entre ISO 9001:2015 y 2026, con una clase abierta.
- **Día 6:** a quien se inscribió gratis por la campaña, su plazo real de 7 días y la fecha exacta en que termina el precio de COP 60.000. Sin urgencias inventadas.

## Archivos

- `api/lib/aula/campana-gestion-calidad.js`: segmentos, textos, audiencia y envío por tandas.
- `api/lib/aula/bajas.js` y `api/routes/correos-baja.js`: la baja de un clic.
- `api/migrations/202_aula_campanas_y_bajas.sql`: la tabla `correos_bajas` y la columna `detalle` en `embudo_correos`.
- `api/tests/campana-gestion-calidad.test.js`: 42 pruebas de clasificación, textos, precios, tandas, topes, fallos y bajas.
- `scripts/generar-campana-gestion-calidad.mjs`: las vistas previas.
- Cambios pequeños en otros archivos:
  - `api/server.js`: arranque de la campaña y ruta de bajas.
  - `api/lib/resend.js`: encabezados.
  - `api/lib/candado.js`: el candado de la campaña.
  - `docker-compose.yaml` y `AGENTS.md`: las variables.

**Nota técnica:** la rama local `main` está 29 commits atrás de `origin/main` y tiene cambios sin guardar de otro trabajo. El commit de la campaña se arma sobre `origin/main` solo con estos archivos.
