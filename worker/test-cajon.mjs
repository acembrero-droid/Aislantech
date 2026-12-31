// Prueba de los pedidos de cajón túnel en el Worker: el servidor recalcula cada línea con el mismo código que la web
// (presupuestador-cajon/fuente/src/precio.js, empaquetado en cajon-precio.mjs), formulario Redsys, notificación y emails.
// Uso: node worker/test-cajon.mjs   (antes: node worker/cajon/empaquetar.mjs si cambió el cálculo)
import assert from 'node:assert/strict';
import { createCipheriv, createHmac, randomBytes } from 'node:crypto';

const W = (await import(new URL('./worker.js', import.meta.url))).default;
const C = await import(new URL('./cajon-precio.mjs', import.meta.url));
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const log = console.log; console.log = () => {}; console.error = () => {};
ok(typeof globalThis.window === 'undefined', 'el cálculo empaquetado no deja «window» en el Worker');

const kv = new Map(), r2 = new Map(), mails = [];
const env = {
  ORDERS: { get: async (k) => kv.get(k) ?? null, put: async (k, v) => kv.set(k, v), delete: async (k) => kv.delete(k) },
  BUCKET: {
    put: async (k, v, o) => r2.set(k, { buf: Buffer.from(v instanceof ArrayBuffer ? new Uint8Array(v) : v), httpMetadata: o?.httpMetadata }),
    get: async (k) => { const o = r2.get(k); return o ? { arrayBuffer: async () => o.buf, httpMetadata: o.httpMetadata, body: o.buf, size: o.buf.byteLength } : null; },
    delete: async (k) => r2.delete(k),
  },
  ADMIN_PASSWORD: 'clave-de-prueba-123',
  REDSYS_MERCHANT_CODE: '999008881', REDSYS_SECRET_KEY: randomBytes(24).toString('base64'), REDSYS_TERMINAL: '1',
  WORKER_URL: 'pagos.aislantech.es', FRONTEND_URL: 'https://www.aislantech.es', EMAIL_TO: 'taller@example.com', RESEND_API_KEY: 're_test',
};
globalThis.fetch = async (url, o) => {
  if (String(url).includes('api.resend.com')) { mails.push(JSON.parse(o.body)); return new Response('{}', { status: 200 }); }
  return new Response('pdf', { status: 200 });
};
const call = async (path, init = {}) => W.fetch(new Request('https://pagos.aislantech.es' + path, { ...init, headers: { Origin: 'https://aislantech.es', 'CF-Connecting-IP': '1.2.3.4', ...(init.headers || {}) } }), env);


// 1) Panel: mínimo para el envío gratuito a la provincia de Barcelona
const panel = await (await call('/api/precios-cajon')).json();
ok(panel.envioBarcelonaMinimo === 2000 && (await (await call('/admin/cajon')).text()).includes('Envío gratuito a la provincia de Barcelona'), 'panel /admin/cajon con el mínimo del envío gratuito (2.000 €)');
const tar = C.tarifaCajon(panel);

// 2) Pedido: dos líneas (catálogo + personalizada con recrecido y premarco subido)
const base = { ancho: 1000, alto: 1200, apoyoIzq: 80, apoyoDer: 80, personalizada: false, P: 250, L: 45, H: 230, testero: 15, material: 'eps_g', cantidad: 25, lamina: 0, premarco: '', recSup: 0, recInt: 0, recExt: 0, referencia: 'Salón' };
const l2 = { ...base, cantidad: 1, recSup: 30, lamina: 4, premarco: 'cor1710', L: 65, referencia: 'Dormitorio' };
const a = C.lineaCajon(base, tar), b = C.lineaCajon(l2, tar);
ok(!a.error && !b.error && a.base === Math.round(a.unidad * 25 * 100) / 100 && a.base + b.base >= 2000, `líneas calculadas (${a.base + b.base} € ≥ 2.000 €)`);
function pedido({ entrega = 'barcelona', lineas = [base, l2], bases = [a.base, b.base], total, premarcos, cp = '08001' } = {}) {
  const t = C.totalesPedido(bases, tar, entrega);
  const fd = new FormData();
  fd.append('items', JSON.stringify(lineas.map((cfg, i) => ({ cfg, base: bases[i] }))));
  if (premarcos) fd.append('premarcos', premarcos);
  fd.append('cliente', JSON.stringify({ nombre: 'Cliente', email: 'c@example.com', telefono: '600000000', direccion: entrega === 'taller' ? '' : `Calle 1, ${cp}`, codigoPostal: entrega === 'taller' ? '' : cp, aceptaCondiciones: true, versionCondiciones: '2026-12b', fechaAceptacion: new Date().toISOString() }));
  fd.append('entrega', entrega);
  fd.append('total', String(total ?? t.total));
  return { fd, t };
}
const { fd, t } = pedido();
ok(t.portes === 0 && t.base === Math.round((a.base + b.base) * 100) / 100, 'totales: envío gratuito a Barcelona, sin portes');
let r = await call('/api/order-cajon', { method: 'POST', body: fd });
const html = await r.text();
ok(r.status === 200 && html.includes('Ds_MerchantParameters'), 'pedido aceptado → formulario Redsys');
const mp = JSON.parse(Buffer.from(html.match(/name="Ds_MerchantParameters" value="([^"]+)"/)[1], 'base64').toString());
ok(mp.Ds_Merchant_Amount === String(Math.round(t.total * 100)), `importe = total de la web (${t.total} €)`);
const orderId = mp.Ds_Merchant_Order, ord = JSON.parse(kv.get(orderId));
ok(ord.tipo === 'cajon' && ord.items.length === 2 && ord.items[1].detalle.includes('premarco cor1710') && ord.items[1].detalle.includes('lámina acústica 4 mm'), 'pedido guardado con el detalle de cada línea');
ok(ord.fileNames.length === 2 && r2.has(`pendientes/${orderId}/${ord.fileNames[0]}`) && r2.get(`pendientes/${orderId}/${ord.fileNames[0]}`).buf.toString('latin1').includes('ENTITIES'), 'DXF de la sección de cada línea generado en el servidor');

// 3) Rechazos
const st = async (o) => (await call('/api/order-cajon', { method: 'POST', body: pedido(o).fd })).status;
ok(await st({ bases: [a.base - 50, b.base] }) === 409, 'importe de línea manipulado → 409');
ok(await st({ total: 1 }) === 409, 'total manipulado → 409');
ok(await st({ lineas: [{ ...base, ancho: 99 }], bases: [a.base] }) === 422, 'medidas fuera de límites → 422');
ok(await st({ lineas: [{ ...base, cantidad: 1.5 }], bases: [a.base] }) === 422, 'cantidad no entera → 422');
{ const e = await import('./cajon/entrada.mjs'), c = e.limpiarCfg({ ...base, marco: 'propio', inercia: '23.7', inerciaMat: 'aluminio' }); ok(c.marco === 'propio' && c.inercia === 23.7 && c.inerciaMat === 'aluminio', 'la inercia del marco llega al servidor'); }
{ const alta = { ...base, recSup: 60, nCartelas: 2 }, x = C.lineaCajon(alta, tar), sin = C.lineaCajon({ ...alta, nCartelas: 0 }, tar);
  ok(Math.abs(x.base - sin.base - 50 * 39.7) < 0.011, `cartelas altas: 50 × 39,70 = ${(x.base - sin.base).toFixed(2)} €`);
  ok(await st({ lineas: [alta], bases: [x.base] }) === 200 && await st({ lineas: [alta], bases: [Math.round((sin.base + 50 * 34.5) * 100) / 100] }) !== 200, 'pedido con cartelas altas: a 39,70 € se acepta, a 34,50 € se rechaza'); }
ok(await st({ lineas: [{ ...base, premarco: 'dxf_abc' }], bases: [a.base] }) === 422, 'premarco subido sin su perfil → 422');
ok(await st({ entrega: 'envio2m' }) === 400 && await st({ entrega: 'envio' }) === 400, 'entrega no válida (también la antigua «envio» peninsular) → 400');
ok(await st({ entrega: 'taller' }) === 200, 'recogida en taller (sin portes)');
ok(await st({ cp: '28001' }) === 400 && await st({ cp: '17001' }) === 400, 'envío gratuito fuera de la provincia de Barcelona → 400');
ok(await st({ lineas: [l2], bases: [b.base] }) === 400 && await st({ lineas: [l2], bases: [b.base], entrega: 'taller' }) === 200, `envío gratuito por debajo de 2.000 € (${b.base} €) → 400; en taller sí`);
ok(await st({ entrega: 'consultar' }) === 400, 'transporte a consultar: no se paga online → 400');
const gf = { ...base, personalizada: true, grande: true, P: 340, H: 340, cantidad: 1 }, g = C.lineaCajon(gf, tar);
ok(!g.error && g.sec.grande && await st({ lineas: [gf], bases: [g.base], entrega: 'taller' }) === 200, `gran formato 340 × 340 aceptado por el servidor (${g.base} €)`);
ok(C.lineaCajon({ ...gf, grande: false }, tar).error, 'la misma medida sin gran formato se rechaza (máx. 280)');
ok(await st({ premarcos: 'x'.repeat(210 * 1024) }) === 413, 'perfiles de premarco demasiado grandes → 413');

// 4) Notificación firmada → pagado y emails
const deriv = (oid) => {
  const kk = Buffer.alloc(16); Buffer.from(oid).copy(kk);
  const c = createCipheriv('des-ede3-cbc', Buffer.from(env.REDSYS_SECRET_KEY, 'base64'), Buffer.alloc(8, 0)); c.setAutoPadding(false);
  return Buffer.concat([c.update(kk), c.final()]);
};
const params = { Ds_Order: orderId, Ds_Response: '0000', Ds_Amount: String(Math.round(t.total * 100)), Ds_AuthorisationCode: '123456' };
const b64 = Buffer.from(JSON.stringify(params)).toString('base64');
const nf = new FormData(); nf.append('Ds_MerchantParameters', b64); nf.append('Ds_Signature', createHmac('sha256', deriv(orderId)).update(b64).digest('base64'));
await call('/api/notify', { method: 'POST', body: nf });
const pagado = JSON.parse(kv.get(orderId));
ok(pagado.status === 'paid' && r2.has(`pedidos/${orderId}/${ord.fileNames[0]}`), 'pagado y DXF en pedidos/');
const interno = mails.find((m) => m.subject.includes('CAJÓN TÚNEL')), cliente = mails.find((m) => m.to[0] === 'c@example.com');
ok(interno && interno.attachments.length === 2 && interno.html.includes('Dormitorio'), 'email interno con los DXF');
ok(cliente && cliente.html.includes('Cajones túnel') && !cliente.html.includes('Preparación de pedido') && cliente.html.includes('Portes (envío gratuito, provincia de Barcelona)') && cliente.html.includes('Envío gratuito a la provincia de Barcelona') && cliente.html.includes('Plazo de entrega: 2 semanas desde la confirmación del pago') && !cliente.html.includes('material en stock'), 'email al cliente');

console.log = log;
console.log(`✔ ${n} comprobaciones de cajón correctas`);
