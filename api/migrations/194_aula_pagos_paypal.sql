-- ============================================================
--  194_aula_pagos_paypal.sql — Pagos del curso con PayPal (USD)
--
--  29-nov-2026: PayPal se suma a Mercado Pago (api/lib/paypal.js).
--  · source admite 'paypal'.
--  · provider_payment_id guarda el id de la captura de PayPal, que es
--    alfanumérico (payment_id es BIGINT, el de Mercado Pago).
--  · currency_id ya existía: 'USD' en los pagos de PayPal.
-- ============================================================

ALTER TABLE aula_certificate_payments DROP CONSTRAINT IF EXISTS aula_certificate_payments_source_check;
ALTER TABLE aula_certificate_payments
  ADD CONSTRAINT aula_certificate_payments_source_check CHECK (source IN ('mercadopago', 'admin', 'paypal'));

ALTER TABLE aula_certificate_payments ADD COLUMN IF NOT EXISTS provider_payment_id TEXT;
