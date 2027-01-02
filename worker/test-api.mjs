// Prueba de la API pública de consulta (/api/v1): solo lectura, cualquier origen, mismo cálculo que la web.
// Uso: node worker/test-api.mjs   (antes: node worker/cajon/empaquetar.mjs si cambió el cálculo del cajón)
import assert from 'node:assert/strict';
const W = (await import(new URL('./worker.js', import.meta.url))).default;
const C = await import(new URL('./cajon-precio.mjs', import.meta.url));
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const log = console.log; console.log = () => {}; console.error = () => {};
const kv = new Map();
const env = { ORDERS: { get: async (k) => kv.get(k) ?? null, put: async () => { throw new Error('la API no debe escribir'); } }, BUCKET: { get: async () => null } };
const call = (path, init = {}) => W.fetch(new Request('https://pagos.aislantech.es' + path, { ...init, headers: { Origin: 'https://otro-sitio.example', ...(init.headers || {}) } }), env);

// Índice y OpenAPI
let r = await call('/api/v1'); let j = await r.json();
ok(r.status === 200 && r.headers.get('Access-Control-Allow-Origin') === '*', 'índice: 200 y CORS abierto');
ok(Object.keys(j.recursos).some((k) => k.startsWith('https://pagos.aislantech.es/api/v1/cajon/cotizar')), 'índice con URLs absolutas');
r = await call('/api/v1/openapi.json'); j = await r.json();
ok(j.openapi === '3.1.0' && j.paths['/api/v1/cajon/cotizar'].get.parameters.some((p) => p.name === 'ancho' && p.required), 'OpenAPI con «ancho» obligatorio');

// Cotizar: mismo precio que la web (lineaCajon es el cálculo que verifica los pedidos)
const q = 'ancho=1400&P=270&L=35&lamina=5&cantidad=18';
r = await call('/api/v1/cajon/cotizar?' + q); j = await r.json();
const ref = C.lineaCajon({ ...C.defectoCajon(C.tarifaCajon({})), ancho: 1400, P: 270, L: 35, lamina: 5, cantidad: 18 }, C.tarifaCajon({}));
ok(r.status === 200 && j.precio.unidad_sin_iva === ref.unidad && j.precio.base_sin_iva === ref.base, `precio ${j.precio.unidad_sin_iva} €/ud = cálculo de pedidos ${ref.unidad}`);
ok(Math.abs(j.precio.total_con_iva - Math.round(ref.base * 121) / 100) < 0.011, 'total con IVA 21 %');
ok(j.configuracion.seccion_mm.H === 270 && Math.abs(j.co2.kg_co2e_total - j.co2.kg_co2e_por_unidad * 18) < 0.1, 'catálogo de 270: 270 mm de alto; CO₂ total = unidad × cantidad');
const j230 = await (await call('/api/v1/cajon/cotizar?' + q + '&personalizada=1&H=230')).json();   // referencia contrastada a 230 mm de alto
ok(j230.acustica.Dn_e_A_dB === 40 && j230.co2.kg_co2e_por_unidad === 12.73, `acústica ${j230.acustica.Dn_e_A_dB} dB y CO₂ ${j230.co2.kg_co2e_por_unidad} kg (los de la web)`);
ok(j230.co2.kg_co2e_total === Math.round(12.73 * 18 * 100) / 100 || Math.abs(j230.co2.kg_co2e_total - 229.16) < 0.05, 'CO₂ total = unidad × cantidad');
ok(/tarifa vigente/.test(j.precio.aviso) && !/orientativ/.test(JSON.stringify(j.precio)) && j.entrega.plazo.includes('2 semanas'), 'precio de tarifa vigente y plazo');
ok(j.enlaces.presupuestador.startsWith('https://aislantech.es/presupuestador-cajon/#') && j.enlaces.presupuestador.includes('ancho=1400'), 'enlace a la web configurada');
ok(j.enlaces.dxf.startsWith('https://pagos.aislantech.es/api/v1/cajon/dxf?') && j.enlaces.dxf.includes('lamina=5'), 'enlace al DXF');
ok(r.headers.get('Cache-Control') === 'public, max-age=300', 'cacheable 5 min');

// Errores claros
r = await call('/api/v1/cajon/cotizar?P=270'); j = await r.json(); ok(r.status === 400 && /ancho/.test(j.error), 'sin ancho: 400');
r = await call('/api/v1/cajon/cotizar?ancho=1400&P=210&L=35'); j = await r.json(); ok(r.status === 400 && /combinación/.test(j.detalles[0]), 'combinación no disponible: 400 con el motivo');
r = await call('/api/v1/cajon/cotizar?ancho=9000'); j = await r.json(); ok(r.status === 400 && j.detalles.length > 0, 'fuera de límites: 400');
r = await call('/api/v1/cajon/cotizar?ancho=1400&premarco=desconocido'); ok(r.status === 400, 'premarco que no es de catálogo: 400');
r = await call('/api/v1/cajon/cotizar?ancho=1400&xyz=1'); j = await r.json(); ok(r.status === 200 && /xyz/.test(j.avisos[0]), 'parámetro desconocido: aviso');
r = await call('/api/v1/cajon/cotizar?ancho=1400&grande=1&P=340&L=45&H=340'); j = await r.json(); ok(r.status === 200 && j.configuracion.serie === 'gran formato', 'gran formato');

// DXF
r = await call('/api/v1/cajon/dxf?' + q); const t = await r.text();
ok(r.status === 200 && r.headers.get('Content-Type') === 'application/dxf' && /filename="cajon_tunel_P270_L35_H270_1560mm\.dxf"/.test(r.headers.get('Content-Disposition')), 'DXF con nombre');
ok(t.includes('SECTION') && t.includes('EOF') && t.length > 5000, 'DXF válido');

// Opciones
r = await call('/api/v1/cajon/opciones'); j = await r.json(); ok(j.parametros.P.includes('210, 250, 270') && j.por_defecto.apoyoIzq === 80, 'opciones');

// Solo lectura
r = await call('/api/v1/cajon/cotizar?' + q, { method: 'POST', body: 'x' }); ok(r.status === 405, 'POST: 405');
r = await call('/api/v1/cajon/cotizar', { method: 'OPTIONS' }); ok(r.headers.get('Access-Control-Allow-Origin') === '*' && !/POST/.test(r.headers.get('Access-Control-Allow-Methods')), 'preflight sin POST');
r = await call('/api/v1/nada'); ok(r.status === 404, '404 en recurso desconocido');
// Las rutas antiguas siguen con su CORS restringido
r = await call('/api/precios-cajon'); ok(r.headers.get('Access-Control-Allow-Origin') === 'https://aislantech.es', 'rutas de la web: CORS sin cambios');

// Fundas: catálogo vacío y con una funda (escapado HTML)
r = await call('/api/v1/fundas'); j = await r.json(); ok(r.status === 200 && Array.isArray(j.fundas) && j.precios === 'sin IVA', 'fundas: catálogo vacío');
// robots.txt del dominio de la API
r = await call('/robots.txt'); const rb = await r.text();
ok(r.status === 200 && /Content-Signal: search=yes, ai-input=yes, ai-train=no/.test(rb) && /Disallow: \/admin/.test(rb) && /User-agent: GPTBot[\s\S]*Disallow: \/\n/.test(rb), 'robots.txt: consulta sí, entrenamiento no, sin paneles');
// En *.workers.dev, la API redirige a pagos.aislantech.es (allí se aplica el límite de peticiones); el resto no cambia
const enDev = (path, init = {}) => W.fetch(new Request('https://aislantech-payment.ejemplo.workers.dev' + path, { ...init, headers: { Origin: 'https://aislantech.es', ...(init.headers || {}) } }), env);
r = await enDev('/api/v1/cajon/cotizar?' + q);
ok(r.status === 301 && r.headers.get('Location') === 'https://pagos.aislantech.es/api/v1/cajon/cotizar?' + q && r.headers.get('Access-Control-Allow-Origin') === '*', 'workers.dev: /api/v1 redirige a pagos.aislantech.es con la consulta');
r = await enDev('/catalogo/fundas'); ok(r.status === 301 && r.headers.get('Location') === 'https://pagos.aislantech.es/catalogo/fundas', 'workers.dev: catálogo redirige');
r = await enDev('/api/precios-cajon'); ok(r.status === 200 && r.headers.get('Access-Control-Allow-Origin') === 'https://aislantech.es', 'workers.dev: los precios de la web siguen respondiendo');
log(`test-api: ${n} comprobaciones OK`);
