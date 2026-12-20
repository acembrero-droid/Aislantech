// Prueba de los paneles de precios del Worker (EPS grafitado y cajón túnel) con un KV en memoria.
// Uso: node worker/test-precios.mjs
import assert from 'node:assert/strict';
const W = (await import(new URL('./worker.js', import.meta.url))).default;
const kv = new Map();
const PW = 'clave-de-prueba-123';
const env = { ADMIN_PASSWORD: PW, ORDERS: { get: async k => kv.get(k) ?? null, put: async (k, v) => kv.set(k, v), delete: async k => kv.delete(k) } };
const req = async (path, method = 'GET', body, ip = '1.1.1.1') => {
  const r = await W.fetch(new Request('https://pagos.aislantech.es' + path, { method, headers: { 'Content-Type': 'application/json', Origin: 'https://aislantech.es', 'CF-Connecting-IP': ip }, body: body && JSON.stringify(body) }), env);
  const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch { /* html */ }
  return { status: r.status, cors: r.headers.get('access-control-allow-origin'), text: t, json: j };
};
const log = console.log; console.log = () => {};          // silencia los logs del Worker
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };

for (const [nombre, panel, api, guardar, historial, campo] of [
  ['eps', '/admin', '/api/precios', '/api/admin/precios', '/api/admin/historial', 'precioFigura'],
  ['cajon', '/admin/cajon', '/api/precios-cajon', '/api/admin/precios-cajon', '/api/admin/historial-cajon', 'eps_g_m3'],
]) {
  const html = await req(panel);
  ok(html.status === 200 && html.text.includes('id="pw"'), `${nombre}: panel`);
  const def = await req(api);
  ok(def.status === 200 && def.json.origen === 'por defecto' && def.cors === 'https://aislantech.es', `${nombre}: precios por defecto + CORS`);
  ok((await req(guardar, 'POST', { password: 'mala', soloComprobar: true })).status === 403, `${nombre}: contraseña incorrecta`);
  ok((await req(guardar, 'POST', { password: PW, soloComprobar: true })).json.ok, `${nombre}: contraseña correcta`);
  ok((await req(guardar, 'POST', { password: PW, precios: { ...def.json, [campo]: -5 } })).status === 400, `${nombre}: valor fuera de rango`);
  const { actualizado, origen, ...precios } = def.json;
  const g = await req(guardar, 'POST', { password: PW, precios: { ...precios, [campo]: precios[campo] + 10 } });
  ok(g.status === 200 && g.json.ok, `${nombre}: guardar`);
  const leido = await req(api);
  ok(leido.json.origen === 'panel' && leido.json[campo] === precios[campo] + 10, `${nombre}: precio guardado y publicado`);
  const h = await req(historial, 'POST', { password: PW });
  ok(h.json.historial.length === 1 && h.json.historial[0].despues[campo] === precios[campo] + 10, `${nombre}: historial`);
}
// Tarifa del cajón guardada antes de añadir los campos de la lámina (y con el antiguo pyl_m2): sigue valiendo
{
  const vieja = { eps_g_m3: 125, eps_m3: 95, osbInserto_ml: 1.2, perfilT_ml: 2.5, angulo_ml: 3, testero15_m2: 18, testero9_m2: 12,
    manoObra_ml: 14, fijoUnidad: 25, pyl_m2: 6, coeficienteVenta: 1.6, recargoPersonalizada: 0, actualizado: '2026-12-19T10:00:00Z' };
  const previa = kv.get('config:precios-cajon');
  kv.set('config:precios-cajon', JSON.stringify(vieja));
  const r = (await req('/api/precios-cajon')).json;
  ok(r.origen === 'panel' && r.eps_g_m3 === 125 && r.lamina5_m2 === 13 && !('pyl_m2' in r), 'cajón: tarifa antigua + campos nuevos por defecto, sin pyl_m2');
  kv.set('config:precios-cajon', previa);
}
// Los dos conjuntos no se pisan
ok((await req('/api/precios')).json.precioFigura === 610 && (await req('/api/precios-cajon')).json.eps_g_m3 === 120, 'conjuntos independientes');
// Secreto propio del cajón (opcional)
env.ADMIN_PASSWORD_CAJON = 'otra-clave-cajon-456';
ok((await req('/api/admin/precios-cajon', 'POST', { password: PW, soloComprobar: true }, '2.2.2.2')).status === 403, 'cajón: con ADMIN_PASSWORD_CAJON ya no vale ADMIN_PASSWORD');
ok((await req('/api/admin/precios-cajon', 'POST', { password: 'otra-clave-cajon-456', soloComprobar: true }, '2.2.2.2')).json.ok, 'cajón: ADMIN_PASSWORD_CAJON');
ok((await req('/api/admin/precios', 'POST', { password: PW, soloComprobar: true }, '2.2.2.2')).json.ok, 'eps: sigue con ADMIN_PASSWORD');
delete env.ADMIN_PASSWORD_CAJON;
// Bloqueo tras 10 fallos
for (let i = 0; i < 10; i++) await req('/api/admin/precios-cajon', 'POST', { password: 'x' }, '9.9.9.9');
ok(/Demasiados intentos/.test((await req('/api/admin/precios-cajon', 'POST', { password: PW, soloComprobar: true }, '9.9.9.9')).json.error), 'bloqueo tras 10 fallos');
// Diagnóstico
const est = await req('/api/estado');
ok(est.json.preciosCajon === 'panel', 'estado: preciosCajon');
console.log = log;
console.log(`TODO OK (${n} comprobaciones)`);
