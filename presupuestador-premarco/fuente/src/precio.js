// Presupuesto de una línea (una sección de funda × número de barras de 2 m). Funciones puras: las MISMAS que debe ejecutar el servidor
// antes de enviar el importe a Redsys. Nunca hay que fiarse del importe que llega del navegador.
import { areaMulti, piezaPrincipal } from './geometria.js';

export function material(tar, id) { return (tar.materiales || []).find(m => m.id === id) || (tar.materiales || [])[0]; }
export const redondear = v => Math.round(v * 100) / 100;

// Venta por barras de 2 m (no por ventana). cfg: { barras, escuadras, fijaciones, relleno, material }
// fijaciones vacío (no numérico) = sugeridas: una cada «separacion» mm de barra (4 por barra de 2 m con 500 mm).
export const fijacionesSugeridas = (barras, tar) => Math.max(0, Math.floor(barras || 0)) * Math.ceil((tar.barra || 2000) / ((tar.accesorios || {}).separacion || 500));
export function medir(sec, cfg, tar) {
  const barra = tar.barra || 2000;
  const barras = Math.max(1, Math.floor(cfg.barras || 1));
  const area = cfg.relleno === false ? areaMulti(piezaPrincipal(sec.funda)) : sec.area;          // mm²
  const escuadras = Math.max(0, Math.floor(cfg.escuadras || 0));
  const fijaciones = Number.isFinite(cfg.fijaciones) ? Math.max(0, Math.floor(cfg.fijaciones)) : fijacionesSugeridas(barras, tar);
  return {
    cantidad: barras, barras, barra, areaSeccion: area,
    volBarras: area * barra * barras / 1e9,                                                      // m³ de EPS
    metros: barras * barra / 1000,
    escuadras, fijaciones,
    tornillos: escuadras * 2 + fijaciones,                                                       // 1 por fijación, 2 por escuadra
    largoTornillo: sec.ranura ? sec.ranura.tornillo : 0,
  };
}

// Precio: coste × coeficiente de venta (× recargo de perfil DXF). precioBarra = PVP de una barra de 2 m, sin accesorios.
export function presupuesto(sec, cfg, tar, { perfilCatalogo = true } = {}) {
  const m = medir(sec, cfg, tar), mat = material(tar, cfg.material);
  const lineas = [];
  const add = (concepto, cant, ud, precio) => { if (cant > 0) lineas.push({ concepto, cant, ud, precio, importe: cant * precio }); };
  const costeBarra = m.areaSeccion * m.barra / 1e9 * (mat.precio_m3 ?? 0) + (tar.corteBarra ?? 0);
  add(`Barras de funda ${mat.nombre} · ${m.barra} mm (sección ${Math.round(m.areaSeccion)} mm²)`, m.barras, 'barra', costeBarra);
  add('Escuadras impresas en 3D', m.escuadras, 'ud', tar.escuadra_ud ?? 0);
  add('Fijaciones impresas en 3D', m.fijaciones, 'ud', tar.fijacion_ud ?? 0);
  add(`Tornillos autotaladrantes${m.largoTornillo ? ` Ø${(tar.accesorios || {}).tornilloDiam ?? 4.2} × ${m.largoTornillo} mm` : ''}`, m.tornillos, 'ud', tar.tornillo_ud ?? 0);
  add('Preparación de pedido', 1, 'ud', tar.fijoLinea ?? 0);
  const coste = lineas.reduce((s, l) => s + l.importe, 0);
  const recargo = !perfilCatalogo && tar.recargoPerfilDXF > 0 ? tar.recargoPerfilDXF : 0;
  const k = tar.coeficienteVenta * (1 + recargo);
  const pvp = l => ({ ...l, pvp: redondear(l.precio * k) });
  const lv = lineas.map(pvp);
  const base = redondear(lv.reduce((s, l) => s + l.pvp * l.cant, 0));
  return { medidas: m, lineas: lv, coste, recargo, precioBarra: redondear(costeBarra * k), unidad: redondear(costeBarra * k), cantidad: m.barras, base, moneda: tar.moneda };
}

export function totalPresupuesto(bases, tar) {
  const base = redondear(bases.reduce((s, b) => s + b, 0)), iva = redondear(base * tar.iva);
  return { base, iva, total: redondear(base + iva) };
}

export function validar(cfg, lim) {
  const e = [], entero = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
  if (!entero(cfg.barras, 1, lim.barrasMax ?? 2000)) e.push(`Barras: número entero entre 1 y ${lim.barrasMax ?? 2000}.`);
  if (!(cfg.escuadras === undefined || Number.isNaN(cfg.escuadras) || entero(cfg.escuadras, 0, 10000))) e.push('Escuadras: número entero (0 o más).');
  if (!(cfg.fijaciones === undefined || Number.isNaN(cfg.fijaciones) || entero(cfg.fijaciones, 0, 50000))) e.push('Fijaciones: número entero (0 o más), o vacío para las sugeridas.');
  return e;
}
