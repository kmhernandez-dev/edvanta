-- ============================================================
-- 204 · CRM: listas importadas y confirmación del permiso
--
-- Documento controlado: docs/crm/CRM-CONTACTOS-Y-CORREOS.md (EDV-CRM-001).
-- Código: api/lib/aula/crm-importaciones.js, api/lib/aula/permiso-novedades.js
-- y api/lib/aula/campana-ruta-gratuita.js.
--
--  crm_importaciones          cada lista que administración carga al CRM:
--                             archivo, huella SHA-256 (la misma lista no
--                             entra dos veces), cómo se recogieron los datos,
--                             conteos y quién la cargó. Solo inserción.
--  crm_contactos_importados   cada persona de una lista, con lo que contó al
--                             registrarse y cuándo. Nunca se borra la fila: si
--                             la persona pide borrar sus datos, se vacían y
--                             queda el correo, para respetar su supresión.
--
-- UNA LISTA IMPORTADA NO DA PERMISO DE CORREO COMERCIAL. El permiso entra al
-- libro solo cuando la persona lo confirma con el botón del correo (fuente
-- «confirmacion»), con su evidencia: texto aceptado, versión, IP y
-- navegador (Ley 1581 de 2012, art. 9; Decreto 1377 de 2013, art. 8).
-- ============================================================

-- ── El libro admite la confirmación por correo, con evidencia ──
-- Los CHECK de la 203 se escribieron junto a la columna y su nombre lo puso
-- PostgreSQL: se buscan por su definición, como en la 064.
DO $$
DECLARE
  c RECORD;
BEGIN
  FOR c IN
    SELECT conname FROM pg_constraint
     WHERE conrelid = 'crm_consentimientos'::regclass AND contype = 'c'
       AND pg_get_constraintdef(oid) ILIKE '%(fuente = ANY%'
  LOOP
    EXECUTE format('ALTER TABLE crm_consentimientos DROP CONSTRAINT %I', c.conname);
  END LOOP;
END $$;

ALTER TABLE crm_consentimientos
  ADD CONSTRAINT crm_consentimientos_fuente_check CHECK (fuente IN (
    'solicitudes', 'comunidad_inscripciones', 'leads', 'contigo_alto_costo',
    'contigo_alto_costo_autorizaciones', 'correos_bajas', 'resend', 'administracion', 'confirmacion'));

-- Cómo se dio el permiso: { texto, version, ip, agente }. Solo la llenan las
-- confirmaciones; las demás fuentes ya guardan su prueba en su propia tabla.
ALTER TABLE crm_consentimientos ADD COLUMN IF NOT EXISTS evidencia JSONB;
ALTER TABLE crm_consentimientos DROP CONSTRAINT IF EXISTS crm_consentimientos_evidencia_check;
ALTER TABLE crm_consentimientos
  ADD CONSTRAINT crm_consentimientos_evidencia_check
  CHECK (evidencia IS NULL OR (jsonb_typeof(evidencia) = 'object' AND pg_column_size(evidencia) <= 4000));

-- ── Las fichas pueden venir de una lista importada ───────────
DO $$
DECLARE
  c RECORD;
BEGIN
  FOR c IN
    SELECT conname FROM pg_constraint
     WHERE conrelid = 'crm_contactos'::regclass AND contype = 'c'
       AND pg_get_constraintdef(oid) ILIKE '%(fuentes <@%'
  LOOP
    EXECUTE format('ALTER TABLE crm_contactos DROP CONSTRAINT %I', c.conname);
  END LOOP;
END $$;

ALTER TABLE crm_contactos
  ADD CONSTRAINT crm_contactos_fuentes_check
  CHECK (fuentes <@ ARRAY['solicitudes', 'aula', 'comunidades', 'contigo', 'leads', 'ventas_guias', 'orders', 'importados']::text[]);

-- ── Cada lista cargada ───────────────────────────────────────
CREATE TABLE IF NOT EXISTS crm_importaciones (
  id              BIGSERIAL PRIMARY KEY,
  archivo         TEXT NOT NULL CHECK (char_length(archivo) BETWEEN 1 AND 200),
  -- SHA-256 del contenido del archivo: prueba de qué se cargó.
  huella          TEXT NOT NULL UNIQUE CHECK (huella ~ '^[0-9a-f]{64}$'),
  -- Cómo se recogieron los datos (formulario, evento, fecha): lo escribe
  -- quien carga la lista y es parte de la prueba de su origen.
  origen          TEXT NOT NULL CHECK (char_length(origen) BETWEEN 10 AND 500),
  filas           INTEGER NOT NULL CHECK (filas >= 0),
  importados      INTEGER NOT NULL CHECK (importados >= 0),
  -- Filas que no entraron, por motivo: { "correo_invalido": 2, … }.
  omitidos        JSONB NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(omitidos) = 'object'),
  registrado_por  TEXT NOT NULL CHECK (registrado_por = 'sistema' OR registrado_por ~ '^admin:[0-9]+$'),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Cada persona de una lista ────────────────────────────────
CREATE TABLE IF NOT EXISTS crm_contactos_importados (
  id                 BIGSERIAL PRIMARY KEY,
  importacion_id     BIGINT NOT NULL REFERENCES crm_importaciones (id),
  correo             TEXT NOT NULL
                       CHECK (correo = lower(btrim(correo))
                              AND char_length(correo) <= 254
                              AND correo ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  nombre             TEXT CHECK (nombre IS NULL OR char_length(nombre) <= 200),
  pais               TEXT CHECK (pais IS NULL OR char_length(pais) <= 80),
  ciudad             TEXT CHECK (ciudad IS NULL OR char_length(ciudad) <= 80),
  -- Lo que la persona escribió al registrarse.
  perfil             TEXT CHECK (perfil IS NULL OR char_length(perfil) <= 200),
  intereses          TEXT CHECK (intereses IS NULL OR char_length(intereses) <= 500),
  -- Lo que dice la lista: su segmento y de dónde llegó la persona.
  segmento           TEXT CHECK (segmento IS NULL OR char_length(segmento) <= 120),
  fuente             TEXT CHECK (fuente IS NULL OR char_length(fuente) <= 120),
  -- Cuándo se registró la persona (no cuándo se cargó la lista).
  registrado_el      TIMESTAMPTZ,
  datos_borrados_el  TIMESTAMPTZ,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT crm_contactos_importados_unico UNIQUE (importacion_id, correo)
);

CREATE INDEX IF NOT EXISTS crm_contactos_importados_correo_idx ON crm_contactos_importados (correo);

-- ── Solo inserción (importaciones) y solo borrado de datos (personas) ──
-- aula_forbid_update() viene de 029_aula_schema.sql.
DROP TRIGGER IF EXISTS crm_importaciones_solo_insercion ON crm_importaciones;
CREATE TRIGGER crm_importaciones_solo_insercion BEFORE UPDATE OR DELETE ON crm_importaciones
  FOR EACH ROW EXECUTE FUNCTION aula_forbid_update();
DROP TRIGGER IF EXISTS crm_importaciones_sin_vaciar ON crm_importaciones;
CREATE TRIGGER crm_importaciones_sin_vaciar BEFORE TRUNCATE ON crm_importaciones
  FOR EACH STATEMENT EXECUTE FUNCTION aula_forbid_update();

-- Una persona importada solo cambia para borrar sus datos: todo lo personal
-- queda vacío, con la fecha del borrado, y una sola vez.
CREATE OR REPLACE FUNCTION crm_contactos_importados_solo_borrado() RETURNS trigger AS $$
BEGIN
  IF TG_OP = 'DELETE' THEN
    RAISE EXCEPTION 'crm_contactos_importados no admite borrar filas: se borran los datos de la persona';
  END IF;
  IF NEW.id IS DISTINCT FROM OLD.id
     OR NEW.importacion_id IS DISTINCT FROM OLD.importacion_id
     OR NEW.correo IS DISTINCT FROM OLD.correo
     OR NEW.created_at IS DISTINCT FROM OLD.created_at
     OR OLD.datos_borrados_el IS NOT NULL
     OR NEW.datos_borrados_el IS NULL
     OR NEW.nombre IS NOT NULL OR NEW.pais IS NOT NULL OR NEW.ciudad IS NOT NULL
     OR NEW.perfil IS NOT NULL OR NEW.intereses IS NOT NULL OR NEW.segmento IS NOT NULL
     OR NEW.fuente IS NOT NULL OR NEW.registrado_el IS NOT NULL THEN
    RAISE EXCEPTION 'crm_contactos_importados solo admite borrar los datos de una persona';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS crm_contactos_importados_solo_borrado ON crm_contactos_importados;
CREATE TRIGGER crm_contactos_importados_solo_borrado BEFORE UPDATE OR DELETE ON crm_contactos_importados
  FOR EACH ROW EXECUTE FUNCTION crm_contactos_importados_solo_borrado();
DROP TRIGGER IF EXISTS crm_contactos_importados_sin_vaciar ON crm_contactos_importados;
CREATE TRIGGER crm_contactos_importados_sin_vaciar BEFORE TRUNCATE ON crm_contactos_importados
  FOR EACH STATEMENT EXECUTE FUNCTION aula_forbid_update();
