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

// ---- Presupuesto de varias líneas (mismo precio que los pedidos) y su enlace a la web ----
const tc = C.tarifaCajon({}), refL = (o) => C.lineaCajon({ ...C.defectoCajon(tc), ...o }, tc);
r = await call('/api/v1/cajon/presupuesto?lineas=ancho:1400,P:270,L:35,cantidad:4,referencia:Sal%C3%B3n%2C%20norte;ancho:1800,P:250,L:45,cantidad:2,marco:alu85&zona=C&entorno=IV&altura=10'); j = await r.json();
const l1 = refL({ ancho: 1400, P: 270, L: 35, cantidad: 4 }), l2 = refL({ ancho: 1800, P: 250, L: 45, H: 250, cantidad: 2 });
ok(r.status === 200 && j.lineas.length === 2 && j.lineas[0].unidad_sin_iva === l1.unidad && j.lineas[1].importe_sin_iva === l2.base, `presupuesto: líneas al precio de los pedidos (${l1.unidad} / ${l2.base})`);
ok(Math.abs(j.totales.base_sin_iva - (l1.base + l2.base)) < 0.005 && j.totales.unidades === 6, 'presupuesto: totales');
ok(j.lineas[0].referencia === 'Salón, norte', 'presupuesto: la coma codificada de la referencia es un dato, no un separador');
const enl = j.enlaces.presupuesto_web;
ok(enl.startsWith('https://aislantech.es/presupuestador-cajon/#lineas=') && /marco:alu85/.test(enl) && /&zona=C&entorno=IV&altura=10$/.test(enl) && enl.includes('referencia:Sal%C3%B3n%2C%20norte'), 'presupuesto: enlace web con líneas, flecha y viento');
ok(/no hace pedidos/.test(j.como_pedir) && /tarifa vigente/.test(j.totales.aviso), 'presupuesto: la API no hace pedidos; precio de tarifa vigente');
// el enlace devuelto se vuelve a leer igual (ida y vuelta)
r = await call('/api/v1/cajon/presupuesto?' + enl.split('#')[1]); j = await r.json(); ok(r.status === 200 && j.totales.base_sin_iva === l1.base + l2.base || Math.abs(j.totales.base_sin_iva - (l1.base + l2.base)) < 0.005, 'presupuesto: ida y vuelta del enlace');
// valor entero codificado una vez (como lo escriben algunos clientes)
r = await call('/api/v1/cajon/presupuesto?lineas=' + encodeURIComponent('ancho:1400,P:270,L:35,cantidad:4')); j = await r.json(); ok(r.status === 200 && j.lineas[0].importe_sin_iva === l1.base, 'presupuesto: valor codificado entero');
r = await call('/api/v1/cajon/presupuesto?lineas=ancho:9000;P:270'); j = await r.json(); ok(r.status === 400 && j.errores.length === 2 && j.errores[1].linea === 2, 'presupuesto: dice qué líneas fallan');
r = await call('/api/v1/cajon/presupuesto'); ok(r.status === 400, 'presupuesto: sin líneas, 400');
r = await call('/api/v1/cajon/presupuesto?lineas=' + Array(51).fill('ancho:1000').join(';')); ok(r.status === 400, 'presupuesto: máximo 50 líneas');
r = await call('/api/v1/cajon/cotizar?' + q); j = await r.json(); ok(j.enlaces.anadir_al_presupuesto.includes('#lineas=ancho:1400,'), 'cotizar: enlace para añadir al presupuesto');
// El mismo lector de enlaces que usa la web
const E = await import(new URL('../presupuestador-cajon/fuente/src/enlace.js', import.meta.url));
const qs = E.lineasDeEnlace(E.valorCrudo(enl.split('#')[1])); ok(qs.length === 2 && qs[0].get('referencia') === 'Salón, norte' && qs[1].get('marco') === 'alu85', 'enlace.js: la web lee lo que genera la API');

// ---- Catálogo del cajón en HTML con schema.org ----
r = await call('/catalogo/cajon'); const hc = await r.text();
const ldc = JSON.parse(hc.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
const p27 = ldc.itemListElement.find((x) => x.item.sku === 'CT-P270-L35').item, ref1200 = refL({ ancho: 1200, P: 270, L: 35, cantidad: 1 });
ok(r.status === 200 && ldc.itemListElement.length === 7 && p27.offers.offers.find((o) => /1200/.test(o.name)).price === ref1200.unidad, `catálogo cajón: 7 series, precio = pedidos (${ref1200.unidad} €)`);
ok(!/P210-L35|P210-L45/.test(hc) && /sin IVA/.test(hc), 'catálogo cajón: sin combinaciones no disponibles; precios sin IVA');
r = await call('/sitemap.xml'); ok(r.status === 200 && (await r.text()).includes('/catalogo/cajon'), 'sitemap de la API');
ok(/Sitemap: https:\/\/pagos\.aislantech\.es\/sitemap\.xml/.test(rb) && /Allow: \/mcp/.test(rb), 'robots.txt: sitemap y /mcp');

// ---- Distanciadores: mismo cálculo que el configurador ----
const Dp = await import(new URL('../configurador-distanciadores/js/precio.js', import.meta.url)), Ds = await import(new URL('../configurador-distanciadores/js/spacer.js', import.meta.url));
r = await call('/api/v1/distanciadores/opciones'); j = await r.json();
ok(r.status === 200 && Ds.PARAMS.filter((x) => x.id !== 'hexAF').every((x) => j.parametros[x.id] && j.parametros[x.id].por_defecto === x.def && j.parametros[x.id].minimo === x.min && j.parametros[x.id].maximo === x.max), 'distanciadores: parámetros = los del configurador');
const tDist = { porGramo: 0.12, densidad: 1.3, gestionPedido: 8.5 };
r = await call('/api/v1/distanciadores/cotizar?tubeD=25&tubeL=22&pack=balconera&packs=3'); j = await r.json();
const refD = Dp.pedidoDist([{ params: { ...Ds.defaults(), tubeD: 25, tubeL: 22 }, pack: { pack: 'balconera', packs: 3 } }], tDist).lineas[0];
ok(r.status === 200 && j.pack.piezas === 36 && j.precio.unidad_sin_iva === refD.precioUnitario && j.precio.subtotal_sin_iva === refD.subtotal, `distanciadores: ${refD.precioUnitario} €/ud como el configurador`);
r = await call('/api/v1/distanciadores/cotizar?husD=40'); j = await r.json(); ok(r.status === 200 && /husD 40/.test(j.avisos.join(' ')), 'distanciadores: avisa de medidas ajustadas');
r = await call('/api/v1/distanciadores/cotizar?pack=caja'); ok(r.status === 400, 'distanciadores: pack no válido');

// ---- Servidor MCP (solo lectura) ----
const mcp = (cuerpo, init = {}) => W.fetch(new Request('https://pagos.aislantech.es/mcp', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', Origin: 'https://claude.ai' }, body: JSON.stringify(cuerpo), ...init }), env);
r = await mcp({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'prueba', version: '1' } } }); j = await r.json();
ok(r.status === 200 && j.result.protocolVersion === '2025-06-18' && j.result.capabilities.tools && /Ninguna hace pedidos/.test(j.result.instructions), 'MCP: initialize');
r = await mcp({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '1999-01-01' } }); j = await r.json(); ok(j.result.protocolVersion === '2025-11-25', 'MCP: versión desconocida → la más reciente');
r = await mcp({ jsonrpc: '2.0', method: 'notifications/initialized' }); ok(r.status === 202, 'MCP: notificación → 202');
r = await mcp({ jsonrpc: '2.0', id: 2, method: 'tools/list' }); j = await r.json();
const nombres = j.result.tools.map((x) => x.name);
ok(nombres.length === 6 && j.result.tools.every((x) => x.annotations.readOnlyHint === true && x.inputSchema.type === 'object') && !nombres.some((x) => /pedido|pagar|comprar|order/i.test(x)), `MCP: 6 herramientas de solo lectura (${nombres.join(', ')})`);
r = await mcp({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'cotizar_cajon', arguments: { ancho: 1400, P: 270, L: 35, lamina: 5, cantidad: 18 } } }); j = await r.json();
ok(!j.result.isError && j.result.structuredContent.precio.unidad_sin_iva === ref.unidad && JSON.parse(j.result.content[0].text).precio.base_sin_iva === ref.base, 'MCP: cotizar_cajon = API = pedidos');
r = await mcp({ jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'presupuesto_cajon', arguments: { lineas: [{ ancho: 1400, P: 270, L: 35, cantidad: 4, referencia: 'Salón, norte' }, { ancho: 1800, P: 250, L: 45, cantidad: 2, marco: 'alu85' }], zona: 'C' } } }); j = await r.json();
ok(!j.result.isError && Math.abs(j.result.structuredContent.totales.base_sin_iva - (l1.base + l2.base)) < 0.005 && j.result.structuredContent.enlaces.presupuesto_web.includes('referencia:Sal%C3%B3n%2C%20norte'), 'MCP: presupuesto_cajon');
r = await mcp({ jsonrpc: '2.0', id: 5, method: 'tools/call', params: { name: 'cotizar_cajon', arguments: { ancho: 9000 } } }); j = await r.json(); ok(j.result.isError === true, 'MCP: error de configuración → isError');
r = await mcp({ jsonrpc: '2.0', id: 6, method: 'tools/call', params: { name: 'cotizar_distanciador', arguments: { tubeD: 25, tubeL: 22, pack: 'balconera', packs: 3 } } }); j = await r.json(); ok(j.result.structuredContent.precio.unidad_sin_iva === refD.precioUnitario, 'MCP: cotizar_distanciador');
r = await mcp({ jsonrpc: '2.0', id: 7, method: 'tools/call', params: { name: 'catalogo_fundas', arguments: {} } }); j = await r.json(); ok(Array.isArray(j.result.structuredContent.fundas), 'MCP: catalogo_fundas');
r = await mcp({ jsonrpc: '2.0', id: 8, method: 'tools/call', params: { name: 'hacer_pedido', arguments: {} } }); j = await r.json(); ok(j.error && j.error.code === -32602, 'MCP: herramienta inexistente');
r = await mcp({ jsonrpc: '2.0', id: 9, method: 'nada' }); j = await r.json(); ok(j.error.code === -32601, 'MCP: método desconocido');
r = await mcp(null, { body: '{no es json' }); ok(r.status === 400, 'MCP: JSON no válido');
r = await mcp([{ jsonrpc: '2.0', id: 1, method: 'ping' }, { jsonrpc: '2.0', id: 2, method: 'tools/list' }]); j = await r.json(); ok(Array.isArray(j) && j.length === 2, 'MCP: lote');
r = await W.fetch(new Request('https://pagos.aislantech.es/mcp'), env); ok(r.status === 405, 'MCP: GET → 405');
r = await W.fetch(new Request('https://pagos.aislantech.es/mcp', { method: 'OPTIONS' }), env); ok(r.status === 204 && /POST/.test(r.headers.get('Access-Control-Allow-Methods')), 'MCP: preflight');
r = await W.fetch(new Request('https://x.workers.dev/mcp', { method: 'POST', body: '{}' }), env); ok(r.status === 308 && r.headers.get('Location') === 'https://pagos.aislantech.es/mcp', 'MCP: workers.dev → 308');
log(`test-api: ${n} comprobaciones OK`);
