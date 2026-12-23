// Presupuesto de una línea (un tipo de hueco × cantidad). Funciones puras: las MISMAS que debe ejecutar el servidor
// antes de enviar el importe a Redsys. Nunca hay que fiarse del importe que llega del navegador.
import { piezasHueco, planCorte, escuadrasHueco, fijacionesPieza, areaMulti, piezaPrincipal } from './geometria.js';

export function material(tar, id) { return (tar.materiales || []).find(m => m.id === id) || (tar.materiales || [])[0]; }
export const redondear = v => Math.round(v * 100) / 100;

// sec: seccion(); cfg: { ancho, alto, lados, cantidad, relleno, material }; tar: config/tarifas.js
export function medir(sec, cfg, tar) {
  const q = Math.max(1, Math.floor(cfg.cantidad || 1));
  const barra = tar.barra || 2000, kerf = tar.kerf ?? 3, ac = tar.accesorios || {};
  const base = piezasHueco(cfg, sec.e);
  const piezas = base.map(p => ({ ...p, n: p.n * q, etiqueta: `${p.nombre[0]}` }));
  const plan = planCorte(piezas, { barra, kerf });
  const area = cfg.relleno === false ? areaMulti(piezaPrincipal(sec.funda)) : sec.area;          // mm²
  const fijaciones = base.reduce((t, p) => t + p.n * fijacionesPieza(p.lado, ac), 0) * q;
  return {
    cantidad: q, piezas, plan, barra, areaSeccion: area,
    barras: plan.barras.length,
    volBarras: area * barra * plan.barras.length / 1e9,                                          // m³ de EPS fabricado
    volPiezas: area * plan.lineal / 1e9,                                                         // m³ que se coloca
    cortes: plan.tramos * 2,                                                                     // dos cortes por tramo
    empalmes: plan.empalmes,
    escuadras: escuadrasHueco(cfg.lados, cfg.remate) * q,
    fijaciones,
    tornillos: (escuadrasHueco(cfg.lados, cfg.remate) * 2 * q) + fijaciones,                                // 1 por fijación, 2 por escuadra
    largoTornillo: sec.ranura ? sec.ranura.tornillo : 0,
    metros: plan.lineal / 1000,
  };
}

export function presupuesto(sec, cfg, tar, { perfilCatalogo = true } = {}) {
  const m = medir(sec, cfg, tar), mat = material(tar, cfg.material);
  const lineas = [];
  const add = (concepto, cant, ud, precio) => { if (cant > 0) lineas.push({ concepto, cant, ud, precio, importe: cant * precio }); };
  const precioBarra = m.areaSeccion * m.barra / 1e9 * (mat.precio_m3 ?? 0) + (tar.corteBarra ?? 0);
  add(`Barras de funda ${mat.nombre} · ${m.barra} mm (sección ${Math.round(m.areaSeccion)} mm²)`, m.barras, 'barra', precioBarra);
  add('Corte a inglete de piezas', m.cortes, 'corte', tar.corteInglete ?? 0);
  add('Escuadras impresas en 3D', m.escuadras, 'ud', tar.escuadra_ud ?? 0);
  add('Fijaciones laterales impresas en 3D', m.fijaciones, 'ud', tar.fijacion_ud ?? 0);
  add(`Tornillos autotaladrantes${m.largoTornillo ? ` Ø${(tar.accesorios || {}).tornilloDiam ?? 4.2} × ${m.largoTornillo} mm` : ''}`, m.tornillos, 'ud', tar.tornillo_ud ?? 0);
  add('Uniones de empalme (piezas más largas que la barra)', m.empalmes, 'ud', tar.empalme_ud ?? 0);
  add('Preparación de pedido', 1, 'ud', tar.fijoLinea ?? 0);
  const coste = lineas.reduce((s, l) => s + l.importe, 0);
  const recargo = !perfilCatalogo && tar.recargoPerfilDXF > 0 ? tar.recargoPerfilDXF : 0;
  const unidad = redondear(coste * tar.coeficienteVenta * (1 + recargo) / m.cantidad);
  return { medidas: m, lineas, coste, recargo, unidad, cantidad: m.cantidad, base: redondear(unidad * m.cantidad), moneda: tar.moneda };
}

export function totalPresupuesto(bases, tar) {
  const base = redondear(bases.reduce((s, b) => s + b, 0)), iva = redondear(base * tar.iva);
  return { base, iva, total: redondear(base + iva) };
}

export function validar(cfg, lim) {
  const e = [], ent = v => Number.isFinite(v);
  if (!ent(cfg.ancho) || cfg.ancho < lim.ladoMin || cfg.ancho > lim.ladoMax) e.push(`Ancho del premarco entre ${lim.ladoMin} y ${lim.ladoMax} mm.`);
  if (!ent(cfg.alto) || cfg.alto < lim.ladoMin || cfg.alto > lim.ladoMax) e.push(`Alto del premarco entre ${lim.ladoMin} y ${lim.ladoMax} mm.`);
  if (!ent(cfg.cantidad) || cfg.cantidad < 1 || cfg.cantidad > lim.cantidadMax || !Number.isInteger(cfg.cantidad)) e.push(`Cantidad entera entre 1 y ${lim.cantidadMax}.`);
  if (![3, 4].includes(Number(cfg.lados))) e.push('Número de lados: 3 o 4.');
  if (cfg.remate && !['funda', 'cajon'].includes(cfg.remate)) e.push('Remate superior: funda o cajón túnel.');
  return e;
}
