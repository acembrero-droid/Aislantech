// Cálculo del cajón túnel en el servidor: el MISMO código que la web (presupuestador-cajon/fuente/src).
// Se empaqueta en worker/cajon-precio.mjs con:  node worker/cajon/empaquetar.mjs
import './ventana-shim.mjs';
import '../../presupuestador-cajon/config/tarifas.js';
import { seccion, registrarPremarcos } from '../../presupuestador-cajon/fuente/src/geometria.js';
import { presupuesto, validar, aplicarPreciosPanel, totalesPedido, material, ENTREGAS_CAJON, ENTREGAS_PAGO_ONLINE, problemaEntrega } from '../../presupuestador-cajon/fuente/src/precio.js';
import { dxfSeccion, aBytes } from '../../presupuestador-cajon/fuente/src/dxf.js';
import { CATALOGO } from '../../presupuestador-premarco/fuente/src/perfil.js';
import { fichaCajon } from '../../presupuestador-cajon/fuente/src/ficha.js';
import { AVISO_ACUSTICA } from '../../presupuestador-cajon/fuente/src/acustica.js';
import { FACTORES_CO2 } from '../../presupuestador-cajon/fuente/src/co2.js';
import { placaDe, PLACAS_POR_DEFECTO, PLACA_ESPESORES, PLACA_CAPAS } from '../../presupuestador-cajon/fuente/src/placa.js';
import { alturaMedida, alturaCatalogo, OPCIONES, NO_VALIDAS, LIMITES_PERSONALIZADA, LIMITES_GRANDE, LAMINA_ESPESORES, FORMATOS, H0 } from '../../presupuestador-cajon/fuente/src/geometria.js';
import { totalPresupuesto, minimoEnvioBarcelona } from '../../presupuestador-cajon/fuente/src/precio.js';
import { valorCrudo, lineasDeEnlace, enlaceLineas, MAX_LINEAS_ENLACE, VIENTO_ENLACE } from '../../presupuestador-cajon/fuente/src/enlace.js';

const BASE = JSON.parse(JSON.stringify(globalThis.window.AISLANTECH_TARIFAS));
if (globalThis.window && !globalThis.window.document) delete globalThis.window;

export { ENTREGAS_CAJON, ENTREGAS_PAGO_ONLINE, problemaEntrega };
export const tarifaCajon = (panel) => aplicarPreciosPanel(JSON.parse(JSON.stringify(BASE)), panel);

const NUM = ['ancho', 'alto', 'apoyoIzq', 'apoyoDer', 'P', 'L', 'H', 'testero', 'cantidad', 'lamina', 'recSup', 'recInt', 'recExt', 'pylCapas', 'pylEspesor', 'revoco', 'inercia', 'nCartelas'];
const TXT = ['material', 'premarco', 'referencia', 'camara', 'pylTipo', 'marco', 'inerciaMat', 'cartelas', 'salida'];
// Configuración de una línea, solo con los campos conocidos y del tipo esperado
export function limpiarCfg(c) {
  const o = {};
  for (const k of NUM) if (c[k] !== undefined && c[k] !== null && c[k] !== '') o[k] = Number(c[k]);
  for (const k of TXT) if (typeof c[k] === 'string') o[k] = c[k].slice(0, k === 'referencia' ? 60 : 80);
  o.personalizada = c.personalizada === true; o.grande = c.grande === true; o.pyl = c.pyl === true;
  o.premarco = o.premarco || ''; o.lamina = o.lamina || 0;
  for (const k of ['recSup', 'recInt', 'recExt']) o[k] = o[k] || 0;
  if (!o.personalizada && !o.grande && Number.isFinite(o.P)) o.H = alturaCatalogo(o.P);   // en catálogo la altura la fija la profundidad
  return o;
}
const esCatalogo = id => CATALOGO.some(p => p.id === id);

// Calcula una línea. premarcos: perfiles de premarco subidos por el cliente ({ id: perfil }), solo para esta llamada.
export function lineaCajon(cfgCliente, tar, premarcos = {}) {
  const r = calcular(cfgCliente, tar, premarcos, { dxf: true });
  if (r.error) return { error: r.error };
  const { cfg, sec, pre, dxf, mat } = r;
  return { cfg, sec: { P: sec.P, L: sec.L, H: sec.H, grande: sec.grande }, unidad: pre.unidad, base: pre.base, cantidad: pre.cantidad, longitud: pre.medidas.longitud, cartelas: pre.cartelas, material: mat.nombre, dxf };
}
// Cálculo común de una línea: { cfg, sec, pre, mat, dxf, errores } o { error, errores }.
function calcular(cfgCliente, tar, premarcos = {}, { dxf: conDxf = false } = {}) {
  const cfg = limpiarCfg(cfgCliente || {});
  if (!Number.isInteger(cfg.cantidad)) return { error: 'cantidad no válida', errores: ['Cantidad: número entero'] };
  if (cfg.premarco && !esCatalogo(cfg.premarco) && !(premarcos && premarcos[cfg.premarco])) return { error: 'falta el perfil del premarco', errores: [`Premarco «${cfg.premarco}»: no está en el catálogo (${CATALOGO.map(p => p.id).join(', ')})`] };
  registrarPremarcos(id => (premarcos && Object.prototype.hasOwnProperty.call(premarcos, id) ? premarcos[id] : null));
  try {
    const err = validar(cfg, tar.limites);
    if (err.length) return { error: err.join(' · '), errores: err };
    const sec = seccion(cfg);
    const pre = presupuesto(sec, cfg, tar);
    if (!(pre.base > 0)) return { error: 'importe no válido', errores: ['importe no válido'] };
    let dxf = null;
    if (conDxf) { try { dxf = aBytes(dxfSeccion(sec, { ...cfg, catalogoPlacas: tar.placasYeso || {}, fecha: new Date().toLocaleDateString('es-ES') })); } catch (e) { dxf = null; } }
    return { cfg, sec, pre, dxf, mat: material(tar, cfg.material) };
  } catch (e) {
    return { error: e.message || 'configuración no válida', errores: [e.message || 'configuración no válida'] };
  } finally { registrarPremarcos(() => null); }
}

// =========================== API PÚBLICA DE CONSULTA (/api/v1/cajon/…) ===========================
// Solo lectura: precio orientativo, acústica, CO₂ y DXF de una configuración, con el MISMO código que la web.
// Sin cálculo térmico (2D, demasiado pesado para el servidor): U y fRsi se calculan en la web.
const r2 = v => Math.round(v * 100) / 100, r1 = v => Math.round(v * 10) / 10;
const SI = v => ['1', 'true', 'si', 'sí', 'yes'].includes(String(v).trim().toLowerCase());
const BOOLS = ['personalizada', 'grande', 'pyl'];
export const PARAMETROS_CAJON = ['ancho', 'alto', 'apoyoIzq', 'apoyoDer', 'personalizada', 'grande', 'P', 'L', 'H', 'testero', 'material', 'cantidad',
  'pyl', 'pylCapas', 'pylEspesor', 'pylTipo', 'lamina', 'premarco', 'recSup', 'recInt', 'recExt', 'referencia'];
// Configuración por defecto: la misma que abre la web (app.js → defecto())
export const defectoCajon = tar => ({ lamina: 0, premarco: '', recSup: 0, recInt: 0, recExt: 0, pylCapas: 1, pylEspesor: 12.5, pylTipo: 'estandar',
  ...(tar.porDefecto || {}), H: (tar.porDefecto || {}).H || H0, referencia: '' });
// Parámetros de la URL (texto) → configuración. Devuelve { cfg, desconocidos }.
export function cfgDeConsulta(params, tar) {
  const c = defectoCajon(tar), desconocidos = [];
  for (const [k, v] of params) {
    if (!PARAMETROS_CAJON.includes(k)) { desconocidos.push(k); continue; }
    c[k] = BOOLS.includes(k) ? SI(v) : v;
  }
  if (c.grande) c.personalizada = true;
  if (c.personalizada && !(params.has('H') && String(params.get('H')).trim())) { const h = alturaMedida(Number(c.P), Number(c.L), !!c.grande); if (Number.isFinite(h)) c.H = h; }   // a medida: altura según la profundidad y la pared
  delete c.muro; delete c.camara;
  return { cfg: c, desconocidos };
}
// Enlace que abre la web con esta configuración (la web lee la configuración del #hash)
export function enlaceWeb(cfg, base = 'https://aislantech.es/presupuestador-cajon/') {
  const q = new URLSearchParams();
  for (const k of PARAMETROS_CAJON) if (cfg[k] !== undefined && cfg[k] !== '') q.set(k, typeof cfg[k] === 'boolean' ? (cfg[k] ? '1' : '0') : String(cfg[k]));
  return `${base}#${q.toString()}`;
}
const serieDe = c => (c.grande ? 'gran formato' : c.personalizada ? 'personalizada' : 'catálogo');
const AVISO_PRECIO_DEFECTO = 'No se ha podido leer la tarifa vigente: precio calculado con la tarifa de referencia. Confírmalo en https://aislantech.es/presupuestador-cajon/ antes de usarlo.';
const AVISO_PRECIO = 'Precio de la tarifa vigente (fecha en «tarifa.actualizada»): es el que se cobra al hacer el pedido en https://aislantech.es/presupuestador-cajon/ mientras no cambie la tarifa. Las secciones personalizadas y de gran formato se revisan técnicamente antes de fabricar. Condiciones: https://aislantech.es/condiciones-contratacion.html';

// Respuesta de /api/v1/cajon/cotizar. info: { actualizado, origen, api } (fecha y origen de la tarifa, URL base de la API)
export function cotizarCajon(params, tar, info = {}) {
  const { cfg: entrada, desconocidos } = cfgDeConsulta(params, tar);
  const avisos = desconocidos.length ? [`Parámetros desconocidos (no se han usado): ${desconocidos.join(', ')}`] : [];
  if (!params.has('ancho') || String(params.get('ancho')).trim() === '') return { status: 400, cuerpo: { error: 'Falta el parámetro «ancho» (ancho del hueco en mm).', ayuda: `${info.api || ''}/api/v1/cajon/opciones`, avisos } };
  const r = calcular(entrada, tar, {}, { dxf: false });
  if (r.error) return { status: 400, cuerpo: { error: 'Configuración no válida', detalles: r.errores, ayuda: `${info.api || ''}/api/v1/cajon/opciones`, avisos } };
  const { cfg, sec, pre, mat } = r;
  const { acustica, co2 } = fichaCajon(sec, cfg, tar);
  const T = totalPresupuesto([pre.base], tar), pl = placaDe(cfg, tar.placasYeso || {});
  const consulta = new URLSearchParams(); for (const k of PARAMETROS_CAJON) if (cfg[k] !== undefined && cfg[k] !== '' && !(k === 'premarco' && !cfg[k])) consulta.set(k, typeof cfg[k] === 'boolean' ? (cfg[k] ? '1' : '0') : String(cfg[k]));
  if (cfg.premarco === '') consulta.delete('premarco');
  return { status: 200, cuerpo: {
    producto: 'Cajón túnel para persiana enrollable, a medida (EPS, perfiles T de acero galvanizado, testeros de OSB)',
    fabricante: 'Aislantech',
    configuracion: { ...cfg, serie: serieDe(cfg), longitud_mm: pre.medidas.longitud, seccion_mm: { P: sec.P, H: sec.H, L: sec.L, envolvente: { ancho: r1(sec.envolvente.ancho), alto: r1(sec.envolvente.alto) } },
      material_nombre: mat.nombre, placa_yeso: pl ? `${pl.texto} (de obra: no se suministra ni se cobra; solo entra en los cálculos)` : 'sin placa' },
    precio: { moneda: tar.moneda || 'EUR', unidad_sin_iva: pre.unidad, cantidad: pre.cantidad, base_sin_iva: T.base, iva_porcentaje: r2((tar.iva || 0) * 100), iva: T.iva, total_con_iva: T.total,
      incluye: `Cajones fabricados. Sin transporte (ver «entrega»).${typeof (tar.flecha || {}).cartela_ud === 'number' ? ` Sin cartelas al forjado (${tar.flecha.cartela_ud} €/ud. sin IVA${typeof tar.flecha.cartelaAlta_ud === 'number' ? `; ${tar.flecha.cartelaAlta_ud} € si pasa de ${tar.flecha.cartelaAltaDesde} mm de alto` : ''}): la web calcula cuántas hacen falta.` : ''}`, tarifa: { origen: info.origen || null, actualizada: info.actualizado || null }, aviso: info.origen === 'tarifa por defecto' ? AVISO_PRECIO_DEFECTO : AVISO_PRECIO },
    entrega: { plazo: '2 semanas desde la confirmación del pago', modos: ENTREGAS_CAJON, envio_gratis_barcelona_desde_sin_iva: minimoEnvioBarcelona(tar),
      nota: 'Envío gratuito a la provincia de Barcelona (CP 08xxx) desde el mínimo; si no, recogida en taller o transporte a consultar (info@aislantech.es).' },
    acustica: acustica ? { Dn_e_A_dB: acustica.fiable ? Math.round(acustica.Dne) : null, RA_dB: acustica.fiable ? r1(acustica.RA) : null, estimable: acustica.fiable,
      masa_pared_interior_kg_m2: r1(acustica.mInf), metodo: 'Ley de masa (DB-HR) normalizada a 10 m²', aviso: AVISO_ACUSTICA } : null,
    co2: co2 ? { kg_co2e_por_unidad: r2(co2.co2), kg_co2e_total: r2(co2.co2 * pre.cantidad), masa_kg_por_unidad: r2(co2.kg), alcance: 'A1-A3 (cuna a puerta)',
      materiales: co2.filas.map(f => ({ material: f.nombre, kg: Math.round(f.kg * 1000) / 1000, factor_kg_co2e_kg: FACTORES_CO2[f.materialId], kg_co2e: r2(f.co2) })),
      aviso: 'Factores genéricos (no son DAP del producto). No incluye placa de yeso, cola, tornillos, embalaje ni transporte. Detalle y fuentes: https://aislantech.es/Calculadora%20de%20CO2.html' } : null,
    termico: { calculado: false, nota: 'U y fRsi (Aislantherm v2, cálculo 2D) se calculan en la web: abre «enlaces.presupuestador».' },
    enlaces: { presupuestador: enlaceWeb(cfg), anadir_al_presupuesto: enlaceLineas([cfgEnlace(cfg)], CLAVES_ENLACE), dxf: `${info.api || ''}/api/v1/cajon/dxf?${consulta.toString()}`, condiciones: 'https://aislantech.es/condiciones-contratacion.html', opciones: `${info.api || ''}/api/v1/cajon/opciones` },
    avisos,
  } };
}
// Datos de la flecha (marco de la ventana, revoco, cartelas, salida): la API no los calcula ni los cobra; viajan en el
// enlace de presupuesto para que la web calcule la flecha y las cartelas al forjado con ellos.
export const PARAMETROS_FLECHA = ['marco', 'inercia', 'inerciaMat', 'revoco', 'cartelas', 'salida'];
const CLAVES_ENLACE = [...PARAMETROS_CAJON, ...PARAMETROS_FLECHA];
const cfgEnlace = c => { const o = {}; for (const k of CLAVES_ENLACE) if (c[k] !== undefined && c[k] !== '' && c[k] !== null && !(k === 'premarco' && !c[k])) o[k] = c[k]; return o; };

// Presupuesto de varias líneas (/api/v1/cajon/presupuesto?lineas=…): precio de cada línea, totales, entrega y el enlace que
// abre la web con todas las líneas cargadas. La web es donde una persona revisa el presupuesto y hace el pedido.
// busqueda: la query SIN decodificar (url.search), porque una «,» codificada (%2C) es un dato y no separa campos.
export function presupuestoCajon(busqueda, tar, info = {}) {
  const params = new URLSearchParams(busqueda);
  return presupuestoDeLineas(lineasDeEnlace(valorCrudo(busqueda)), params, tar, info);
}
// Lo mismo con las líneas como objetos { ancho: 1400, P: 270, … } (servidor MCP)
export function presupuestoDeObjetos(objetos, viento, tar, info = {}) {
  const qs = (Array.isArray(objetos) ? objetos : []).map(o => { const q = new URLSearchParams(); for (const [k, v] of Object.entries(o || {})) if (v !== undefined && v !== null) q.set(k, typeof v === 'boolean' ? (v ? '1' : '0') : String(v)); return q; });
  const p = new URLSearchParams(); for (const k of VIENTO_ENLACE) if (viento && viento[k] !== undefined && viento[k] !== null) p.set(k, String(viento[k]));
  return presupuestoDeLineas(qs, p, tar, info);
}
function presupuestoDeLineas(qs, params, tar, info) {
  const ayuda = `${info.api || ''}/api/v1/cajon/opciones`;
  if (!qs.length) return { status: 400, cuerpo: { error: 'Falta el parámetro «lineas»: líneas separadas por «;», campos por «,» y clave:valor (ejemplo: lineas=ancho:1400,P:270,L:35,cantidad:4;ancho:1800,cantidad:2).', ayuda } };
  if (qs.length > MAX_LINEAS_ENLACE) return { status: 400, cuerpo: { error: `Como máximo ${MAX_LINEAS_ENLACE} líneas por presupuesto.`, ayuda } };
  const lineas = [], errores = [], bases = [], paraEnlace = [], avisos = [];
  const desconocidosGlobales = [...params.keys()].filter(k => k !== 'lineas' && !VIENTO_ENLACE.includes(k));
  if (desconocidosGlobales.length) avisos.push(`Parámetros desconocidos (no se han usado): ${desconocidosGlobales.join(', ')}`);
  qs.forEach((q, i) => {
    const flecha = {}; for (const k of PARAMETROS_FLECHA) if (q.has(k)) { flecha[k] = q.get(k); q.delete(k); }
    if (!q.has('ancho') || !String(q.get('ancho')).trim()) { errores.push({ linea: i + 1, detalles: ['Falta «ancho» (ancho del hueco en mm)'] }); return; }
    const { cfg: entrada, desconocidos } = cfgDeConsulta(q, tar);
    if (desconocidos.length) avisos.push(`Línea ${i + 1}: parámetros desconocidos (no se han usado): ${desconocidos.join(', ')}`);
    const r = calcular(entrada, tar, {}, { dxf: false });
    if (r.error) { errores.push({ linea: i + 1, detalles: r.errores }); return; }
    const { cfg, sec, pre } = r;
    bases.push(pre.base); paraEnlace.push({ ...cfgEnlace(cfg), ...flecha });
    lineas.push({ linea: i + 1, referencia: cfg.referencia || '', serie: serieDe(cfg), seccion_mm: { P: sec.P, H: sec.H, L: sec.L }, ancho_hueco_mm: cfg.ancho, longitud_mm: pre.medidas.longitud,
      cantidad: pre.cantidad, unidad_sin_iva: pre.unidad, importe_sin_iva: pre.base, revision_tecnica: !!(cfg.personalizada || cfg.grande) });
  });
  if (errores.length) return { status: 400, cuerpo: { error: 'Hay líneas no válidas: corrígelas y vuelve a pedir el presupuesto.', errores, ayuda, avisos } };
  const T = totalPresupuesto(bases, tar), minimo = minimoEnvioBarcelona(tar), viento = {};
  for (const k of VIENTO_ENLACE) if (params.has(k) && String(params.get(k)).trim()) viento[k] = String(params.get(k)).trim();
  return { status: 200, cuerpo: {
    producto: 'Cajón túnel para persiana enrollable, a medida', fabricante: 'Aislantech', lineas,
    totales: { moneda: tar.moneda || 'EUR', base_sin_iva: T.base, iva_porcentaje: r2((tar.iva || 0) * 100), iva: T.iva, total_con_iva: T.total, unidades: lineas.reduce((a, l) => a + l.cantidad, 0),
      incluye: 'Cajones fabricados. Sin transporte (ver «entrega») ni cartelas al forjado: la web calcula la flecha y añade las cartelas que hagan falta, con su precio.',
      tarifa: { origen: info.origen || null, actualizada: info.actualizado || null }, aviso: info.origen === 'tarifa por defecto' ? AVISO_PRECIO_DEFECTO : AVISO_PRECIO },
    entrega: { plazo: '2 semanas desde la confirmación del pago', envio_gratis_barcelona_desde_sin_iva: minimo, envio_gratis_barcelona_posible: T.base >= minimo,
      nota: T.base >= minimo ? 'Con este importe, el envío a la provincia de Barcelona (CP 08xxx) es gratuito. Fuera de ella: recogida en taller o transporte a consultar.' : `Por debajo de ${minimo} € sin IVA: recogida en taller o transporte a consultar (info@aislantech.es).` },
    enlaces: { presupuesto_web: enlaceLineas(paraEnlace, CLAVES_ENLACE, viento), condiciones: 'https://aislantech.es/condiciones-contratacion.html', opciones: ayuda },
    como_pedir: 'Abre «enlaces.presupuesto_web»: la web carga todas las líneas en el presupuesto, calcula la térmica, la flecha y las cartelas, y allí la persona revisa, acepta las condiciones y paga. Esta API no hace pedidos.',
    avisos,
  } };
}

// DXF de la sección: { status, bytes, nombre } o { status, cuerpo } si la configuración no vale
export function dxfCajon(params, tar, info = {}) {
  const { cfg: entrada } = cfgDeConsulta(params, tar);
  if (!params.has('ancho') || String(params.get('ancho')).trim() === '') return { status: 400, cuerpo: { error: 'Falta el parámetro «ancho» (ancho del hueco en mm).', ayuda: `${info.api || ''}/api/v1/cajon/opciones` } };
  const r = calcular(entrada, tar, {}, { dxf: true });
  if (r.error || !r.dxf) return { status: 400, cuerpo: { error: 'Configuración no válida', detalles: r.errores || ['No se ha podido generar el DXF'] } };
  const { sec, pre } = r;
  return { status: 200, bytes: r.dxf, nombre: `cajon_tunel_${sec.grande ? 'GF_' : ''}P${sec.P}_L${sec.L}_H${sec.H}_${pre.medidas.longitud}mm.dxf` };
}
// Catálogo con precios de referencia (una unidad, opciones por defecto) para /catalogo/cajon
export const ANCHOS_CATALOGO = [800, 1200, 1600, 2000, 2400, 3000];
export function catalogoCajon(tar, info = {}) {
  const series = [];
  for (const P of OPCIONES.P) for (const L of OPCIONES.L) {
    if (NO_VALIDAS.some(n => n.P === P && n.L === L)) continue;
    const precios = ANCHOS_CATALOGO.map(ancho => { const r = calcular({ ...defectoCajon(tar), ancho, P, L, personalizada: false, grande: false, cantidad: 1 }, tar, {}, { dxf: false }); return r.error ? null : { ancho, longitud: r.pre.medidas.longitud, unidad_sin_iva: r.pre.unidad }; }).filter(Boolean);
    const sec = seccion({ ...defectoCajon(tar), P, L, H: alturaCatalogo(P) });
    series.push({ sku: `CT-P${P}-L${L}`, P, L, H: alturaCatalogo(P), camara_rollo_mm: sec && sec.rollo ? r1(sec.rollo.D) : null, envolvente_mm: sec && sec.envolvente ? { ancho: r1(sec.envolvente.ancho), alto: r1(sec.envolvente.alto) } : null,
      precios, cotizar: `${info.api || ''}/api/v1/cajon/cotizar?ancho=1400&P=${P}&L=${L}`, web: enlaceWeb({ ancho: 1400, P, L }) });
  }
  return { series, anchos: ANCHOS_CATALOGO, moneda: tar.moneda || 'EUR', iva_porcentaje: r2((tar.iva || 0) * 100), minimo_envio_barcelona: minimoEnvioBarcelona(tar),
    tarifa: { origen: info.origen || null, actualizada: info.actualizado || null }, aviso: info.origen === 'tarifa por defecto' ? AVISO_PRECIO_DEFECTO : AVISO_PRECIO };
}

// Valores admitidos, para que quien llama a la API sepa qué puede pedir
export function opcionesCajon(tar) {
  const lim = tar.limites || {};
  return {
    producto: 'Cajón túnel para persiana enrollable, a medida',
    presupuesto_varias_lineas: 'GET /api/v1/cajon/presupuesto?lineas=ancho:1400,P:270,L:35,cantidad:4;ancho:1800,P:270,L:35,cantidad:2&zona=C&entorno=IV&altura=10 · líneas separadas por «;», campos por «,», clave:valor con los mismos nombres que aquí (valores con encodeURIComponent). Devuelve el precio de cada línea, los totales y «enlaces.presupuesto_web», que abre la web con todas las líneas cargadas para que la persona revise y pida.',
    parametros_flecha: { marco: 'Marco de la ventana: alu60, alu70, alu85, pvc, nd (sin contar) o propio', inercia: 'Inercia del perfil (cm⁴), con marco=propio', inerciaMat: 'aluminio, acero o madera, con marco=propio', revoco: 'Revoco exterior con malla (mm), 0–40', cartelas: 'auto o 0–6', salida: 'ext o int (salida de la persiana)', nota: 'Solo en el presupuesto de varias líneas: viajan en el enlace para que la web calcule la flecha y las cartelas al forjado. La API no los calcula ni los cobra.' },
    viento_obra: { zona: 'A, B o C (CTE DB-SE-AE)', entorno: 'I a V', altura: 'Altura del hueco más alto (m)', nota: 'Solo en el presupuesto de varias líneas, para el cálculo de la flecha en la web.' },
    parametros: {
      ancho: `Ancho del hueco (mm), obligatorio: ${lim.anchoMin}–${lim.anchoMax}`,
      alto: 'Alto del hueco (mm), opcional: solo para comprobar la persiana en la web',
      apoyoIzq: `Apoyo izquierdo (mm): ${lim.apoyoMin}–${lim.apoyoMax}. Por defecto ${(tar.porDefecto || {}).apoyoIzq}`,
      apoyoDer: `Apoyo derecho (mm): ${lim.apoyoMin}–${lim.apoyoMax}. Por defecto ${(tar.porDefecto || {}).apoyoDer}`,
      longitud: `Longitud total = ancho + apoyos, máximo ${lim.longitudMax} mm`,
      P: `Profundidad (mm). Catálogo: ${OPCIONES.P.join(', ')}. Personalizada: ${LIMITES_PERSONALIZADA.P.join('–')}. Gran formato: ${LIMITES_GRANDE.P.join('–')}`,
      L: `Pared interior mínima frente al rollo (mm). Catálogo: ${OPCIONES.L.join(', ')}. Personalizada / gran formato: ${LIMITES_PERSONALIZADA.L.join('–')}`,
      H: `Altura (mm). Catálogo: ${OPCIONES.P.map(P => `${alturaCatalogo(P)} con P ${P}`).join(', ')}. Personalizada (${LIMITES_PERSONALIZADA.H.join('–')}) y gran formato (${LIMITES_GRANDE.H.join('–')}): si no se indica, igual a la profundidad`,
      combinaciones_no_disponibles_catalogo: NO_VALIDAS,
      personalizada: '1 para medidas fuera de catálogo (P, L, H libres dentro de los límites; recargo y revisión técnica)',
      grande: '1 para gran formato (implica personalizada)',
      testero: `Espesor del testero de OSB (mm): ${OPCIONES.testero.join(' o ')}`,
      material: (tar.materiales || []).map(m => ({ id: m.id, nombre: m.nombre, lambda: m.lambda })),
      lamina: `Lámina acústica (mm): 0 (sin lámina) o ${LAMINA_ESPESORES.join(', ')}`,
      pyl: '1 si la cara interior lleva placa de yeso de obra (no se suministra; entra en acústica y térmica)',
      pylCapas: PLACA_CAPAS, pylEspesor: PLACA_ESPESORES, pylTipo: Object.keys({ ...PLACAS_POR_DEFECTO, ...(tar.placasYeso || {}) }),
      premarco: `Premarco metálico de catálogo sobre el que apoya el cajón (opcional): ${CATALOGO.map(p => `${p.id} (${p.nombre})`).join(', ')}`,
      recSup: `Recrecidos de EPS (mm): 0 o ${lim.recrecidoMin}–${lim.recrecidoMax}`, recInt: 'igual que recSup', recExt: 'igual que recSup',
      cantidad: `Unidades: 1–${lim.cantidadMax}`,
      referencia: 'Texto libre (máx. 60 caracteres)',
    },
    por_defecto: defectoCajon(tar),
    ejemplo: '/api/v1/cajon/cotizar?ancho=1400&P=270&L=35&lamina=5&cantidad=18',
    formatos: FORMATOS,
  };
}
export { totalesPedido };
