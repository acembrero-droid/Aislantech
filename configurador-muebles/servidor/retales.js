// Almacén de retales compartido entre equipos. Quien tiene la clave lee y escribe.
//   POST /api/retales        crea un almacén con los datos enviados → { clave, version }
//   GET  /api/retales        → { version, op, datos }
//   PUT  /api/retales        cabecera If-Match: versión leída. Si otro equipo se adelantó → 409 y no cambia nada
//   POST /api/retales/clave  cambia la clave: la anterior deja de valer
const MAX_BYTES = 400_000, MAX_ALMACENES = 300;
const json = (estado, o) => new Response(JSON.stringify(o), { status: estado, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
const b64 = b => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const nuevaClave = () => b64(crypto.getRandomValues(new Uint8Array(18)));                     // 144 bits
const huella = async t => b64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t))));

async function cuerpo(req) {                                                                    // corta en cuanto se pasa de tamaño
  if (Number(req.headers.get('content-length') || 0) > MAX_BYTES || !req.body) return null;
  const trozos = []; let n = 0; for await (const t of req.body) { n += t.byteLength; if (n > MAX_BYTES) return null; trozos.push(t); }
  try { const o = JSON.parse(await new Blob(trozos).text()), d = o?.datos; return d && Array.isArray(d.retales) && d.retales.length <= 1000 && Number.isInteger(d.sig) && typeof o.op === 'string' && o.op.length <= 200 ? { op: o.op, datos: JSON.stringify({ sig: d.sig, retales: d.retales }) } : null; } catch { return null; }
}
export default {
  async fetch(req, env) {
    const ruta = new URL(req.url).pathname.replace(/\/$/, ''), ip = req.headers.get('cf-connecting-ip') || '-', ahora = new Date().toISOString();
    try {
      if (ruta !== '/api/retales' && ruta !== '/api/retales/clave') return json(404, { error: 'no existe' });
      const origen = req.headers.get('origin'); if (origen && origen !== new URL(req.url).origin) return json(403, { error: 'origen' });
      const clave = (req.headers.get('authorization') || '').match(/^Bearer ([\w-]{24})$/)?.[1];
      if (ruta === '/api/retales' && req.method === 'POST') {
        if (!(await env.ALTAS.limit({ key: ip })).success) return json(429, { error: 'demasiadas altas' });
        const c = await cuerpo(req); if (!c) return json(400, { error: 'datos' }); const k = nuevaClave();
        const r = await env.DB.prepare('INSERT INTO almacenes SELECT ?1, 1, ?2, ?3, ?4 WHERE (SELECT COUNT(*) FROM almacenes) < ?5').bind(await huella(k), c.op, c.datos, ahora, MAX_ALMACENES).run();
        return r.meta.changes ? json(201, { clave: k, version: 1 }) : json(507, { error: 'lleno' });
      }
      if (!clave) return json(401, { error: 'clave' });
      if (!(await env.USO.limit({ key: ip })).success) return json(429, { error: 'demasiadas peticiones' });
      const h = await huella(clave);
      if (ruta === '/api/retales/clave') {
        if (req.method !== 'POST') return json(405, { error: 'método' }); const k = nuevaClave();
        const r = await env.DB.prepare('UPDATE almacenes SET clave = ?1 WHERE clave = ?2').bind(await huella(k), h).run(); return r.meta.changes ? json(200, { clave: k }) : json(401, { error: 'clave' });
      }
      if (req.method === 'GET') { const r = await env.DB.prepare('SELECT version, op, datos FROM almacenes WHERE clave = ?1').bind(h).first(); return r ? json(200, { version: r.version, op: r.op, datos: JSON.parse(r.datos) }) : json(401, { error: 'clave' }); }
      if (req.method === 'PUT') {
        const v = Number(req.headers.get('if-match')); if (!Number.isInteger(v) || v < 1) return json(428, { error: 'versión' }); const c = await cuerpo(req); if (!c) return json(400, { error: 'datos' });
        const r = await env.DB.prepare('UPDATE almacenes SET version = version + 1, op = ?1, datos = ?2, cambiado = ?3 WHERE clave = ?4 AND version = ?5').bind(c.op, c.datos, ahora, h, v).run();
        if (r.meta.changes) return json(200, { version: v + 1 });
        return (await env.DB.prepare('SELECT 1 FROM almacenes WHERE clave = ?1').bind(h).first()) ? json(409, { error: 'cambiado por otro equipo' }) : json(401, { error: 'clave' });
      }
      return json(405, { error: 'método' });
    } catch (e) { console.error(JSON.stringify({ mensaje: 'fallo', metodo: req.method, ruta, error: String(e?.message || e) })); return json(500, { error: 'interno' }); }
  },
};
