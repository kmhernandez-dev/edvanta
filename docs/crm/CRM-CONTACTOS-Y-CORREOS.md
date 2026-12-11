# CRM de contactos y correos

| Campo | Valor |
|---|---|
| Código | EDV-CRM-001 |
| Versión | 1.0 |
| Fecha de emisión | 2026-12-07 |
| Estado | Emitido, pendiente de aprobación |
| Elaboró | Claude (asistente de desarrollo), a pedido de Karla Hernández |
| Revisó | Pendiente |
| Aprobó | Pendiente (Karla Hernández) |
| Próxima revisión | 2027-06-07, o antes si cambia una fuente, una marca o la ley |
| Código relacionado | `api/migrations/203_aula_crm_contactos.sql`, `api/lib/aula/crm-contactos.js`, `api/lib/aula/correo-eventos.js`, `api/routes/correo-eventos.js`, `api/routes/aula/admin-contactos.js`, `src/aula/pages/admin/Contactos.jsx` |
| Pruebas | `api/tests/crm-contactos.test.js` |

---

## 1. Objetivo

Llevar un registro único, confiable y trazable de todas las personas que hay en la base de datos de Edvanta, para:

1. saber a quién se le puede enviar correo comercial, de qué marca y con qué prueba de permiso;
2. segmentar por público (profesional, estudiante, institución, paciente, cuidador) y por profesión;
3. seguir cada correo: enviado, entregado, abierto, clic, rebote, queja y baja;
4. respetar sin excepciones las bajas, los rebotes y las quejas.

## 2. Alcance

Cubre todas las fuentes de personas del sistema (sección 7), las marcas Edvanta, Feliz Sin Tiroides y Edvanta Contigo, y todos los correos que salen por Resend: embudo, campañas y correos transaccionales. Las campañas siguen definiendo su propia audiencia y deben respetar este registro. Sus permisos y bajas son los mismos: `correos_bajas` es la lista de supresión común.

**Fuera de alcance:** WhatsApp y llamadas, la historia clínica y cualquier dato de salud. El CRM nunca guarda condiciones, medicamentos, síntomas, el grupo de apoyo al que alguien se unió ni el recurso que descargó.

## 3. Definiciones

| Término | Significado |
|---|---|
| Contacto o ficha | Una persona, identificada por su correo normalizado (sin espacios y en minúsculas). Código legible `EDV-C-000001`. |
| Fuente | Tabla del sistema de donde sale información de una persona. El CRM la lee y nunca la modifica, salvo para apagar la casilla de novedades en una baja (sección 9). |
| Señal | Lo que una fuente dice de una persona: nombre, rol, profesión, marca, fecha. |
| Público | Quién es la persona para efectos de comunicación: profesional, estudiante, institución, paciente, cuidador o sin clasificar. Es un público, no un diagnóstico. |
| Perfiles | Todos los públicos que la persona declaró. Alguien puede ser profesional y paciente a la vez. |
| Profesión | Ocupación normalizada (sección 7.3). |
| Marca | Edvanta, Feliz Sin Tiroides o Edvanta Contigo. Cada permiso es de una marca. |
| Permiso | Autorización de correo comercial de una marca: la persona marcó la casilla de novedades. |
| Libro de permisos | Tabla `crm_consentimientos`, donde queda cada permiso y cada revocación. Solo admite inserciones. |
| Supresión | Motivo por el que no se le escribe a alguien aunque tenga permiso: baja, rebote, queja o solicitud. |
| Apto | Tiene permiso vigente de al menos una marca, no está suprimido y no es del equipo de Edvanta. |
| Sincronización | La vuelta que recalcula todas las fichas desde las fuentes. Corre cada hora o cuando se pide en el panel. |
| Evento | Aviso de Resend sobre un correo: enviado, entregado, demorado, abierto, clic, rebote, queja, fallido o suprimido. |

## 4. Responsabilidades

| Rol | Responsabilidad |
|---|---|
| Dueña del proceso (Karla Hernández) | Aprueba este documento y sus cambios. Configura el webhook de Resend y su secreto. Decide qué campañas se envían y a qué segmento. |
| Administración del aula | Consulta el panel, corrige la clasificación con motivo, registra las bajas pedidas por otros canales y exporta solo lo necesario. |
| Desarrollo | Mantiene el código, las pruebas y este documento alineados. Cualquier cambio de reglas pasa por el control de cambios (sección 17). |

## 5. Buenas prácticas de documentación (ALCOA+)

El CRM aplica los principios ALCOA+ de integridad de datos, los mismos de las buenas prácticas de documentación farmacéutica:

| Principio | Cómo se cumple |
|---|---|
| **A**tribuible | Cada permiso guarda su fuente y el id del registro de origen. Las correcciones, bajas y exportaciones quedan en `aula_audit_log` con quién, cuándo, la IP y el motivo. Las bajas registradas por administración llevan `registrado_por = admin:<id>`. |
| **L**egible | Valores cerrados con etiquetas en español (público, profesión, marca, motivo). Correos normalizados. Códigos de contacto legibles. |
| **C**ontemporáneo | `ocurrido_el` (cuándo pasó en la fuente) y `registrado_el` (cuándo entró al CRM) en el libro y en los eventos. Las supresiones por rebote o queja se aplican en el momento en que llega el aviso. |
| **O**riginal | El libro cita el registro original (tabla e id). Cada evento guarda la huella SHA-256 del aviso recibido. |
| **E**xacto (*Accurate*) | Restricciones `CHECK` en la base para valores, formatos y coherencia (una supresión siempre tiene fecha). Reglas de clasificación probadas. La firma de los webhooks se verifica. |
| **C**ompleto | La bitácora guarda el antes y el después de cada corrección y su motivo. Nada se borra en silencio. |
| **C**onsistente | Una sola regla para permisos y bajas en todo el sistema, la misma que usa la campaña. Una ficha por correo. |
| **P**erdurable (*Enduring*) | `crm_consentimientos`, `crm_correo_eventos` y `crm_sincronizaciones` solo admiten inserciones: un disparador bloquea `UPDATE`, `DELETE` y `TRUNCATE`. |
| **D**isponible | Panel en `/aula/admin/contactos`, ficha completa por persona y exportación CSV. |

## 6. Modelo de datos

### 6.1 `crm_contactos`: una ficha por correo

| Columna | Tipo | Origen | Descripción |
|---|---|---|---|
| `codigo` | texto | sistema | `EDV-C-000001`. Se asigna al crear la ficha y no cambia. |
| `correo` | texto, único | fuentes | Correo normalizado. Identifica a la persona. |
| `nombre`, `pais`, `ciudad` | texto | sincronización | El nombre de la cuenta del aula tiene prioridad. Si no hay cuenta, se toma el más reciente. |
| `publico` | código | sincronización | Público calculado (sección 7.2). |
| `publico_fuente` | texto | sincronización | De dónde salió el público, por ejemplo «Solicitud #12 · rol elegido». |
| `perfiles` | lista | sincronización | Públicos declarados o escritos por la persona. |
| `profesion` | código | sincronización | Profesión calculada (sección 7.3). |
| `areas` | lista | sincronización | Áreas de interés que marcó en los formularios. |
| `marcas` | lista | sincronización | Marcas con las que tiene relación. |
| `fuentes` | lista | sincronización | Fuentes donde aparece. |
| `cuenta_aula`, `equipo` | sí/no | sincronización | Tiene cuenta en el aula; es administrador de Edvanta. |
| `cursos_inscritos`, `compras`, `ultima_compra_el` | número/fecha | sincronización | Inscripciones vigentes y compras aprobadas: certificados, Hotmart y Mercado Pago. |
| `novedades`, `permiso_el` | lista/fecha | libro | Marcas con permiso vigente y desde cuándo. |
| `suprimido`, `suprimido_el` | código/fecha | `correos_bajas` | Motivo vigente de supresión (sección 9). |
| `primera_vez_el`, `ultima_actividad_el` | fecha | sincronización | Primera aparición y última actividad, incluidas aperturas y clics. |
| `ultimo_envio_el`, `ultima_apertura_el`, `ultimo_clic_el` | fecha | envíos y eventos | Interacción con los correos. |
| `publico_manual`, `profesion_manual` | código | administración | Corrección manual. Manda sobre lo calculado. |
| `etiquetas`, `notas` | lista/texto | administración | Máximo 20 etiquetas y 2.000 caracteres de notas. **Prohibido escribir datos de salud.** |
| `datos_borrados_el` | fecha | administración | La persona pidió borrar sus datos. Desde ahí solo cuenta lo que llegue después. |
| `publico_efectivo`, `profesion_efectiva`, `perfiles_efectivos` | calculadas | base de datos | Lo manual si existe; si no, lo calculado. |
| `apto` | calculada | base de datos | Con permiso vigente, sin supresión y fuera del equipo. |

### 6.2 `crm_consentimientos`: libro de permisos (solo inserción)

| Columna | Descripción |
|---|---|
| `correo` | Persona. |
| `marca` | `edvanta`, `feliz-sin-tiroides`, `contigo` o `todas`. `todas` solo se usa para revocar. |
| `accion` | `otorga` o `revoca`. |
| `fuente`, `fuente_id` | Tabla e id del registro original: `solicitudes`, `comunidad_inscripciones`, `leads`, `contigo_alto_costo`, `contigo_alto_costo_autorizaciones`, `correos_bajas`, `resend` o `administracion`. La combinación (fuente, id, marca, acción) es única, así que sincronizar dos veces no duplica nada. |
| `ocurrido_el`, `registrado_el` | Cuándo pasó y cuándo se registró. |
| `registrado_por` | `sistema` o `admin:<id>`. |
| `detalle` | Descripción corta, sin datos de salud. |

### 6.3 `crm_correo_eventos`: lo que pasó con cada correo (solo inserción)

| Columna | Descripción |
|---|---|
| `evento_id` | El `svix-id` del aviso. Junto con el correo es único: un aviso repetido no se registra dos veces. |
| `tipo` | `enviado`, `entregado`, `demorado`, `abierto`, `clic`, `rebote`, `queja`, `fallido` o `suprimido`. |
| `resend_id` | Id del correo en Resend. Lo une con `embudo_correos.resend_id`. |
| `correo`, `asunto`, `campana` | Destinatario, asunto y etiqueta de campaña, si la trae. |
| `enlace` | Solo en clics. Se guarda la página **sin la consulta** (`?…`), porque un enlace de acceso puede llevar un token. |
| `detalle` | Tipo y mensaje corto de un rebote o de una falla. |
| `huella` | SHA-256 del cuerpo recibido. |

### 6.4 `crm_sincronizaciones` (solo inserción)

Una fila por vuelta: origen (`programada` o `manual`), quién la pidió, inicio, fin, contactos, nuevos, actualizados, permisos nuevos y aptos.

### 6.5 Cambios en tablas existentes

`embudo_correos.resend_id`: el embudo y las campañas guardan el id que devuelve Resend al enviar. Así cada envío se une con sus eventos.

## 7. Fuentes y reglas de clasificación

### 7.1 Fuentes

| Fuente | Qué se lee | Marca | Qué **no** se copia |
|---|---|---|---|
| `solicitudes` (formularios de Edvanta) | nombre, país, ciudad, rol, profesión, cargo, áreas, tipo | Edvanta | mensaje, WhatsApp, página de origen |
| `aula_users` (cuentas del aula) | nombre, cargo, rol de administrador, fechas, inscripciones vigentes, pagos de certificado aprobados | Edvanta | contraseñas, sesiones, notas internas |
| `comunidad_inscripciones` (grupos de apoyo) | nombre, país, ciudad, rol (paciente, cuidador, en estudio, profesional) | Edvanta Contigo | **el grupo (la condición)**, tiempo con la condición, dificultades, intereses, pregunta |
| `contigo_alto_costo` | nombre, rol (paciente o cuidador). Si la persona pidió suprimir sus datos, no se lee. | Edvanta Contigo | **condición, medicamento, departamento, EPS**, demás datos sensibles |
| `leads` (Feliz Sin Tiroides) | nombre, país, fechas | Feliz Sin Tiroides | **el recurso descargado y el interés** (pueden nombrar un medicamento) |
| `ventas_guias` (Hotmart, aprobadas) | nombre, país, compras y fechas | ninguna | producto, valor, transacción |
| `orders` (Mercado Pago, aprobadas) | compras y fechas | ninguna | productos, valores |

### 7.2 Público: regla de precedencia

Cada fuente aporta señales con una fuerza. Gana la más fuerte y, si empatan, la más reciente:

| Fuerza | Señal | Ejemplo |
|---|---|---|
| 85 | Pidió una propuesta para su institución | Solicitud tipo «propuesta» → institución |
| 80 | Rol elegido en una lista | Rol «regente» → profesional; «paciente» → paciente; «en estudio» de un grupo de apoyo → paciente (está en diagnóstico) |
| 60 | Profesión o cargo escritos a mano | «Estudiante de química farmacéutica» → estudiante |
| 40 | Página para pacientes desde la que escribió | Solicitud desde una ruta para pacientes → paciente |
| 20 | Se deduce de lo que hizo | Cuenta del aula o formulario de cursos sin rol → profesional |

`perfiles` reúne lo de fuerza 60 o más, más el público principal. Lo deducido (20) no suma perfiles: es solo una suposición. Quien solo bajó una guía de Feliz Sin Tiroides queda «sin clasificar», porque no dijo si es paciente, y se le escribe por su marca.

Administración puede corregir el público y la profesión. La corrección manda, la sincronización no la cambia, exige motivo y queda en la bitácora. Si se deja vacía, vuelve lo calculado.

### 7.3 Profesión

Códigos: químico farmacéutico, regente de farmacia, auxiliar o técnico de farmacia, medicina, enfermería, bacteriología y laboratorio, nutrición, odontología, psicología, fisioterapia, otro profesional de la salud, docente, otra ocupación, sin dato.

- El rol elegido manda: «quimico» → químico farmacéutico; «regente» → regente; «auxiliar» → auxiliar; «otro_profesional» → otro profesional de la salud, salvo que haya escrito una profesión más precisa.
- El texto libre se clasifica con reglas legibles en `clasificarOcupacion`, probadas con casos reales. Se quitan tildes y signos. «Auxiliar de enfermería» va a enfermería. «Visitador médico» y «servicio farmacéutico» no cuentan como médico ni como químico farmacéutico. «Estudiante de X» da público estudiante y profesión X.

## 8. Permiso de correo comercial

**Base legal:** Ley 1581 de 2012, art. 9: autorización previa, expresa e informada. Decreto 1377 de 2013, art. 8: los responsables deben conservar prueba de la autorización. Por eso:

1. Solo hay permiso si la persona marcó la casilla de novedades de esa marca:
   - Edvanta: «Además, quiero recibir por correo novedades de cursos y recursos de Edvanta».
   - Grupos de apoyo: «Quiero recibir por correo artículos, guías y cursos sobre…».
   - Feliz Sin Tiroides: autorización del formulario.
   - Contigo Alto Costo: finalidad «comunicaciones».
2. Una compra o una cuenta del aula **no** dan permiso de correo comercial. Esas personas solo reciben los correos de su curso o su compra.
3. Cada permiso entra al libro con su fuente, su id y su fecha. La sincronización copia los nuevos cada hora y nunca los duplica.
4. El estado se lee del libro en orden: un permiso enciende su marca; una revocación la apaga; «revoca todas» las apaga todas.
5. El permiso de un grupo de apoyo es sobre el tema de ese grupo. Para escribirle, la campaña debe filtrar por la comunidad en su tabla de origen (`comunidad_inscripciones`), porque el CRM no copia la condición.

## 9. Supresiones

`correos_bajas` es la lista de supresión común: ninguna campaña le escribe a quien está ahí.

| Motivo | Cómo llega | ¿Se levanta sola? |
|---|---|---|
| Baja | Enlace de baja del correo o List-Unsubscribe (Gmail, Apple Mail) | Sí, si la persona vuelve a autorizar después en un formulario. Es la misma regla de la campaña. |
| Solicitud | Administración la registra cuando la persona lo pide por WhatsApp, teléfono o correo, con motivo obligatorio | Sí, si vuelve a autorizar después |
| Rebote | Resend avisa un rebote permanente o suprime el correo | No. La dirección no recibe correo. |
| Queja | La persona marcó un correo como spam | No |

Efectos de toda supresión: el correo entra a `correos_bajas`, se apaga `acepta_novedades` en sus solicitudes e inscripciones (como en la baja de un clic) y la ficha queda suprimida al instante. Las bajas y las quejas son voluntad de la persona y entran al libro como revocación. Los rebotes no, porque son un problema técnico de la dirección.

Los correos de sus cursos, pagos y certificados siguen llegando: no son comerciales.

## 10. Seguimiento de correos (webhooks de Resend)

### 10.1 Configuración (una vez)

1. En Resend: **Webhooks → Add endpoint**.
   - URL: `https://edvanta.co/api/correos/eventos`.
   - Eventos: todos los `email.*` (sent, delivered, delivery_delayed, opened, clicked, bounced, complained, failed, suppressed).
2. Copiar el **Signing secret** (`whsec_…`) y pegarlo en el servidor sin escribirlo en ningún archivo:
   `echo -n 'whsec_…' | ssh edvanta set RESEND_WEBHOOK_SECRET`, y luego `ssh edvanta deploy`.
3. Para que existan aperturas y clics, activar el seguimiento de aperturas y de clics en el dominio de Resend. Sin eso solo llegan envíos, entregas, rebotes y quejas.
4. Verificar en el panel: «Avisos de Resend: conectado · último aviso hace…».

### 10.2 Seguridad

- Firma Svix verificada sobre los bytes exactos del cuerpo (HMAC-SHA256), con tolerancia de 5 minutos para evitar repeticiones.
- Sin el secreto, la ruta responde 503 y no guarda nada. Con firma inválida responde 401.
- Un aviso repetido (mismo `svix-id`) se ignora: sus efectos no se aplican dos veces.
- Si la base falla, la ruta responde 500 y Resend reintenta.

### 10.3 Lectura de las métricas

- Las tasas se calculan sobre los envíos con `resend_id`, es decir, los que salieron desde que existe el CRM.
- La apertura es aproximada: Apple Mail y algunos filtros abren los correos solos.
- El clic es una señal más confiable.
- «Bajas» en la tabla de campañas son las personas que se dieron de baja después de ese correo.

## 11. Operación

### 11.1 Sincronización

- Automática cada hora, con la primera vuelta unos 2 minutos después de cada despliegue. Corre un proceso a la vez, con un candado en la transacción, y la vuelta programada se salta si otra terminó hace menos de 10 minutos.
- Manual: botón «Sincronizar ahora» en el panel.
- Es idempotente: una segunda vuelta sin cambios no modifica ninguna ficha. `updated_at` solo cambia cuando algo cambió.
- El log solo lleva números (contactos, nuevos, actualizados, permisos nuevos, aptos), nunca correos.

### 11.2 Panel (`/aula/admin/contactos`)

- **Tarjetas:** contactos, aptos, sin permiso y suprimidos.
- **Segmentos:** por público, por profesión y por marca. Un clic filtra la lista.
- **Correos y campañas:** enviados, entregados, abiertos, clics, rebotes, quejas y bajas.
- **Lista:** filtros por búsqueda, público, profesión, permiso por marca, estado, fuente e interacción (abrió o hizo clic en 30 o 90 días; recibió y nunca abrió).
- **Ficha:** datos, clasificación con su origen, libro de permisos, correos enviados, eventos y cambios registrados. Desde ahí se puede corregir (con motivo) y registrar una baja por solicitud.
- **CSV:** descarga la lista filtrada. Queda en la bitácora: son datos personales. Se guarda solo donde se necesite y se borra al terminar.

### 11.3 Antes de enviar una campaña

1. Definir la marca, el público, la profesión o las áreas.
2. Tomar la audiencia de `audienciaComercial(db, { marca, publicos, profesiones, areas, interaccionDias })`, que solo devuelve aptos con permiso de esa marca.
3. Si es para pacientes de un grupo de apoyo, filtrar además por la comunidad en su tabla de origen (sección 8, punto 5).
4. Incluir el enlace de baja de un clic y el encabezado List-Unsubscribe (`api/lib/aula/bajas.js`).
5. Guardar el `resend_id` de cada envío en `embudo_correos`: así la campaña aparece en el panel con sus métricas.
6. Enviar por tandas, dentro del horario y del límite diario del plan de Resend.

## 12. Control de acceso y seguridad

- Solo administración del aula (sesión de administrador y encabezado anti-CSRF del aula).
- El webhook es público, pero solo acepta avisos firmados.
- No se guardan cuerpos de correos, tokens ni enlaces con consulta.
- El CSV neutraliza fórmulas de Excel: un nombre que empieza por `=`, `+`, `-` o `@` sale precedido de `'`.

## 13. Retención y supresión de datos

- Las fichas viven mientras exista la finalidad. Si la persona pide borrar sus datos, se usa «Dar de baja por solicitud» con la casilla de borrar datos: el CRM conserva solo el correo, la supresión y la prueba del permiso y de su revocación. Eso exige la Ley 1581: art. 17, lit. b, conservar copia de la autorización, y art. 8, lit. e, respetar la revocatoria. La bitácora de esa acción no guarda los datos borrados.
- Si la persona también pidió borrar sus datos de las fuentes (aula, formularios), eso se hace en cada módulo. Desde la fecha del borrado, el CRM solo toma lo que llegue después.
- El libro de permisos, los eventos y las sincronizaciones solo admiten inserciones. Depurarlos (por ejemplo, eventos de más de 24 meses) exige una migración aprobada y registrada en el control de cambios.

## 14. Variables de entorno

| Variable | Uso |
|---|---|
| `RESEND_WEBHOOK_SECRET` | Secreto de firma del webhook de Resend. Sin él no hay seguimiento de correos. La pega Karla con `set`. |
| `CRM_SINCRONIZACION` | `apagado` detiene la sincronización de cada hora. Vacía, corre. |
| `RESEND_API_KEY`, `FROM_EMAIL` | Envío (ya existentes). |

## 15. Verificación

`api/tests/crm-contactos.test.js` prueba, con PostgreSQL real (PGlite):

- La clasificación de profesiones.
- La precedencia de públicos y los perfiles.
- El libro de permisos y el levantamiento de bajas.
- La firma Svix: válida, alterada, vencida o con otra clave.
- Que la sincronización sea idempotente.
- Que no se copien datos de salud.
- Que las tablas de solo inserción rechacen cambios.
- Correcciones con motivo y bitácora; bajas con borrado.
- Eventos repetidos, rebotes y quejas.
- Las estadísticas por campaña, los filtros, la audiencia y el CSV sin fórmulas.
- La ruta HTTP del webhook.
- El acceso solo para administración.

Comando: `npx vitest run --config vitest.api.config.js api/tests/crm-contactos.test.js`.

## 16. Limitaciones conocidas

- Los envíos anteriores a esta versión no tienen `resend_id`: sus métricas no se pueden reconstruir.
- La apertura de correos es aproximada (sección 10.3).
- El permiso de los grupos de apoyo es por tema y el CRM no guarda el tema (sección 8, punto 5).
- Las compras no asignan marca, porque el producto no se clasifica por marca.
- Feliz Sin Tiroides y Contigo tienen sus propios registros de autorización. El CRM los lee, pero una baja registrada aquí no cambia esos registros: los bloquea por `correos_bajas`.

## 17. Control de cambios

| Versión | Fecha | Cambio | Elaboró | Aprobó |
|---|---|---|---|---|
| 1.0 | 2026-12-07 | Emisión inicial: fichas, libro de permisos, supresiones, eventos de Resend, panel y exportación. | Claude | Pendiente |
