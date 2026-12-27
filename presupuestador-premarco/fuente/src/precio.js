// Presupuesto de una línea (una sección de funda × número de barras de 2 m). Funciones puras.
// Herramienta interna de presupuestos: no hay pago en línea.
import { areaMulti, piezaPrincipal } from './geometria.js';

export function material(tar, id) { return (tar.materiales || []).find(m => m.id === id) || (tar.materiales || [])[0]; }
export const redondear = v => Math.round(v * 100) / 100;
const num1 = v => String(Math.round(v * 10) / 10).replace('.', ',');

// Venta por barras de 2 m (no por ventana). cfg: { barras, escuadras, fijaciones, material }
// fijaciones vacío (no numérico) = sugeridas: una cada «separacion» mm de barra (4 por barra de 2 m con 500 mm).
export const fijacionesSugeridas = (barras, tar) => Math.max(0, Math.floor(barras || 0)) * Math.ceil((tar.barra || 2000) / ((tar.accesorios || {}).separacion || 500));
const perimetro = mp => mp.reduce((s, poly) => s + poly.reduce((t, r) => {
  let q = 0; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; q += Math.hypot(b[0] - a[0], b[1] - a[1]); } return t + q; }, 0), 0);
export function medir(sec, cfg, tar) {
  const barra = tar.barra || 2000, margen = tar.margenBloque ?? 5;
  const barras = Math.max(1, Math.floor(cfg.barras || 1));
  const piezas = sec.funda;                                                                      // una sola pieza
  const area = areaMulti(piezas);                                                                 // mm²
  let a = Infinity, b = -Infinity, c = Infinity, d = -Infinity;                                  // rectángulo envolvente de la sección
  for (const poly of piezas) for (const [u, v] of poly[0]) { a = Math.min(a, u); b = Math.max(b, u); c = Math.min(c, v); d = Math.max(d, v); }
  const rect = (b - a + 2 * margen) * (d - c + 2 * margen);                                       // + margen por lado, mm²
  const escuadras = Math.max(0, Math.floor(cfg.escuadras || 0));
  const fijaciones = Number.isFinite(cfg.fijaciones) ? Math.max(0, Math.floor(cfg.fijaciones)) : fijacionesSugeridas(barras, tar);
  return {
    cantidad: barras, barras, barra, areaSeccion: area, areaRect: rect,
    volPieza: area * barra / 1e9, volRetal: Math.max(0, rect - area) * barra / 1e9,               // m³ por barra
    corte: perimetro(piezas) / 1000,                                                              // m de contorno cortado por barra
    volBarras: area * barra * barras / 1e9,
    metros: barras * barra / 1000,
    escuadras, fijaciones,
    tornillos: escuadras * 4 + fijaciones * 2,                                                    // 2 por fijación, 4 por escuadra
    largoTornillo: sec.ranura ? sec.ranura.tornillo : 0,
  };
}

// Mismos criterios que el presupuestador de EPS grafitado a medida (presupuesto-eps-grafitado.html):
//   barra = volumen de la pieza × precioFigura + retal (rectángulo envolvente con 5 mm de margen − pieza) × precioRetal
//         + metros de contorno cortado × corteMetro + coste fijo por barra (panel /admin/fundas)
//   línea = (barra × nº de barras + manipulacionLinea) ÷ divisor × multiplicador (panel /admin/fundas);  preparacionPedido y portes, una vez por pedido (sin margen).
// Los precios vienen del mismo panel (/admin del Worker); tar.precios es la copia local por si no responde.
// Tornillos: coste unitario ÷ divisor. Escuadras y fijaciones: gramos × €/g de los distanciadores (precio de venta).
// Escuadras y fijaciones: precio de venta por gramo (como los distanciadores), sin el divisor: gramos = cm³ × densidad.
// cm3: { escuadra, fijacion } volumen de cada pieza impresa (cm³), calculado con el STL.
export const precioImpresion = (cm3, tar) => redondear(cm3 * (tar.impresion || {}).densidad * (tar.impresion || {}).porGramo);
export function presupuesto(sec, cfg, tar, { perfilCatalogo = true, cm3 = null } = {}) {
  const m = medir(sec, cfg, tar), mat = material(tar, cfg.material), f = tar.precios;
  const lineas = [];
  const add = (concepto, cant, ud, precio, sinMargen = false) => { if (cant > 0) lineas.push({ concepto, cant, ud, precio, importe: cant * precio, sinMargen }); };
  const fu = tar.fundas || { fijoBarra: 0, tornilloUd: 0 };
  const pieza = m.volPieza * f.precioFigura, retal = m.volRetal * f.precioRetal, corte = m.corte * f.corteMetro, fijo = fu.fijoBarra || 0;
  const costeBarra = pieza + retal + corte + fijo;
  add(`Barras de funda ${mat.nombre} · ${m.barra} mm (sección ${Math.round(m.areaSeccion)} mm²)`, m.barras, 'barra', costeBarra);
  const cmE = cm3 ? cm3.escuadra : 0, cmF = cm3 ? cm3.fijacion : 0, g = x => num1(x * ((tar.impresion || {}).densidad || 0));
  add(`Escuadras impresas en 3D (${g(cmE)} g)`, m.escuadras, 'ud', precioImpresion(cmE, tar), true);
  add(`Fijaciones impresas en 3D (${g(cmF)} g)`, m.fijaciones, 'ud', precioImpresion(cmF, tar), true);
  add(`Tornillos autotaladrantes${m.largoTornillo ? ` Ø${(tar.accesorios || {}).tornilloDiam ?? 4.2} × ${m.largoTornillo} mm` : ''}`, m.tornillos, 'ud', fu.tornilloUd || 0);
  add('Manipulación de la línea', 1, 'ud', f.manipulacionLinea);
  const coste = lineas.reduce((s, l) => s + l.importe, 0);
  const recargo = !perfilCatalogo && tar.recargoPerfilDXF > 0 ? tar.recargoPerfilDXF : 0;
  const mult = Number.isFinite(fu.multiplicador) && fu.multiplicador > 0 ? fu.multiplicador : 1;
  const k = (1 + recargo) / f.divisor * mult;
  const lv = lineas.map(l => ({ ...l, pvp: l.sinMargen ? l.precio : redondear(l.precio * k) }));
  const base = redondear(lineas.reduce((s, l) => s + (l.sinMargen ? l.importe : l.importe * k), 0));
  return { medidas: m, lineas: lv, coste, recargo, desgloseBarra: { pieza, retal, corte, fijo },
    precioBarra: redondear(costeBarra * k), unidad: redondear(costeBarra * k), cantidad: m.barras, base, moneda: tar.moneda };
}

// Total del pedido: líneas + preparación de pedido + portes (estos dos sin margen, como en el presupuestador de EPS).
export function totalPresupuesto(bases, tar, entrega = 'envio2m') {
  const f = tar.precios, lineas = redondear(bases.reduce((s, b) => s + b, 0));
  const preparacion = bases.length ? f.preparacionPedido : 0;
  const portes = !bases.length || entrega === 'taller' ? 0 : entrega === 'envio1m' ? f.portes1m : f.portes2m;
  const base = redondear(lineas + preparacion + portes), iva = redondear(base * tar.iva);
  return { lineas, preparacion, portes, base, iva, total: redondear(base + iva) };
}

export function validar(cfg, lim) {
  const e = [], entero = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
  if (!entero(cfg.barras, 1, lim.barrasMax ?? 2000)) e.push(`Barras: número entero entre 1 y ${lim.barrasMax ?? 2000}.`);
  if (!(cfg.escuadras === undefined || Number.isNaN(cfg.escuadras) || entero(cfg.escuadras, 0, 10000))) e.push('Escuadras: número entero (0 o más).');
  if (!(cfg.fijaciones === undefined || Number.isNaN(cfg.fijaciones) || entero(cfg.fijaciones, 0, 50000))) e.push('Fijaciones: número entero (0 o más), o vacío para las sugeridas.');
  return e;
}
