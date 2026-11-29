import { describe, expect, it } from 'vitest';
import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  CATEGORIA_CURSO, DESCRIPTOR, firmaDelAviso, impuestosMP, itemMP, pagadorMP,
} from '../lib/mp-preferencia.js';

const RAIZ = join(__dirname, '..');

// 29-nov-2026: paso a producción, alineado con la documentación vigente de
// Checkout Pro (Preferences API, Colombia).
describe('preferencias y webhook de Mercado Pago', () => {
  it('cada ítem lleva los campos que mide la calidad de la integración', () => {
    const it1 = itemMP({ id: 'certificado-7', title: '  Curso   X ', categoria: CATEGORIA_CURSO, unit_price: 60000 });
    expect(it1).toEqual({
      id: 'certificado-7', title: 'Curso X', description: 'Curso X', category_id: 'learnings', quantity: 1, unit_price: 60000, currency_id: 'COP',
    });
    expect(itemMP({ id: 1, title: 'a'.repeat(400), categoria: 'virtual_goods', unit_price: 1 }).title).toHaveLength(250);
  });

  it('el comprador solo viaja con un correo válido', () => {
    expect(pagadorMP({ email: ' Ana@Correo.com ', nombre: 'Ana', apellido: 'Pérez' })).toEqual({ email: 'ana@correo.com', name: 'Ana', surname: 'Pérez' });
    expect(pagadorMP({ email: 'no-es-correo' })).toBeUndefined();
    expect(pagadorMP()).toBeUndefined();
  });

  it('el IVA solo se manda cuando Karla lo decide (MP_IVA_CERO)', () => {
    expect(impuestosMP({})).toBeUndefined();
    expect(impuestosMP({ MP_IVA_CERO: 'si' })).toEqual([{ type: 'IVA', value: 0 }]);
    expect(impuestosMP({ MP_IVA_CERO: 'no' })).toBeUndefined();
  });

  it('la firma x-signature se valida como dice la documentación', () => {
    const secret = 'clave-de-prueba';
    const ts = String(Math.floor(Date.now() / 1000));
    const manifest = `id:123456;request-id:req-1;ts:${ts};`;
    const v1 = createHmac('sha256', secret).update(manifest).digest('hex');
    const headers = { 'x-signature': `ts=${ts},v1=${v1}`, 'x-request-id': 'req-1' };
    expect(firmaDelAviso({ headers, dataId: '123456', secret })).toEqual({ valida: true });
    expect(firmaDelAviso({ headers, dataId: '999', secret }).valida).toBe(false);
    expect(firmaDelAviso({ headers, dataId: '123456', secret: 'otra' }).valida).toBe(false);
    // Sin clave configurada o sin firma (avisos IPN): no se decide aquí.
    expect(firmaDelAviso({ headers, dataId: '123456', secret: '' })).toBeNull();
    expect(firmaDelAviso({ headers: {}, dataId: '123456', secret })).toBeNull();
  });

  it('la tienda, el aula y el webhook usan estas reglas', () => {
    const tienda = readFileSync(join(RAIZ, 'routes', 'create-preference.js'), 'utf8');
    const aula = readFileSync(join(RAIZ, 'lib', 'aula', 'checkout.js'), 'utf8');
    const webhook = readFileSync(join(RAIZ, 'routes', 'mp-webhook.js'), 'utf8');
    expect(tienda).toMatch(/statement_descriptor: DESCRIPTOR/);
    expect(tienda).not.toMatch(/BIBLIOTECA KH/);
    expect(aula).toMatch(/categoria: CATEGORIA_CURSO/);
    expect(aula).toMatch(/payer: pagadorMP\(/);
    expect(webhook).toMatch(/firmaDelAviso\(/);
    expect(webhook).toMatch(/AbortSignal\.timeout\(10000\)/);
    expect(DESCRIPTOR.length).toBeLessThanOrEqual(13);
  });
});
