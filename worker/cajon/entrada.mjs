// Cálculo del cajón túnel en el servidor: el MISMO código que la web (presupuestador-cajon/fuente/src).
// Se empaqueta en worker/cajon-precio.mjs con:  node worker/cajon/empaquetar.mjs
import './ventana-shim.mjs';
import '../../presupuestador-cajon/config/tarifas.js';
import { seccion, registrarPremarcos } from '../../presupuestador-cajon/fuente/src/geometria.js';
import { presupuesto, validar, aplicarPreciosPanel, totalesPedido, material, ENTREGAS_CAJON, ENTREGAS_PAGO_ONLINE, problemaEntrega } from '../../presupuestador-cajon/fuente/src/precio.js';
import { dxfSeccion, aBytes } from '../../presupuestador-cajon/fuente/src/dxf.js';
import { CATALOGO } from '../../presupuestador-premarco/fuente/src/perfil.js';

const BASE = JSON.parse(JSON.stringify(globalThis.window.AISLANTECH_TARIFAS));
if (globalThis.window && !globalThis.window.document) delete globalThis.window;

export { ENTREGAS_CAJON, ENTREGAS_PAGO_ONLINE, problemaEntrega };
export const tarifaCajon = (panel) => aplicarPreciosPanel(JSON.parse(JSON.stringify(BASE)), panel);

const NUM = ['ancho', 'alto', 'apoyoIzq', 'apoyoDer', 'P', 'L', 'H', 'testero', 'cantidad', 'lamina', 'recSup', 'recInt', 'recExt', 'pylCapas', 'pylEspesor'];
const TXT = ['material', 'premarco', 'referencia', 'camara', 'pylTipo'];
// Configuración de una línea, solo con los campos conocidos y del tipo esperado
export function limpiarCfg(c) {
  const o = {};
  for (const k of NUM) if (c[k] !== undefined && c[k] !== null && c[k] !== '') o[k] = Number(c[k]);
  for (const k of TXT) if (typeof c[k] === 'string') o[k] = c[k].slice(0, k === 'referencia' ? 60 : 80);
  o.personalizada = c.personalizada === true; o.grande = c.grande === true; o.pyl = c.pyl === true;
  o.premarco = o.premarco || ''; o.lamina = o.lamina || 0;
  for (const k of ['recSup', 'recInt', 'recExt']) o[k] = o[k] || 0;
  return o;
}
const esCatalogo = id => CATALOGO.some(p => p.id === id);

// Calcula una línea. premarcos: perfiles de premarco subidos por el cliente ({ id: perfil }), solo para esta llamada.
export function lineaCajon(cfgCliente, tar, premarcos = {}) {
  const cfg = limpiarCfg(cfgCliente || {});
  if (!Number.isInteger(cfg.cantidad)) return { error: 'cantidad no válida' };
  if (cfg.premarco && !esCatalogo(cfg.premarco) && !(premarcos && premarcos[cfg.premarco])) return { error: 'falta el perfil del premarco' };
  registrarPremarcos(id => (premarcos && Object.prototype.hasOwnProperty.call(premarcos, id) ? premarcos[id] : null));
  try {
    const err = validar(cfg, tar.limites);
    if (err.length) return { error: err.join(' · ') };
    const sec = seccion(cfg);
    const pre = presupuesto(sec, cfg, tar);
    if (!(pre.base > 0)) return { error: 'importe no válido' };
    let dxf = null;
    try { dxf = aBytes(dxfSeccion(sec, { ...cfg, catalogoPlacas: tar.placasYeso || {}, fecha: new Date().toLocaleDateString('es-ES') })); } catch (e) { dxf = null; }
    const mat = material(tar, cfg.material);
    return { cfg, sec: { P: sec.P, L: sec.L, H: sec.H, grande: sec.grande }, unidad: pre.unidad, base: pre.base, cantidad: pre.cantidad, longitud: pre.medidas.longitud, material: mat.nombre, dxf };
  } catch (e) {
    return { error: e.message || 'configuración no válida' };
  } finally { registrarPremarcos(() => null); }
}
export { totalesPedido };
