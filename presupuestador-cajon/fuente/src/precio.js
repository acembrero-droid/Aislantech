// Cálculo del presupuesto a partir de la geometría real (áreas de sección × longitudes).
// Función pura: es la MISMA que debe ejecutar el servidor antes de enviar el importe a Redsys.
// Nunca hay que fiarse del importe que llega del navegador.
import { areaPieza, teselar, area } from './geometria.js';

export function medir(sec, cfg) {
  const lt = cfg.ancho + cfg.apoyoIzq + cfg.apoyoDer;                 // longitud total (mm)
  const t = cfg.testero;
  const A = {};
  for (const p of sec.piezas) A[p.id] = areaPieza(p);                // mm²
  const Atest = Math.abs(area(teselar(sec.testero, 0.2)));
  const lInt = lt - 2 * t;                                           // piezas entre testeros
  const m3 = mm3 => mm3 / 1e9;
  return {
    longitud: lt,
    volEPS: m3(A.paredExt * lt + (A.paredInt + A.tapa) * lInt),
    mlInserto: lInt / 1000,
    mlPerfiles: (lt + lInt) / 1000,
    m2Testeros: 2 * Atest / 1e6,
    m2Pyl: cfg.pyl ? lt * sec.H / 1e6 : 0,
    areaSeccion: { ...A, testero: Atest },
  };
}

export function presupuesto(sec, cfg, tar) {
  const m = medir(sec, cfg);
  const q = Math.max(1, Math.floor(cfg.cantidad || 1));
  const lineas = [];
  const add = (concepto, cant, ud, precio) => lineas.push({ concepto, cant, ud, precio, importe: cant * precio });
  add('EPS (paredes y tapa)', m.volEPS, 'm³', tar.eps_m3);
  add('Inserto OSB 9 × 40 mm', m.mlInserto, 'm', tar.osbInserto_ml);
  add('Perfiles inferiores PVC (2 uds.)', m.mlPerfiles, 'm', tar.pvcPerfil_ml);
  add(`Testeros OSB ${cfg.testero} mm (2 uds.)`, m.m2Testeros, 'm²', tar.testero_m2[cfg.testero]);
  add('Corte CNC y montaje', m.longitud / 1000, 'm', tar.manoObra_ml);
  add('Preparación de pedido', 1, 'ud', tar.fijoUnidad);
  if (cfg.pyl && tar.incluirPyl) add('Placa de yeso laminado 12,5 mm', m.m2Pyl, 'm²', tar.pyl_m2);
  const coste = lineas.reduce((s, l) => s + l.importe, 0);
  const unidad = redondear(coste * tar.coeficienteVenta);
  const base = redondear(unidad * q);
  const iva = redondear(base * tar.iva);
  return { medidas: m, lineas, coste, unidad, cantidad: q, base, iva, total: redondear(base + iva), moneda: tar.moneda };
}

const redondear = v => Math.round(v * 100) / 100;

export function validar(cfg, lim, combinacionValida) {
  const e = [];
  const ent = (v, n, a, b) => { if (!Number.isFinite(v) || v < a || v > b) e.push(`${n}: entre ${a} y ${b} mm`); };
  ent(cfg.ancho, 'Ancho del hueco', lim.anchoMin, lim.anchoMax);
  ent(cfg.apoyoIzq, 'Apoyo izquierdo', lim.apoyoMin, lim.apoyoMax);
  ent(cfg.apoyoDer, 'Apoyo derecho', lim.apoyoMin, lim.apoyoMax);
  const lt = cfg.ancho + cfg.apoyoIzq + cfg.apoyoDer;
  if (Number.isFinite(lt) && lt > lim.longitudMax) e.push(`Longitud total ${lt} mm: supera el máximo de fabricación (${lim.longitudMax} mm)`);
  if (!combinacionValida(cfg.P, cfg.L)) e.push(`Profundidad ${cfg.P} mm con pared interior ${cfg.L} mm: combinación no disponible (el modelo CAD no la genera)`);
  if (!(cfg.cantidad >= 1 && cfg.cantidad <= lim.cantidadMax)) e.push(`Cantidad: entre 1 y ${lim.cantidadMax}`);
  return e;
}
