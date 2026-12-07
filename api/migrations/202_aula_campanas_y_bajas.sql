-- ============================================================
--  202_aula_campanas_y_bajas.sql — Bajas reales de los correos
--  comerciales y detalle de cada envío de campaña
--
--  Hasta hoy, «Dejar de recibirlos» llevaba a /contacto?asunto=baja y
--  alguien tenía que procesar la baja a mano. Para una campaña a cientos
--  de personas eso no basta: la Ley 1581 de 2012 (art. 8, lit. e) pide
--  que la persona pueda revocar su autorización, y esa revocación se
--  respeta de inmediato.
--
--   · correos_bajas: una fila por correo que pidió no recibir más
--     correos comerciales (campañas y novedades). La crea el enlace de
--     baja de cada correo (lib/aula/bajas.js). Si la persona vuelve a
--     autorizar novedades en un formulario después de esa fecha, la
--     nueva autorización vale.
--   · embudo_correos.detalle: el segmento y el curso recomendado de cada
--     envío de campaña, para medir qué segmento compra. Sin datos
--     personales adicionales.
-- ============================================================

CREATE TABLE IF NOT EXISTS correos_bajas (
  correo      TEXT PRIMARY KEY CHECK (correo = lower(correo) AND length(correo) > 3),
  -- enlace (página de confirmación) o un-clic (List-Unsubscribe del cliente de correo)
  origen      TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE embudo_correos ADD COLUMN IF NOT EXISTS detalle TEXT;

CREATE INDEX IF NOT EXISTS embudo_correos_plantilla_idx ON embudo_correos (plantilla, clave);

COMMENT ON TABLE correos_bajas IS
  'Correos que pidieron no recibir más correos comerciales de Edvanta (Ley 1581 de 2012, revocación).';
