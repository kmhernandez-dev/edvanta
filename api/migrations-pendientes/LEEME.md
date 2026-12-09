# Migraciones pendientes de decisión

Lo que está en esta carpeta **no se ejecuta**: la API solo aplica `api/migrations/*.sql`.

## 202_formato_unico_de_clases.sql

Devuelve a cada clase los textos que se retiraron al insertar la experiencia interactiva (entre ellos «La clase en texto» y las referencias de Farmacoterapia) y deja el mismo orden de bloques en todas. Toca unas 1.696 clases de 61 cursos y republica los cursos publicados.

Queda apartada (9-dic-2026) por dos razones:

- solo se probó sobre una base armada con las migraciones del repositorio, no contra producción;
- después se reescribieron a mano siete cursos (migraciones 196 a 201); el texto antiguo que volvería puede no coincidir con lo corregido ahí.

Para aplicarla, con el sí de Karla: revisarla contra esos siete cursos (o excluirlos), moverla a `api/migrations/` con el siguiente número libre y desplegar. La prueba `api/tests/formato-unico-de-clases.test.js` la ejecuta desde esta carpeta.
