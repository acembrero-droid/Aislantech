// Prueba del catálogo y los pedidos de fundas para premarco en el Worker: publicar (con contraseña), catálogo público,
// imágenes, precio recalculado, formulario Redsys, notificación, emails y retirar. KV, R2 y Resend simulados.
// Uso: node worker/test-fundas.mjs
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createCipheriv, createHmac, randomBytes } from 'node:crypto';

const W = (await import(new URL('./worker.js', import.meta.url))).default;
const P = await import(new URL('../fundas-premarco/js/precio.js', import.meta.url));
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const log = console.log; console.log = () => {}; console.error = () => {};

const bloque = (t) => t.slice(t.indexOf('// ===================== INICIO BLOQUE FUNDAS'), t.indexOf('// ===================== FIN BLOQUE FUNDAS'));
ok(bloque(await readFile(new URL('./worker.js', import.meta.url), 'utf8')) === bloque(await readFile(new URL('../fundas-premarco/js/precio.js', import.meta.url), 'utf8')), 'bloque de precio idéntico en web y Worker');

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

const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3]);
const funda = {
  ref: 'FP-1710-56', nombre: 'Funda COR-1710 · P 56 · e 20', descripcion: 'Funda de prueba', perfil: 'COR-1710', material: 'EPS grafitado EPS200',
  medidas: { volPieza: 0.0028, volRetal: 0.0018, corte: 0.32, areaSeccion: 1400, ancho: 56, alto: 38.4 },
  accesorios: { escuadraCm3: 9.1, fijacionCm3: 2.77 }, datos: [['Ψ con funda', '0,036 W/(m·K)']], fijacionesPorBarra: 4, config: { cfg: { perfil: 'cor1710', P: 56, e: 20, ladoCarp: 'T' }, muro: { muro: 'eq015', pylCapas: 1 }, perfil: null },
  termico: { ti: 20, te: 0, fRsiMin: 0.7, con: { psi: 0.051, fRsi: 0.726, tsiMin: 14.5, L2D: 0.235 }, sin: { psi: 0.133, fRsi: 0.425, tsiMin: 8.5, L2D: 0.318 }, reduccion: 0.62, Umuro: 0.544, muro: 'muro de 250 mm', metodo: 'Aislantherm v2', extra: '<script>' },
  co2: { perfil: 'COR-1710', aceroKgM: 1.2, epsKgM: 0.043, escuadraG: 10, fijacionG: 3.4, fijacionesPorM: 2 },
};
const publicar = (password, x = funda, imgs = [png, png]) => {
  const fd = new FormData();
  fd.append('password', password); fd.append('funda', JSON.stringify(x));
  imgs.forEach((b, i) => fd.append('imagen', new Blob([b]), `img${i}.png`));
  fd.append('dxf', new Blob(['0\nSECTION\n2\nENTITIES\n0\nENDSEC\n0\nEOF\n']), 'seccion.dxf');
  return call('/api/admin/fundas', { method: 'POST', body: fd });
};

// 1) Publicar
ok((await publicar('mala')).status === 403, 'contraseña incorrecta → 403');
ok((await publicar(env.ADMIN_PASSWORD, { ...funda, ref: 'mal ref!' })).status === 400, 'referencia no válida → 400');
ok((await publicar(env.ADMIN_PASSWORD, funda, [new Uint8Array([60, 115, 118, 103, 62])])).status === 400, 'imagen que no es PNG/JPEG (SVG) → 400');
let r = await publicar(env.ADMIN_PASSWORD);
let j = await r.json();
ok(r.status === 200 && j.ok && j.nueva && r.headers.get('access-control-allow-origin') === 'https://aislantech.es', 'publicada');
ok(j.funda.co2 && j.funda.co2.aceroKgM === 1.2 && j.funda.co2.perfil === 'COR-1710', 'datos para la calculadora de CO₂');
ok(j.funda.termico && j.funda.termico.con.psi === 0.051 && !('extra' in j.funda.termico), 'resultados térmicos para la ficha técnica, solo los campos conocidos');
ok(j.funda.imagenes.length === 2 && !('medidas' in j.funda) && !('accesorios' in j.funda) && !('dxf' in j.funda) && !('config' in j.funda), 'el público no ve costes ni medidas internas');
{ const cf = (pw) => call('/api/admin/fundas/config', { method: 'POST', body: JSON.stringify({ password: pw, ref: 'fp-1710-56' }), headers: { 'Content-Type': 'application/json' } });
  const rc = await cf(env.ADMIN_PASSWORD), jc = await rc.json();
  ok(rc.status === 200 && jc.config && jc.config.cfg.P === 56 && jc.config.cfg.ladoCarp === 'T' && jc.config.muro.pylCapas === 1, 'configuración guardada para volver a editar (con contraseña)');
  ok((await cf('mala')).status === 403, 'configuración sin contraseña → 403');
  ok(!JSON.stringify(await (await call('/api/fundas')).json()).includes('ladoCarp'), 'la configuración no sale en el catálogo público'); }
const f = (await (await call('/api/precios')).json());
const k = 1 / f.divisor, r2c = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
const q = await (await call('/api/precios-fundas')).json();
ok(q.fijoBarra === 3 && q.tornilloUd === 0.12 && (await (await call('/admin/fundas')).text()).includes('Precios de las fundas'), 'panel /admin/fundas con coste fijo por barra y tornillo');
const pb = r2c((0.0028 * f.precioFigura + 0.0018 * f.precioRetal + 0.32 * f.corteMetro + q.fijoBarra) * k);
ok(j.funda.precios.barra === pb && j.funda.precios.escuadra === r2c(r2c(9.1 * 1.3 * 0.12) + 4 * 0.12 * k) && j.funda.precios.fijacion === r2c(r2c(2.77 * 1.3 * 0.12) + 2 * 0.12 * k) && j.funda.precios.gramosEscuadra === 11.8 && j.funda.precios.manipulacion === r2c(f.manipulacionLinea * k), `barra con los criterios del EPS (${pb} €); escuadra y fijación por gramo como los distanciadores`);
const img = await call(j.funda.imagenes[0]);
ok(img.status === 200 && img.headers.get('content-type') === 'image/png', 'imagen servida por el Worker');
ok((await call('/fundas/img/../../pedidos/x.png')).status === 404, 'ruta de imagen fuera del catálogo → 404');
const viejas = j.funda.imagenes;
await new Promise((res) => setTimeout(res, 5));
j = await (await publicar(env.ADMIN_PASSWORD, { ...funda, nombre: 'Nuevo nombre' }, [png])).json();
ok(j.ok && !j.nueva && j.funda.imagenes.length === 1 && !r2.has('catalogo-fundas/' + viejas[0].slice(12)), 'republicar actualiza y borra las imágenes anteriores');

// 2) Catálogo público
const cat = await (await call('/api/fundas')).json();
ok(cat.fundas.length === 1 && cat.fundas[0].nombre === 'Nuevo nombre' && cat.entrega.portes2m === f.portes2m, 'catálogo público');
{ // multiplicador del panel de fundas
  const g = (precios) => call('/api/admin/precios-fundas', { method: 'POST', body: JSON.stringify({ password: env.ADMIN_PASSWORD, precios }), headers: { 'Content-Type': 'application/json' } });
  const rg = await g({ fijoBarra: 3, tornilloUd: 0.12, multiplicador: 1.5 });
  const c15 = (await (await call('/api/fundas')).json()).fundas[0].precios;
  ok(rg.status === 200 && c15.barra === r2c((0.0028 * f.precioFigura + 0.0018 * f.precioRetal + 0.32 * f.corteMetro + 3) * k * 1.5) && c15.manipulacion === r2c(f.manipulacionLinea * k * 1.5) && c15.fijacion === r2c(r2c(2.77 * 1.3 * 0.12) + 2 * 0.12 * k * 1.5), 'multiplicador 1,5: barra, tornillos y manipulación × 1,5; el plástico impreso no cambia');
  ok((await g({ fijoBarra: 3, tornilloUd: 0.12, multiplicador: 0 })).status === 400, 'multiplicador fuera de rango → 400');
  await g({ fijoBarra: 3, tornilloUd: 0.12, multiplicador: 1 });
}

// 3) Pedido como lo hace la web
const pr = cat.fundas[0].precios;
function pedido({ barras = 10, escuadras = 4, fijaciones = 40, entrega = 'envio2m', tocar = {} } = {}) {
  const sub = P.subtotalFunda(pr, barras, escuadras, fijaciones) ?? 0;
  const t = P.totalesFundas([sub], cat.entrega, entrega);
  const fd = new FormData();
  fd.append('items', JSON.stringify([{ ref: 'FP-1710-56', barras, escuadras, fijaciones, subtotal: (tocar.sub ?? sub).toFixed(2) }]));
  fd.append('cliente', JSON.stringify({ nombre: 'Cliente', email: 'c@example.com', telefono: '600000000', direccion: entrega === 'taller' ? '' : 'Calle 1, 08001', codigoPostal: entrega === 'taller' ? '' : '08001', aceptaCondiciones: true, versionCondiciones: '2026-12b', fechaAceptacion: new Date().toISOString() }));
  fd.append('entrega', entrega);
  for (const key of ['subtotal', 'preparacion', 'portes', 'baseImponible', 'iva', 'total']) fd.append(key, (tocar[key] ?? t[key]).toFixed(2));
  return { fd, t, sub };
}
const { fd, t, sub } = pedido();
ok(sub === r2c(10 * pr.barra + 4 * pr.escuadra + 40 * pr.fijacion + pr.manipulacion), 'subtotal = barras + accesorios + manipulación');
r = await call('/api/order-fundas', { method: 'POST', body: fd });
const html = await r.text();
ok(r.status === 200 && html.includes('Ds_MerchantParameters'), 'pedido aceptado → formulario Redsys');
const mp = JSON.parse(Buffer.from(html.match(/name="Ds_MerchantParameters" value="([^"]+)"/)[1], 'base64').toString());
ok(mp.Ds_Merchant_Amount === String(Math.round(t.total * 100)), `importe = total de la web (${t.total} €)`);
const orderId = mp.Ds_Merchant_Order, ord = JSON.parse(kv.get(orderId));
ok(ord.tipo === 'fundas' && ord.items.length === 4 && ord.preparacion === f.preparacionPedido && ord.portes === f.portes2m, 'pedido guardado: barras, escuadras, fijaciones y manipulación');
ok(Math.abs(ord.items.reduce((a, i) => a + i.subtotal, 0) - sub) < 0.011, 'las filas suman el subtotal de la referencia');
ok(r2.has(`pendientes/${orderId}/FP-1710-56_seccion.dxf`) && ord.fileNames[0] === 'FP-1710-56_seccion.dxf', 'DXF de la sección copiado al pedido');

// 4) Rechazos
const st = async (o) => (await call('/api/order-fundas', { method: 'POST', body: pedido(o).fd })).status;
ok(await st({ tocar: { sub: 1 } }) === 409, 'subtotal manipulado → 409');
ok(await st({ tocar: { total: 1 } }) === 409, 'total manipulado → 409');
ok(await st({ barras: 0 }) === 422, 'cero barras → 422');
ok(await st({ barras: 2.5 }) === 422, 'barras no enteras → 422');
ok(await st({ entrega: 'envio' }) === 400, 'entrega no válida → 400');
ok(await st({ entrega: 'taller' }) === 200, 'recogida en taller (sin portes)');

// 5) Notificación firmada → pagado y emails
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
ok(pagado.status === 'paid' && r2.has(`pedidos/${orderId}/FP-1710-56_seccion.dxf`), 'pagado y DXF en pedidos/');
const interno = mails.find((m) => m.subject.includes('FUNDAS PREMARCO')), cliente = mails.find((m) => m.to[0] === 'c@example.com');
ok(interno && interno.attachments.length === 1 && interno.html.includes('FP-1710-56'), 'email interno con el DXF de la sección');
ok(cliente && cliente.html.includes('Fundas de EPS grafitado para premarco') && cliente.html.includes('Preparación de pedido'), 'email al cliente');

// 6) Retirar
ok((await call('/api/admin/fundas/retirar', { method: 'POST', body: JSON.stringify({ password: env.ADMIN_PASSWORD, ref: 'FP-1710-56' }), headers: { 'Content-Type': 'application/json' } })).status === 200, 'retirada');
ok((await (await call('/api/fundas')).json()).fundas.length === 0 && ![...r2.keys()].some((x) => x.startsWith('catalogo-fundas/')), 'catálogo vacío y archivos borrados');
ok((await st({})) === 409, 'pedir una referencia retirada → 409');

console.log = log;
console.log(`✔ ${n} comprobaciones de fundas correctas`);
