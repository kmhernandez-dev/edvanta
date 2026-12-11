-- ============================================================
-- 203 · CRM de contactos y seguimiento de correos
--
-- Documento controlado: docs/crm/CRM-CONTACTOS-Y-CORREOS.md (EDV-CRM-001).
-- Código: api/lib/aula/crm-contactos.js y api/lib/aula/correo-eventos.js.
--
--  crm_contactos         una ficha por correo, consolidada de todas las
--                        fuentes (formularios, aula, grupos de apoyo,
--                        Contigo, Feliz Sin Tiroides, compras). La
--                        sincronización recalcula las columnas de origen;
--                        lo que corrige administración va en *_manual,
--                        etiquetas y notas, que la sincronización no toca.
--  crm_consentimientos   libro de permisos de correo comercial por marca:
--                        quién, qué marca, otorga o revoca, de qué
--                        registro sale y cuándo. Solo inserción.
--  crm_correo_eventos    lo que Resend avisa de cada correo: enviado,
--                        entregado, abierto, clic, rebote, queja…
--                        Solo inserción.
--  crm_sincronizaciones  cada vuelta de la sincronización, con sus conteos.
--                        Solo inserción.
--
-- Sin datos de salud: «paciente» o «cuidador» es el público, nunca la
-- condición, el medicamento ni el grupo de apoyo (Ley 1581 de 2012, art. 5).
-- ============================================================

CREATE TABLE IF NOT EXISTS crm_contactos (
  id                   BIGSERIAL PRIMARY KEY,
  codigo               TEXT UNIQUE,
  correo               TEXT NOT NULL UNIQUE
                         CHECK (correo = lower(btrim(correo))
                                AND char_length(correo) <= 254
                                AND correo ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  nombre               TEXT CHECK (nombre IS NULL OR char_length(nombre) <= 200),
  pais                 TEXT CHECK (pais IS NULL OR char_length(pais) <= 80),
  ciudad               TEXT CHECK (ciudad IS NULL OR char_length(ciudad) <= 80),

  -- Lo calcula la sincronización a partir de las fuentes.
  publico              TEXT NOT NULL DEFAULT 'sin_clasificar'
                         CHECK (publico IN ('profesional', 'estudiante', 'institucion', 'paciente', 'cuidador', 'sin_clasificar')),
  publico_fuente       TEXT CHECK (publico_fuente IS NULL OR char_length(publico_fuente) <= 200),
  perfiles             TEXT[] NOT NULL DEFAULT '{}'
                         CHECK (perfiles <@ ARRAY['profesional', 'estudiante', 'institucion', 'paciente', 'cuidador']::text[]),
  profesion            TEXT NOT NULL DEFAULT 'sin_dato'
                         CHECK (profesion IN ('quimico_farmaceutico', 'regente', 'auxiliar_farmacia', 'medico', 'enfermeria',
                                              'bacteriologia', 'nutricion', 'odontologia', 'psicologia', 'fisioterapia',
                                              'otro_salud', 'docente', 'otro', 'sin_dato')),
  areas                TEXT[] NOT NULL DEFAULT '{}',
  marcas               TEXT[] NOT NULL DEFAULT '{}'
                         CHECK (marcas <@ ARRAY['edvanta', 'feliz-sin-tiroides', 'contigo']::text[]),
  fuentes              TEXT[] NOT NULL DEFAULT '{}'
                         CHECK (fuentes <@ ARRAY['solicitudes', 'aula', 'comunidades', 'contigo', 'leads', 'ventas_guias', 'orders']::text[]),
  cuenta_aula          BOOLEAN NOT NULL DEFAULT FALSE,
  equipo               BOOLEAN NOT NULL DEFAULT FALSE,
  cursos_inscritos     INTEGER NOT NULL DEFAULT 0 CHECK (cursos_inscritos >= 0),
  compras              INTEGER NOT NULL DEFAULT 0 CHECK (compras >= 0),
  ultima_compra_el     TIMESTAMPTZ,
  -- Marcas con permiso de correo comercial vigente (sale del libro).
  novedades            TEXT[] NOT NULL DEFAULT '{}'
                         CHECK (novedades <@ ARRAY['edvanta', 'feliz-sin-tiroides', 'contigo']::text[]),
  permiso_el           TIMESTAMPTZ,
  suprimido            TEXT CHECK (suprimido IS NULL OR suprimido IN ('baja', 'rebote', 'queja', 'solicitud')),
  suprimido_el         TIMESTAMPTZ,
  primera_vez_el       TIMESTAMPTZ,
  ultima_actividad_el  TIMESTAMPTZ,
  ultimo_envio_el      TIMESTAMPTZ,
  ultima_apertura_el   TIMESTAMPTZ,
  ultimo_clic_el       TIMESTAMPTZ,

  -- Lo escribe administración, con motivo en aula_audit_log.
  publico_manual       TEXT CHECK (publico_manual IS NULL OR publico_manual IN ('profesional', 'estudiante', 'institucion', 'paciente', 'cuidador')),
  profesion_manual     TEXT CHECK (profesion_manual IS NULL OR profesion_manual IN (
                                     'quimico_farmaceutico', 'regente', 'auxiliar_farmacia', 'medico', 'enfermeria',
                                     'bacteriologia', 'nutricion', 'odontologia', 'psicologia', 'fisioterapia',
                                     'otro_salud', 'docente', 'otro')),
  etiquetas            TEXT[] NOT NULL DEFAULT '{}' CHECK (cardinality(etiquetas) <= 20),
  notas                TEXT CHECK (notas IS NULL OR char_length(notas) <= 2000),
  -- La persona pidió borrar sus datos: queda solo el correo y la supresión.
  datos_borrados_el    TIMESTAMPTZ,

  created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Lo efectivo: lo corregido a mano manda sobre lo calculado.
  publico_efectivo     TEXT GENERATED ALWAYS AS (COALESCE(publico_manual, publico)) STORED,
  profesion_efectiva   TEXT GENERATED ALWAYS AS (COALESCE(profesion_manual, profesion)) STORED,
  perfiles_efectivos   TEXT[] GENERATED ALWAYS AS (
                         CASE WHEN publico_manual IS NOT NULL THEN ARRAY[publico_manual]
                              WHEN cardinality(perfiles) = 0 THEN ARRAY['sin_clasificar']::text[]
                              ELSE perfiles END) STORED,
  -- Apto para correo comercial: con permiso vigente, sin supresión y fuera del equipo.
  apto                 BOOLEAN GENERATED ALWAYS AS (suprimido IS NULL AND NOT equipo AND cardinality(novedades) > 0) STORED,

  CONSTRAINT crm_contactos_supresion_completa CHECK ((suprimido IS NULL) = (suprimido_el IS NULL))
);

-- Código legible y estable: EDV-C-000001. Solo se asigna al insertar.
CREATE SEQUENCE IF NOT EXISTS crm_contactos_codigo_seq;

CREATE OR REPLACE FUNCTION crm_contactos_codigo() RETURNS trigger AS $$
BEGIN
  IF NEW.codigo IS NULL THEN
    NEW.codigo := 'EDV-C-' || lpad(nextval('crm_contactos_codigo_seq')::text, 6, '0');
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS crm_contactos_codigo ON crm_contactos;
CREATE TRIGGER crm_contactos_codigo BEFORE INSERT ON crm_contactos
  FOR EACH ROW EXECUTE FUNCTION crm_contactos_codigo();

CREATE INDEX IF NOT EXISTS crm_contactos_publico_idx ON crm_contactos (publico_efectivo);
CREATE INDEX IF NOT EXISTS crm_contactos_profesion_idx ON crm_contactos (profesion_efectiva);
CREATE INDEX IF NOT EXISTS crm_contactos_actividad_idx ON crm_contactos (ultima_actividad_el DESC NULLS LAST);
CREATE INDEX IF NOT EXISTS crm_contactos_aptos_idx ON crm_contactos (id) WHERE apto;
CREATE INDEX IF NOT EXISTS crm_contactos_perfiles_idx ON crm_contactos USING gin (perfiles_efectivos);
CREATE INDEX IF NOT EXISTS crm_contactos_novedades_idx ON crm_contactos USING gin (novedades);
CREATE INDEX IF NOT EXISTS crm_contactos_marcas_idx ON crm_contactos USING gin (marcas);
CREATE INDEX IF NOT EXISTS crm_contactos_etiquetas_idx ON crm_contactos USING gin (etiquetas);

-- ── Libro de permisos ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS crm_consentimientos (
  id              BIGSERIAL PRIMARY KEY,
  correo          TEXT NOT NULL CHECK (correo = lower(btrim(correo)) AND correo LIKE '%_@_%'),
  marca           TEXT NOT NULL CHECK (marca IN ('edvanta', 'feliz-sin-tiroides', 'contigo', 'todas')),
  accion          TEXT NOT NULL CHECK (accion IN ('otorga', 'revoca')),
  -- De dónde sale: la tabla de origen y el id de su registro.
  fuente          TEXT NOT NULL CHECK (fuente IN (
                    'solicitudes', 'comunidad_inscripciones', 'leads', 'contigo_alto_costo',
                    'contigo_alto_costo_autorizaciones', 'correos_bajas', 'resend', 'administracion')),
  fuente_id       TEXT NOT NULL CHECK (char_length(fuente_id) BETWEEN 1 AND 300),
  ocurrido_el     TIMESTAMPTZ NOT NULL,
  registrado_el   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  registrado_por  TEXT NOT NULL DEFAULT 'sistema' CHECK (registrado_por = 'sistema' OR registrado_por ~ '^admin:[0-9]+$'),
  detalle         TEXT CHECK (detalle IS NULL OR char_length(detalle) <= 300),
  -- Un permiso se da por marca; «todas» solo sirve para revocar.
  CONSTRAINT crm_consentimientos_todas_revoca CHECK (marca <> 'todas' OR accion = 'revoca'),
  CONSTRAINT crm_consentimientos_unico UNIQUE (fuente, fuente_id, marca, accion)
);

CREATE INDEX IF NOT EXISTS crm_consentimientos_correo_idx ON crm_consentimientos (correo, ocurrido_el, id);

-- ── Eventos de cada correo (webhooks de Resend) ──────────────
CREATE TABLE IF NOT EXISTS crm_correo_eventos (
  id             BIGSERIAL PRIMARY KEY,
  evento_id      TEXT NOT NULL CHECK (char_length(evento_id) BETWEEN 1 AND 200),   -- svix-id
  tipo           TEXT NOT NULL CHECK (tipo IN ('enviado', 'entregado', 'demorado', 'abierto', 'clic',
                                               'rebote', 'queja', 'fallido', 'suprimido')),
  resend_id      TEXT,
  correo         TEXT NOT NULL CHECK (correo = lower(btrim(correo))),
  asunto         TEXT CHECK (asunto IS NULL OR char_length(asunto) <= 300),
  enlace         TEXT CHECK (enlace IS NULL OR char_length(enlace) <= 500),
  campana        TEXT CHECK (campana IS NULL OR char_length(campana) <= 120),
  detalle        JSONB NOT NULL DEFAULT '{}'::jsonb,
  -- SHA-256 del cuerpo recibido: prueba de qué aviso produjo la fila.
  huella         TEXT NOT NULL CHECK (huella ~ '^[0-9a-f]{64}$'),
  ocurrido_el    TIMESTAMPTZ NOT NULL,
  registrado_el  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT crm_correo_eventos_unico UNIQUE (evento_id, correo)
);

CREATE INDEX IF NOT EXISTS crm_correo_eventos_correo_idx ON crm_correo_eventos (correo, ocurrido_el DESC);
CREATE INDEX IF NOT EXISTS crm_correo_eventos_resend_idx ON crm_correo_eventos (resend_id) WHERE resend_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS crm_correo_eventos_tipo_idx ON crm_correo_eventos (tipo, ocurrido_el DESC);

-- ── Vueltas de la sincronización ─────────────────────────────
CREATE TABLE IF NOT EXISTS crm_sincronizaciones (
  id               BIGSERIAL PRIMARY KEY,
  origen           TEXT NOT NULL CHECK (origen IN ('programada', 'manual')),
  actor_id         BIGINT,
  inicio_el        TIMESTAMPTZ NOT NULL,
  fin_el           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  contactos        INTEGER NOT NULL CHECK (contactos >= 0),
  nuevos           INTEGER NOT NULL CHECK (nuevos >= 0),
  actualizados     INTEGER NOT NULL CHECK (actualizados >= 0),
  permisos_nuevos  INTEGER NOT NULL CHECK (permisos_nuevos >= 0),
  aptos            INTEGER NOT NULL CHECK (aptos >= 0)
);

CREATE INDEX IF NOT EXISTS crm_sincronizaciones_fin_idx ON crm_sincronizaciones (fin_el DESC);

-- ── Solo inserción: ni cambios, ni borrados, ni vaciado ──────
-- aula_forbid_update() viene de 029_aula_schema.sql.
DROP TRIGGER IF EXISTS crm_consentimientos_solo_insercion ON crm_consentimientos;
CREATE TRIGGER crm_consentimientos_solo_insercion BEFORE UPDATE OR DELETE ON crm_consentimientos
  FOR EACH ROW EXECUTE FUNCTION aula_forbid_update();
DROP TRIGGER IF EXISTS crm_consentimientos_sin_vaciar ON crm_consentimientos;
CREATE TRIGGER crm_consentimientos_sin_vaciar BEFORE TRUNCATE ON crm_consentimientos
  FOR EACH STATEMENT EXECUTE FUNCTION aula_forbid_update();

DROP TRIGGER IF EXISTS crm_correo_eventos_solo_insercion ON crm_correo_eventos;
CREATE TRIGGER crm_correo_eventos_solo_insercion BEFORE UPDATE OR DELETE ON crm_correo_eventos
  FOR EACH ROW EXECUTE FUNCTION aula_forbid_update();
DROP TRIGGER IF EXISTS crm_correo_eventos_sin_vaciar ON crm_correo_eventos;
CREATE TRIGGER crm_correo_eventos_sin_vaciar BEFORE TRUNCATE ON crm_correo_eventos
  FOR EACH STATEMENT EXECUTE FUNCTION aula_forbid_update();

DROP TRIGGER IF EXISTS crm_sincronizaciones_solo_insercion ON crm_sincronizaciones;
CREATE TRIGGER crm_sincronizaciones_solo_insercion BEFORE UPDATE OR DELETE ON crm_sincronizaciones
  FOR EACH ROW EXECUTE FUNCTION aula_forbid_update();
DROP TRIGGER IF EXISTS crm_sincronizaciones_sin_vaciar ON crm_sincronizaciones;
CREATE TRIGGER crm_sincronizaciones_sin_vaciar BEFORE TRUNCATE ON crm_sincronizaciones
  FOR EACH STATEMENT EXECUTE FUNCTION aula_forbid_update();

-- ── Cada envío del embudo y de las campañas, con su id de Resend ──
-- Une el envío (plantilla, campaña) con sus eventos.
ALTER TABLE embudo_correos ADD COLUMN IF NOT EXISTS resend_id TEXT;
CREATE INDEX IF NOT EXISTS embudo_correos_resend_idx ON embudo_correos (resend_id) WHERE resend_id IS NOT NULL;
