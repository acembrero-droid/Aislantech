// Prueba del pedido de distanciadores en el Worker: precio recalculado, formulario Redsys,
// notificación firmada, paso de planos a pedidos/ y emails. KV, R2 y Resend simulados en memoria.
// Uso: node worker/test-distanciadores.mjs
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createCipheriv, createHmac, randomBytes } from 'node:crypto';

const W = (await import(new URL('./worker.js', import.meta.url))).default;
const P = await import(new URL('../configurador-distanciadores/js/precio.js', import.meta.url));
const S = await import(new URL('../configurador-distanciadores/js/spacer.js', import.meta.url));

let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const log = console.log, err = console.error; console.log = () => {}; console.error = () => {};

// 1) El bloque de precio es idéntico en la web y en el Worker
const bloque = (t) => t.slice(t.indexOf('// ===================== INICIO BLOQUE DISTANCIADORES'), t.indexOf('// ===================== FIN BLOQUE DISTANCIADORES'));
const bw = bloque(await readFile(new URL('./worker.js', import.meta.url), 'utf8'));
const bc = bloque(await readFile(new URL('../configurador-distanciadores/js/precio.js', import.meta.url), 'utf8'));
ok(bw.length > 500 && bw === bc, 'bloque de precio idéntico en web y Worker');
// … y los rangos coinciden con los controles del configurador
for (const d of S.PARAMS) ok(P.RANGOS_DIST[d.id]?.[0] === d.min && P.RANGOS_DIST[d.id]?.[1] === d.max, `rango ${d.id}`);

// 2) Entorno simulado
const kv = new Map(), r2 = new Map(), mails = [];
const env = {
  ORDERS: { get: async (k) => kv.get(k) ?? null, put: async (k, v) => kv.set(k, v), delete: async (k) => kv.delete(k) },
  BUCKET: {
    put: async (k, v, o) => r2.set(k, { buf: Buffer.from(v), httpMetadata: o?.httpMetadata }),
    get: async (k) => { const o = r2.get(k); return o ? { arrayBuffer: async () => o.buf, httpMetadata: o.httpMetadata, body: o.buf, size: o.buf.byteLength } : null; },
    delete: async (k) => r2.delete(k),
  },
  REDSYS_MERCHANT_CODE: '999008881', REDSYS_SECRET_KEY: randomBytes(24).toString('base64'), REDSYS_TERMINAL: '1',
  WORKER_URL: 'pagos.aislantech.es', FRONTEND_URL: 'https://www.aislantech.es', EMAIL_TO: 'taller@example.com', RESEND_API_KEY: 're_test',
};
const pedidosPdf = [];
globalThis.fetch = async (url, o) => {
  if (/\.pdf$/.test(String(url))) { pedidosPdf.push(String(url)); return new Response(new Uint8Array([37, 80, 68, 70])); }
  if (String(url).includes('api.resend.com')) { mails.push(JSON.parse(o.body)); return new Response('{}', { status: 200 }); }
  return new Response('pdf', { status: 200 });
};
const call = async (path, init = {}) => W.fetch(new Request('https://pagos.aislantech.es' + path, { ...init, headers: { Origin: 'https://www.aislantech.es', ...(init.headers || {}) } }), env);

// 3) Tarifa pública y panel
const tar = await (await call('/api/precios-distanciadores')).json();
ok(tar.origen === 'por defecto' && tar.porGramo === 0.12 && tar.densidad === 1.25 && tar.gestionPedido === 8.5, 'tarifa por defecto');
ok((await (await call('/admin/distanciadores')).text()).includes('Precios de distanciadores'), 'panel /admin/distanciadores');

// 4) Pedido construido como lo hace la web
const lineas = [
  { id: 'La1', params: S.defaults(), pack: { pack: 'balconera', packs: 3 }, place: { x: 82.3, y: 94.6, ang: 90 } },
  { id: 'Lb2', params: { ...S.defaults(), tubeD: 26, tubeL: 30, husL: 34, regMax: 60, reg: 50 }, pack: { pack: 'p25', packs: 2 }, place: { x: 10, y: 5, ang: 0 } },
];
const stlBin = (n = 1, extra = 0) => { const b = new Uint8Array(84 + 50 * n + extra); new DataView(b.buffer).setUint32(80, n, true); return b; };
function pedido({ entrega = 'envio', tocar = {}, sinPlano = false, stl = 'ok' } = {}) {
  const calc = P.pedidoDist(lineas.map((x) => ({ params: x.params, pack: x.pack })), tar);
  const ls = lineas.map((x, i) => ({ x, l: calc.lineas[i] }));
  const t = P.totalesDist(ls.map(({ l }) => l.subtotal));
  const fd = new FormData();
  fd.append('items', JSON.stringify(ls.map(({ x, l }) => ({ id: x.id, descripcion: 'Distanciador ' + x.id, perfil: 'cor60.dxf', params: x.params, pack: x.pack, place: x.place, cantidad: l.cantidad, subtotal: l.subtotal.toFixed(2), ...(tocar[x.id] || {}) }))));
  fd.append('cliente', JSON.stringify({ nombre: 'Cliente Prueba', email: 'cliente@example.com', telefono: '600000000', direccion: entrega === 'taller' ? '' : 'Calle 1, 08001', codigoPostal: entrega === 'taller' ? '' : '08001', aceptaCondiciones: true, versionCondiciones: '2026-12b', fechaAceptacion: new Date().toISOString() }));
  fd.append('entrega', entrega);
  for (const k of ['subtotal', 'portes', 'baseImponible', 'iva', 'total']) fd.append(k, (tocar[k] ?? t[k]).toFixed(2));
  for (const x of lineas.slice(0, sinPlano ? 1 : 2)) fd.append('plano', new Blob(['0\nSECTION\n0\nEOF\n']), `${x.id}_mecanizado_cor60.dxf`);
  if (stl !== 'no') for (const x of lineas.slice(0, stl === 'uno' ? 1 : 2)) fd.append('stl', new Blob([stlBin(2, stl === 'roto' ? 7 : 0)]), `${x.id}_piezas_cor60.stl`);
  return { fd, t, ls };
}
const { fd, t, ls } = pedido();
ok(ls[0].l.cantidad === 36 && ls[1].l.cantidad === 50, 'cantidades: balconera (12) × 3 y pack 25 × 2');
ok(Math.abs(ls[0].l.gramos - P.volumenDistCm3(ls[0].l.params) * 1.25) < 1e-9 && ls[0].l.precioUnitario === Math.round((ls[0].l.gramos * 0.12 + 8.5 / 36) * 100) / 100 && ls[1].l.precioUnitario === Math.round((ls[1].l.gramos * 0.12 + 8.5 / 50) * 100) / 100, 'unitario = gramos × 0,12 €/g + 8,50 € / piezas de su línea');
ok(P.pedidoDist([lineas[0]], tar).lineas[0].subtotal === ls[0].l.subtotal, 'el precio de una línea no cambia al añadir otra');
ok(t.portes === 0 && t.baseImponible === t.subtotal && ls[0].l.subtotal === Math.round(ls[0].l.precioUnitario * 36 * 100) / 100, 'sin línea de portes; línea = unitario × piezas');
const gest = ls.reduce((a, { l }) => a + l.subtotal, 0) - ls.reduce((a, { l }) => a + l.gramos * 0.12 * l.cantidad, 0);
ok(Math.abs(gest - 17) <= 0.005 * 86, `la gestión se recupera por línea (${gest.toFixed(2)} € ≈ 2 × 8,50 €)`);
ok(P.lineaDist(S.defaults(), { pack: 'xx', packs: 0 }, tar).cantidad === 8, 'pack desconocido → ventana (8 uds), mínimo 1 pack');
ok(ls[0].l.params.hexAF === 10 && P.limitarParamsDist({ ...S.defaults(), husD: 18.5, hexAF: 2 }).hexAF === 12, 'llave Allen: la mayor que cabe (10 con Ø16,3; 12 con Ø18,5), no la que mande el cliente');
ok(P.limitarParamsDist({ ...S.defaults(), csinkD: 14 }).csinkD === 10, 'la cabeza del tornillo no puede ser mayor que la llave');
ok(ls[1].l.params.reg === ls[1].l.params.regMax && ls[1].l.params.regMax === 30, 'regulación limitada a la carrera (y la carrera al largo del husillo − 4)');
const r = await call('/api/order-distanciadores', { method: 'POST', body: fd });
const html = await r.text();
ok(r.status === 200 && html.includes('Ds_MerchantParameters') && r.headers.get('access-control-allow-origin') === 'https://www.aislantech.es', 'pedido aceptado → formulario Redsys');
const mp = JSON.parse(Buffer.from(html.match(/name="Ds_MerchantParameters" value="([^"]+)"/)[1], 'base64').toString());
ok(mp.Ds_Merchant_Amount === String(Math.round(t.total * 100)), `importe cobrado = total de la web (${t.total} €)`);
const orderId = mp.Ds_Merchant_Order;
const ord = JSON.parse(kv.get(orderId));
ok(ord.tipo === 'distanciadores' && ord.items.length === 2 && ord.status === 'pending' && ord.items[0].params.plateL === 40, 'pedido guardado en KV');
ok(r2.has(`pendientes/${orderId}/La1_mecanizado_cor60.dxf`) && r2.has(`pendientes/${orderId}/Lb2_mecanizado_cor60.dxf`), 'planos en R2 pendientes/');
ok(r2.get(`pendientes/${orderId}/La1_piezas_cor60.stl`)?.httpMetadata.contentType === 'model/stl' && ord.fileNames.length === 4 && ord.items[1].stl === 'Lb2_piezas_cor60.stl', 'STL de cada línea en R2 y en el pedido');

// 5) Rechazos
const st = async (o) => (await call('/api/order-distanciadores', { method: 'POST', body: pedido(o).fd })).status;
ok(await st({ tocar: { La1: { subtotal: '1.00' } } }) === 409, 'subtotal de línea manipulado → 409');
ok(await st({ tocar: { La1: { cantidad: 999 } } }) === 409, 'cantidad manipulada → 409');
ok(await st({ tocar: { total: 1 } }) === 409, 'total manipulado → 409');
ok(await st({ sinPlano: true }) === 400, 'falta un plano → 400');
ok(await st({ stl: 'uno' }) === 400, 'falta el STL de una línea → 400');
ok(await st({ stl: 'roto' }) === 400, 'STL con tamaño que no cuadra → 400');
ok(await st({ stl: 'no' }) === 200, 'sin ningún STL (página antigua en caché) se acepta');
ok(await st({ entrega: 'envio2m' }) === 400, 'entrega de EPS → 400');
ok(await st({ entrega: 'taller' }) === 400, 'recogida en taller ya no existe → 400');

// 6) Notificación de Redsys firmada → pagado, planos a pedidos/, emails
const deriv = (oid) => {
  const k = Buffer.alloc(16); Buffer.from(oid).copy(k);
  const c = createCipheriv('des-ede3-cbc', Buffer.from(env.REDSYS_SECRET_KEY, 'base64'), Buffer.alloc(8, 0)); c.setAutoPadding(false);
  return Buffer.concat([c.update(k), c.final()]);
};
const notif = (params) => {
  const b64 = Buffer.from(JSON.stringify(params)).toString('base64');
  const f = new FormData();
  f.append('Ds_MerchantParameters', b64);
  f.append('Ds_Signature', createHmac('sha256', deriv(params.Ds_Order)).update(b64).digest('base64'));
  return call('/api/notify', { method: 'POST', body: f });
};
ok((await notif({ Ds_Order: orderId, Ds_Response: '0000', Ds_Amount: mp.Ds_Merchant_Amount, Ds_AuthorisationCode: 'A1B2C3' })).status === 200, 'notificación aceptada');
const pag = JSON.parse(kv.get(orderId));
ok(pag.status === 'paid' && pag.emails.cliente === 'enviado' && pag.emails.interno === 'enviado', 'pedido pagado y emails enviados');
ok(r2.has(`pedidos/${orderId}/La1_mecanizado_cor60.dxf`) && !r2.has(`pendientes/${orderId}/La1_mecanizado_cor60.dxf`), 'planos movidos a pedidos/');
const [mc, mi] = mails;
ok(mc.to[0] === 'cliente@example.com' && mc.html.includes('Distanciadores') && !mc.html.includes('EPS grafitado') && mc.html.includes('placa 40 × 15,4 × 7,5') && mc.html.includes('Pack balconera (12 uds) × 3') && !mc.html.includes('preparación') && mc.html.includes('incluido') && !mc.html.includes('8,50'), 'email al cliente de distanciadores');
ok(r2.has(`pedidos/${orderId}/Lb2_piezas_cor60.stl`), 'STL movidos a pedidos/');
ok(!mc.attachments.some((a) => /\.stl$/.test(a.filename)) && !mc.html.includes('.stl'), 'el cliente no recibe los STL');
ok(pedidosPdf.includes('https://www.aislantech.es/condiciones-distanciadores.pdf') && mc.attachments.some((a) => a.filename.startsWith('Condiciones-contratacion-distanciadores-')) && mc.html.includes('condiciones-distanciadores.html') && !mc.html.includes('condiciones-contratacion.html'), 'el cliente recibe las condiciones de los distanciadores');
ok(mi.attachments.filter((a) => /\.stl$/.test(a.filename)).length === 2 && mi.html.includes('piezas: La1_piezas_cor60.stl'), 'email interno con los 2 STL adjuntos');
ok(mi.subject.includes('DISTANCIADORES') && mi.attachments.length === 4 && mi.html.includes('Planos de mecanizado') && mi.html.includes('17,00 € (8,50 € × 2 líneas; no se muestra al cliente)'), 'email interno con planos y STL adjuntos (4) y la gestión por línea');

console.log = log; console.error = err;
console.log(`test-distanciadores: ${n} comprobaciones OK`);
