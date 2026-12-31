// Cálculo del presupuesto a partir de la geometría real (áreas de sección × longitudes).
// Funciones puras: son las MISMAS que debe ejecutar el servidor antes de enviar el importe a Redsys.
// Nunca hay que fiarse del importe que llega del navegador.
import { areaPieza, teselar, area, validarGeometria, validarPremarco, esCatalogo, combinacionValida, H0, ANG, RECRECIDO } from './geometria.js';
import { APOYO, m2Apoyos } from './apoyos.js';

export function material(tar, id) { return (tar.materiales || []).find(m => m.id === id) || (tar.materiales || [])[0]; }
// Material de los recrecidos: EPS grafitado (tipo Neopor) salvo que config/tarifas.js diga otro (recrecido.material).
export function materialRecrecido(tar) { return material(tar, (tar.recrecido || {}).material || 'eps_g'); }

export function medir(sec, cfg) {
  const lt = cfg.ancho + cfg.apoyoIzq + cfg.apoyoDer;                 // longitud total (mm)
  const t = cfg.testero;
  const A = {};
  for (const p of sec.piezas) A[p.id] = areaPieza(p);                // mm²
  const recs = sec.piezas.filter(p => p.recrecido);                  // recrecidos: toda la longitud, por fuera de los testeros
  const Atest = Math.abs(area(teselar(sec.testero, 0.2)));
  const lInt = lt - 2 * t;                                           // piezas entre testeros
  const m3 = mm3 => mm3 / 1e9;
  return {
    longitud: lt,
    volEPS: m3(A.paredExt * lt + (A.paredInt + A.tapa) * lInt),
    mlInserto: lt / 1000,
    nPerfiles: sec.piezas.some(p => p.id === 'perfilTInt') ? 2 : 1,                // con premarco no lleva el T interior
    mlPerfiles: (lt + (sec.piezas.some(p => p.id === 'perfilTInt') ? lInt : 0)) / 1000,
    mlAngulo: (lt + 2 * sec.H) / 1000,                               // arista superior exterior + 2 aristas verticales
    m2Testeros: 2 * Atest / 1e6,
    m2Apoyos: m2Apoyos(sec, cfg),                                    // apoyos laterales OSB 15 mm, a rectángulo completo
    volRecrecido: m3(recs.reduce((v, p) => v + A[p.id], 0) * lt),
    mlRecrecido: recs.length * lt / 1000,                             // corte y pegado: cada taco en toda la longitud
    m2Lamina: sec.lamina && sec.lamina.espesor ? sec.lamina.desarrollo * lInt / 1e6 : 0,   // cara de la pared interior entre testeros
    areaSeccion: { ...A, testero: Atest },
  };
}

export function presupuesto(sec, cfg, tar) {
  const m = medir(sec, cfg), mat = material(tar, cfg.material);
  const q = Math.max(1, Math.floor(cfg.cantidad || 1));
  const lineas = [];
  const add = (concepto, cant, ud, precio) => lineas.push({ concepto, cant, ud, precio, importe: cant * precio });
  add(`${mat.nombre} (paredes y tapa)`, m.volEPS, 'm³', mat.precio_m3 ?? tar.eps_m3);
  add('Inserto OSB 9 × 40 mm', m.mlInserto, 'm', tar.osbInserto_ml);
  add(`Perfiles T acero galvanizado 0,5 mm (${m.nPerfiles} ud${m.nPerfiles > 1 ? 's' : ''}.)`, m.mlPerfiles, 'm', tar.perfilT_ml ?? tar.pvcPerfil_ml);
  add(`Ángulo de refuerzo ${ANG.lado} × ${ANG.lado} acero galvanizado`, m.mlAngulo, 'm', tar.angulo_ml ?? 0);
  add(`Testeros OSB ${cfg.testero} mm (2 uds.)`, m.m2Testeros, 'm²', tar.testero_m2[cfg.testero]);
  add(`Apoyos laterales OSB ${APOYO.e} mm (2 uds.)`, m.m2Apoyos, 'm²', tar.testero_m2[15]);
  add('Corte CNC y montaje', m.longitud / 1000, 'm', tar.manoObra_ml);
  add('Preparación de pedido', 1, 'ud', tar.fijoUnidad);
  if (m.m2Lamina > 0) {
    const la = tar.laminaAcustica || {}, e = sec.lamina.espesor;
    add(`${la.nombre || 'Lámina acústica de alta densidad'} ${e} mm`, m.m2Lamina, 'm²', (la.precio_m2 || {})[e] ?? 0);
  }
  if (m.volRecrecido > 0) {
    const mr = materialRecrecido(tar), r = sec.rec, partes = [r.sup && `sup. ${r.sup}`, r.int && `int. ${r.int}`, r.ext && `ext. ${r.ext}`].filter(Boolean).join(' · ');
    add(`Recrecidos ${mr.nombre} (${partes} mm)`, m.volRecrecido, 'm³', mr.precio_m3 ?? tar.eps_m3);
    add('Corte y pegado de recrecidos', m.mlRecrecido, 'm', tar.recrecido_ml ?? 0);
  }
  // La placa de yeso NO se suministra ni se cobra: solo entra en el cálculo térmico.
  const coste = lineas.reduce((s, l) => s + l.importe, 0);
  const recargo = !sec.catalogo && tar.recargoPersonalizada > 0 ? tar.recargoPersonalizada : 0;
  const unidad = redondear(coste * tar.coeficienteVenta * (1 + recargo));
  // Cartelas al forjado: concepto aparte, a PVP por unidad. Sin precio en la tarifa no se suman y quedan pendientes.
  const nc = Math.max(0, Math.min(6, Math.floor(Number(cfg.nCartelas) || 0))), tf = tar.flecha || {},
    alta = sec.H + ((sec.rec && sec.rec.sup) || 0) + 20 > (tf.cartelaAltaDesde ?? 300), pc = alta && typeof tf.cartelaAlta_ud === 'number' && typeof tf.cartela_ud === 'number' ? tf.cartelaAlta_ud : tf.cartela_ud, conPrecio = typeof pc === 'number' && pc >= 0;
  const cartelas = { alta, porCajon: nc, total: nc * q, unidad: conPrecio ? pc : null, importe: conPrecio ? redondear(nc * q * pc) : 0, pendiente: nc > 0 && !conPrecio };
  const base = redondear(unidad * q + cartelas.importe);
  return { medidas: m, lineas, coste, recargo, unidad, cantidad: q, base, cartelas, moneda: tar.moneda };
}

// Precios del panel /admin/cajon (Worker): sustituyen a los de config/tarifas.js. Mismo código en la web y en el
// servidor, para que los dos calculen el mismo importe. p: respuesta de /api/precios-cajon.
export function aplicarPreciosPanel(tar, p) {
  const n = v => (typeof v === 'number' && Number.isFinite(v) ? v : undefined);
  const mats = { eps_g: n(p.eps_g_m3), eps: n(p.eps_m3) };
  tar.materiales = (tar.materiales || []).map(m => (mats[m.id] !== undefined ? { ...m, precio_m3: mats[m.id] } : m));
  for (const k of ['osbInserto_ml', 'perfilT_ml', 'angulo_ml', 'manoObra_ml', 'fijoUnidad', 'recrecido_ml', 'coeficienteVenta', 'recargoPersonalizada', 'envioBarcelonaMinimo'])
    if (n(p[k]) !== undefined) tar[k] = p[k];
  tar.testero_m2 = { ...tar.testero_m2, ...(n(p.testero15_m2) !== undefined ? { 15: p.testero15_m2 } : {}), ...(n(p.testero9_m2) !== undefined ? { 9: p.testero9_m2 } : {}) };
  const la = tar.laminaAcustica || (tar.laminaAcustica = { precio_m2: {} });
  const pl = {}; for (const e of [3, 4, 5]) if (n(p[`lamina${e}_m2`]) !== undefined) pl[e] = p[`lamina${e}_m2`];
  la.precio_m2 = { ...(la.precio_m2 || {}), ...pl };
  return tar;
}

// Entrega del pedido (sin portes en ningún caso):
//   barcelona: envío gratuito a la provincia de Barcelona (CP 08xxx) en pedidos de cajones desde envioBarcelonaMinimo € sin IVA
//   taller:    recogida en el taller de Caldes d'Estrac
//   consultar: otras provincias, o pedidos por debajo del mínimo: el transporte se presupuesta aparte y no se paga online
export const ENTREGAS_CAJON = {
  barcelona: 'Envío gratuito a la provincia de Barcelona',
  taller: "Recogida en taller (Caldes d'Estrac)",
  consultar: 'Transporte a consultar',
};
export const ENTREGAS_PAGO_ONLINE = ['barcelona', 'taller'];
export const ENVIO_BARCELONA_MINIMO = 2000;
export const minimoEnvioBarcelona = tar => tar.envioBarcelonaMinimo ?? ENVIO_BARCELONA_MINIMO;
export const esCPBarcelona = cp => /^08\d{3}$/.test(String(cp ?? '').trim());
// Motivo por el que la entrega no vale para este pedido ('' si vale). subtotal: cajones, sin IVA.
export function problemaEntrega(entrega, subtotal, cp, tar) {
  if (!ENTREGAS_CAJON[entrega]) return 'Modo de entrega no válido.';
  if (entrega !== 'barcelona') return '';
  const min = minimoEnvioBarcelona(tar);
  if (subtotal < min) return `El envío gratuito a la provincia de Barcelona es para pedidos desde ${min.toLocaleString('es-ES')} € sin IVA.`;
  if (cp !== undefined && !esCPBarcelona(cp)) return 'El envío gratuito es solo para la provincia de Barcelona (códigos postales 08xxx).';
  return '';
}
export function totalesPedido(bases, tar, entrega) {
  const portes = 0;
  const subtotal = redondear(bases.reduce((s, b) => s + b, 0));
  return { subtotal, portes, ...totalPresupuesto([subtotal, portes], tar) };
}

// Total de un presupuesto de varias líneas: IVA sobre la suma de bases.
export function totalPresupuesto(bases, tar) {
  const base = redondear(bases.reduce((s, b) => s + b, 0));
  const iva = redondear(base * tar.iva);
  return { base, iva, total: redondear(base + iva) };
}

export const redondear = v => Math.round(v * 100) / 100;

export function validar(cfg, lim) {
  const e = [];
  const ent = (v, n, a, b) => { if (!Number.isFinite(v) || v < a || v > b) e.push(`${n}: entre ${a} y ${b} mm`); };
  ent(cfg.ancho, 'Ancho del hueco', lim.anchoMin, lim.anchoMax);
  ent(cfg.apoyoIzq, 'Apoyo izquierdo', lim.apoyoMin, lim.apoyoMax);
  ent(cfg.apoyoDer, 'Apoyo derecho', lim.apoyoMin, lim.apoyoMax);
  const lt = cfg.ancho + cfg.apoyoIzq + cfg.apoyoDer;
  if (Number.isFinite(lt) && lt > lim.longitudMax) e.push(`Longitud total ${lt} mm: supera el máximo de fabricación (${lim.longitudMax} mm)`);
  const rMin = lim.recrecidoMin ?? RECRECIDO.min, rMax = lim.recrecidoMax ?? RECRECIDO.max;
  for (const [k, n] of [['recSup', 'Recrecido superior'], ['recInt', 'Recrecido interior'], ['recExt', 'Recrecido exterior']]) {
    const v = cfg[k] ?? 0;
    if (!(v === 0 || (Number.isFinite(v) && v >= rMin && v <= rMax))) e.push(`${n}: 0 (sin recrecido) o entre ${rMin} y ${rMax} mm`);
  }
  if (cfg.personalizada) e.push(...validarGeometria(cfg));
  else if (!combinacionValida(cfg.P, cfg.L)) e.push(`Profundidad ${cfg.P} mm con pared interior ${cfg.L} mm: combinación no disponible en catálogo`);
  e.push(...validarPremarco(cfg));
  if (!(cfg.cantidad >= 1 && cfg.cantidad <= lim.cantidadMax)) e.push(`Cantidad: entre 1 y ${lim.cantidadMax}`);
  return e;
}
export { esCatalogo, H0 };
