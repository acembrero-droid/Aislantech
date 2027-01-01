// Generador paramétrico de la sección del cajón túnel «Cajón a medida».
// Reglas deducidas del Boceto 1 de Onshape (Part Studio 81beee15d4ee9b6556837312)
// y comprobadas contra la sección real exportada (P = 250, L = 45). Unidades: mm.
//
//   x = 0 cara interior (pared gruesa), x = P cara exterior; y = 0 base, y = H coronación.
//   Círculo del rollo: tangente a 22 mm de la coronación, a L mm de la cara interior
//   y a 15 mm de la cara exterior  ->  Ø = P − L − 15.
//   Caras interiores de las paredes: x = L + 9 (interior) y x = P − 24 (exterior),
//   simétricas respecto al eje del rollo.

export const H0 = 230;                      // altura del boceto; solo si falta la profundidad
export const alturaCatalogo = P => (Number.isFinite(P) ? P : H0);   // igual a la profundidad, para que los apoyos de madera no limiten el rollo
export const OPCIONES = {
  P: [210, 250, 270],                        // PROFUNDIDAD_SISTEMA (_210, _240 -> 250, _270)
  L: [25, 35, 45],                           // List_5Ycac (_50, _60, _80): pared interior mínima
  testero: [15, 9],                          // List_7YPF: Por_defecto 15 mm / OSB3_9mm
};
// Combinaciones que en Onshape no generan geometría (comprobado renderizando las 18 combinaciones).
export const NO_VALIDAS = [{ P: 210, L: 35 }, { P: 210, L: 45 }];

// ------------------------------------------------------------------------------------------------
// Cajón sobre premarco metálico. El cajón apoya en el dintel del premarco: la base de la pared interior lleva un
// alojamiento (rebaje) de (D + holgura) × (H + holgura) enrasado con la cara interior, y el premarco sustituye al
// perfil T interior (es mucho más rígido). Los perfiles salen del presupuestador de fundas de premarco: el catálogo
// (COR-1710…) y los DXF que el cliente subió allí (mismo navegador, registrarPremarcos()).
export const PREMARCO = { holgura: 0.5, ligamento: 6 };
let premarcosExtra = () => null;
export function registrarPremarcos(fn) { premarcosExtra = fn; }
export function premarcoDe(id) {
  if (!id) return null;
  const p = perfilCatalogo(id) || premarcosExtra(id);
  if (!p) return null;
  const po = perfilOrientado(p, p.orientacion || {});
  return { id, nombre: p.nombre, po, xP: po.D + PREMARCO.holgura, yP: po.H + PREMARCO.holgura };
}
const f1 = v => (Math.round(v * 10) / 10).toString().replace('.', ',');
export function validarPremarco({ premarco, L, lamina = 0 }) {
  if (!premarco) return [];
  let pm;
  try { pm = premarcoDe(premarco); } catch (err) { return ['Premarco no válido: ' + err.message]; }
  if (!pm) return ['El premarco de esta línea no está en este navegador: súbelo en el presupuestador de fundas de premarco o elige otro.'];
  const eL = Number(lamina) || 0, libre = L + 9 - eL - pm.xP;
  if (!(libre >= PREMARCO.ligamento))
    return [`Premarco ${pm.nombre} (${f1(pm.po.D)} mm de fondo): no cabe bajo la pared interior. Hacen falta ≥ ${PREMARCO.ligamento} mm de EPS entre el alojamiento y la cámara del rollo; usa una pared interior ≥ ${Math.ceil(pm.xP + PREMARCO.ligamento + eL - 9)} mm${eL ? ' o una lámina más fina' : ''}.`];
  return [];
}

import { perfilCatalogo } from '../../../presupuestador-premarco/fuente/src/perfil.js';
import { APOYO } from './apoyos.js';
import { perfilOrientado } from '../../../presupuestador-premarco/fuente/src/geometria.js';

const D2R = Math.PI / 180;
// Constantes de la ranura de cola de milano (medidas en el boceto): ver comprobación en pruebas/.
// Ángulo de refuerzo exterior: ala, espesor de chapa y pliegue de los extremos (mm)
export const ANG = { lado: 25, e: 0.5, pliegue: 5 };
const RAN = { y1: 11.9226, y2: 10.7679, prof: 10, rLabio: 3, rFondo: 1, holgura: 0.5 };

class Trazo {
  constructor(x, y) { this.segs = []; this.x = x; this.y = y; this.x0 = x; this.y0 = y; }
  L(x, y) {
    if (Math.hypot(x - this.x, y - this.y) > 1e-9) this.segs.push({ t: 'L', x0: this.x, y0: this.y, x1: x, y1: y });
    this.x = x; this.y = y; return this;
  }
  // Arco desde el punto actual (que debe estar sobre la circunferencia) hasta el ángulo a1.
  A(cx, cy, r, a1, ccw) {
    const a0 = Math.atan2(this.y - cy, this.x - cx);
    if (Math.abs(Math.hypot(this.x - cx, this.y - cy) - r) > 1e-6) throw new Error('Arco: el punto inicial no está sobre la circunferencia');
    this.segs.push({ t: 'A', cx, cy, r, a0, a1, ccw });
    this.x = cx + r * Math.cos(a1); this.y = cy + r * Math.sin(a1); return this;
  }
  S(segs) { // añade segmentos ya construidos (deben empezar en el punto actual)
    for (const s of segs) {
      const p = inicio(s);
      if (Math.hypot(p[0] - this.x, p[1] - this.y) > 1e-6) this.L(p[0], p[1]);
      this.segs.push(s); const q = fin(s); this.x = q[0]; this.y = q[1];
    }
    return this;
  }
  cerrar() { this.L(this.x0, this.y0); return this.segs; }
}

export function inicio(s) { return s.t === 'L' ? [s.x0, s.y0] : [s.cx + s.r * Math.cos(s.a0), s.cy + s.r * Math.sin(s.a0)]; }
export function fin(s) { return s.t === 'L' ? [s.x1, s.y1] : [s.cx + s.r * Math.cos(s.a1), s.cy + s.r * Math.sin(s.a1)]; }
export function barrido(s) { // ángulo recorrido con signo (rad)
  const tau = 2 * Math.PI;
  if (s.ccw) { let d = (s.a1 - s.a0) % tau; if (d <= 1e-12) d += tau; return d; }
  let d = (s.a0 - s.a1) % tau; if (d <= 1e-12) d += tau; return -d;
}

// Simetría respecto a x = m. Con invertir = true además invierte el sentido de recorrido.
function espejo(segs, m, invertir) {
  const mir = s => s.t === 'L'
    ? { t: 'L', x0: 2 * m - s.x0, y0: s.y0, x1: 2 * m - s.x1, y1: s.y1 }
    : { t: 'A', cx: 2 * m - s.cx, cy: s.cy, r: s.r, a0: Math.PI - s.a0, a1: Math.PI - s.a1, ccw: !s.ccw };
  const rev = s => s.t === 'L'
    ? { t: 'L', x0: s.x1, y0: s.y1, x1: s.x0, y1: s.y0 }
    : { ...s, a0: s.a1, a1: s.a0, ccw: !s.ccw };
  const out = segs.map(mir);
  return invertir ? out.reverse().map(rev) : out;
}
function rect(x0, y0, x1, y1) { return new Trazo(x0, y0).L(x1, y0).L(x1, y1).L(x0, y1).cerrar(); }

// Series del cajón. «Gran formato» es el mismo cajón con la pared exterior 1,8 veces y la tapa 1,5 veces más gruesas:
//   ext:  pared exterior mínima frente al rollo (15 → 27 mm, × 1,8)  → Ø = P − L − ext, cara interior b = P − ext − 9
//   sup:  tapa mínima sobre el rollo (22 → 33 mm, × 1,5)            → centro del rollo a H − sup − r
//   tapa: espesor de la tapa (40 → 60 mm, × 1,5), con la cola de milano en su eje (H − tapa / 2)
// La cola de milano, el inserto OSB 9 × 40, los perfiles T, el ángulo y sus rebajes no cambian.
// Gran formato: siempre a medida, profundidad y altura de 280 a 380 mm (revisión técnica antes de fabricar).
export const FORMATOS = {
  estandar: { nombre: 'Estándar', ext: 15, sup: 22, tapa: 40 },
  grande: { nombre: 'Gran formato', ext: 27, sup: 33, tapa: 60 },
};
export const formatoDe = grande => (grande ? FORMATOS.grande : FORMATOS.estandar);

export function combinacionValida(P, L) { return !NO_VALIDAS.some(c => c.P === P && c.L === L); }
export function esCatalogo({ P, L, H = alturaCatalogo(P) }) { return OPCIONES.P.includes(P) && OPCIONES.L.includes(L) && H === alturaCatalogo(P) && combinacionValida(P, L); }

// Límites de las medidas personalizadas y comprobación de que las reglas del boceto siguen
// produciendo una sección coherente (no sustituye a la revisión técnica en CAD).
// Máximo 280 mm de profundidad y de altura: para más, recrecidos de EPS grafitado (ver RECRECIDO).
export const LIMITES_PERSONALIZADA = { P: [180, 280], L: [20, 100], H: [200, 280] };
export const LIMITES_GRANDE = { P: [280, 380], L: [20, 100], H: [280, 380] };
// A medida y en gran formato la altura es igual a la profundidad, o algo mayor si con la pared interior pedida el rollo tocaría
// el saliente de los apoyos de madera (15 mm): H ≥ Ø cámara + sup + 15. Siempre dentro de los límites de fabricación de la serie.
// Las líneas guardadas antes con otra altura siguen siendo válidas.
export const alturaMedida = (P, L, grande = false) => {
  const [a, b] = (grande ? LIMITES_GRANDE : LIMITES_PERSONALIZADA).H, F = formatoDe(grande), libre = Number.isFinite(L) ? P - L - F.ext + F.sup + APOYO.e : 0;
  return Number.isFinite(P) ? Math.min(b, Math.max(a, P, libre)) : NaN;
};
// Junto al pie del perfil T (x = 24) debe quedar EPS entre el perfil y la lámina.
export const EPS_MIN_PIE_LAMINA = 2;
export function validarGeometria({ P, L, H = alturaCatalogo(P), lamina = 0, grande = false }) {
  const e = [], LIM = grande ? LIMITES_GRANDE : LIMITES_PERSONALIZADA, F = formatoDe(grande);
  for (const [k, v, n] of [['P', P, 'Profundidad'], ['L', L, 'Pared interior'], ['H', H, 'Altura']])
    if (!Number.isFinite(v) || v < LIM[k][0] || v > LIM[k][1]) e.push(`${n}: entre ${LIM[k][0]} y ${LIM[k][1]} mm`);
  if (e.length) return e;
  const r = (P - L - F.ext) / 2, a = L + 9, cx = L + r, cy = H - F.sup - r;
  if (r < 50) e.push(`Cámara del rollo demasiado pequeña: Ø ${2 * r} mm (mínimo 100 mm). Aumenta la profundidad o reduce la pared interior.`);
  else {
    const d = Math.hypot(a - cx, 20 - cy);
    if (d <= r + 1) e.push('La cámara del rollo invade el arranque de las paredes: aumenta la altura o reduce el Ø de la cámara.');
    else {
      const th = Math.atan2(20 - cy, a - cx) - Math.acos(r / d);
      if (cy + r * Math.sin(th) <= 21) e.push('Geometría no válida: la cara de la pared no sube hacia la cámara. Aumenta la altura.');
    }
  }
  const eL = Number(lamina) || 0;
  if (eL > 0 && a - eL - 24 < EPS_MIN_PIE_LAMINA)
    e.push(`Lámina acústica de ${eL} mm: con pared interior de ${L} mm no queda EPS junto al perfil T. Usa una pared interior ≥ ${15 + eL + EPS_MIN_PIE_LAMINA} mm o una lámina más fina.`);
  return e;
}

// Lámina acústica de alta densidad (opcional) en la cara de la pared interior que da a la cámara del rollo.
export const LAMINA_ESPESORES = [3, 4, 5];
// La lámina sube LAMINA_SOLAPE mm por encima de la cara inferior de la tapa, por detrás del canto de la tapa, que la sujeta.
// Queda por debajo del arranque de la ranura de cola de milano (Hg − y1 = cara inferior de la tapa + 8,08 mm).
export const LAMINA_SOLAPE = 4;
// Piezas que van entre los dos testeros (el resto ocupa toda la longitud del cajón).
export const ENTRE_TESTEROS = ['paredInt', 'tapa', 'perfilTInt', 'laminaAcustica'];

// Recrecidos (tacos de EPS grafitado tipo Neopor pegados al cajón), opcionales y por este orden:
//  1) superior: sobre la coronación, ancho P (de x = 0 a x = P), alto recSup;
//  2) interior (x = −recInt … 0) y exterior (x = P … P + recExt): toda la altura, incluido el recrecido superior.
// Van de testero a testero por fuera, en toda la longitud del cajón. Espesor 0 = sin recrecido.
// Límites por defecto (mm); config/tarifas.js → limites.recrecidoMin / recrecidoMax los sustituye.
export const RECRECIDO = { claves: ['recSup', 'recInt', 'recExt'], min: 10, max: 200 };
export const espesorRec = v => (Number.isFinite(Number(v)) && Number(v) > 0 ? Number(v) : 0);

export function seccion({ P, L, H = alturaCatalogo(P), lamina: espLamina = 0, recSup = 0, recInt = 0, recExt = 0, premarco = '', grande = false }) {
  grande = !!grande;
  const F = formatoDe(grande);
  const err = [...validarGeometria({ P, L, H, lamina: espLamina, grande }), ...validarPremarco({ premarco, L, lamina: espLamina })];
  const e = LAMINA_ESPESORES.includes(Number(espLamina)) ? Number(espLamina) : 0;
  if (err.length) throw new Error(err.join(' · '));
  const a = L + 9, b = P - F.ext - 9;          // caras interiores de las paredes (estándar: b = P − 24)
  const r = (P - L - F.ext) / 2, cx = L + r, cy = H - F.sup - r;
  const Hg = H - F.tapa / 2;                    // eje de las ranuras de la tapa
  const yTapa = H - F.tapa;                     // cara inferior de la tapa
  const pm = premarco ? premarcoDe(premarco) : null, xP = pm ? pm.xP : 0, yP = pm ? pm.yP : 0;

  // --- Cara interior de la pared interior, de (a,20) a (a, Hg + y1), subiendo ---
  const qx = a, qy = 20, dx = qx - cx, dy = qy - cy, d = Math.hypot(dx, dy);
  const thT = Math.atan2(dy, dx) - Math.acos(r / d);         // punto de tangencia (lado interior)
  const thS = Math.acos((a - cx) / r);                         // corte del círculo con x = a (mitad superior)
  const cara = new Trazo(a, 20);
  cara.L(cx + r * Math.cos(thT), cy + r * Math.sin(thT));
  cara.A(cx, cy, r, thS, false);
  cara.L(a, Hg - RAN.y1);
  const nRanura = cara.segs.length;
  // ranura en cola de milano (hacia x decreciente)
  cara.A(a - RAN.rLabio, Hg - RAN.y1, RAN.rLabio, 120 * D2R, true);
  cara.L(a - 9 + RAN.rFondo * Math.cos(-60 * D2R), Hg - RAN.y2 + RAN.rFondo * Math.sin(-60 * D2R));
  cara.A(a - 9, Hg - RAN.y2, RAN.rFondo, -180 * D2R, false);
  cara.L(a - RAN.prof, Hg + RAN.y2);
  cara.A(a - 9, Hg + RAN.y2, RAN.rFondo, 60 * D2R, false);
  cara.L(a - RAN.rLabio + RAN.rLabio * Math.cos(240 * D2R), Hg + RAN.y1 + RAN.rLabio * Math.sin(240 * D2R));
  cara.A(a - RAN.rLabio, Hg + RAN.y1, RAN.rLabio, 0, true);
  const caraInt = cara.segs;                                   // (a,20) -> (a, Hg+y1)
  const ranura = caraInt.slice(nRanura);                       // (a, Hg−y1) -> (a, Hg+y1)

  // --- Lengüeta izquierda de la tapa, bajando de (a+0.5, Hg+y1) a (a+0.5, Hg−y1) ---
  const h = RAN.holgura, rl = RAN.rLabio + h, rf = RAN.rFondo - h;
  const len = new Trazo(a + h, Hg + RAN.y1);
  len.A(a - RAN.rLabio, Hg + RAN.y1, rl, 240 * D2R, false);
  len.L(a - 9 + rf * Math.cos(60 * D2R), Hg + RAN.y2 + rf * Math.sin(60 * D2R));
  len.A(a - 9, Hg + RAN.y2, rf, 180 * D2R, true);
  len.L(a - 9 - rf, Hg - RAN.y2);
  len.A(a - 9, Hg - RAN.y2, rf, 300 * D2R, true);
  len.L(a - RAN.rLabio + rl * Math.cos(120 * D2R), Hg - RAN.y1 + rl * Math.sin(120 * D2R));
  len.A(a - RAN.rLabio, Hg - RAN.y1, rl, 0, false);
  const lengIzq = len.segs;

  // --- Perfil T de acero galvanizado plegado 0,5 mm (perfil inferior), lado interior centrado en x = 12 ---
  // El contorno es el ALOJAMIENTO del boceto de Onshape (base 24 × 1, alma 2,6, cabeza 7,3 × 11,4 hueca);
  // la chapa de 0,5 mm va plegada dentro. En el cálculo térmico se usa un λ equivalente (ver termico.js).
  const clip = (s) => { // s(x) transforma la x local del clip interior
    const pts = [[0, 0], [24, 0], [24, 1], [13.3, 1], [13.3, 28.1], [15.65, 28.1], [15.65, 39.5], [8.35, 39.5], [8.35, 28.1], [10.7, 28.1], [10.7, 1], [0, 1]]
      .map(([x, y]) => [s(x), y]);
    const t = new Trazo(...pts[0]); pts.slice(1).forEach(p => t.L(...p)); return t.cerrar();
  };
  const ranuraClip = (s) => [[10.7, 1], [10.7, 28.1], [8.35, 28.1], [8.35, 39.5], [15.65, 39.5], [15.65, 28.1], [13.3, 28.1], [13.3, 1]].map(([x, y]) => [s(x), y]);

  // --- Lámina acústica: banda de espesor e pegada a la cara de la pared interior, de la base (y = 0) a la cara
  // inferior de la tapa + LAMINA_SOLAPE (sujeta por la tapa). El EPS se rebaja e mm (desfase de la cara hacia el interior) para que la
  // cámara del rollo conserve su diámetro.
  let lamina = null, caraEPS = null, desarrollo = 0;
  const yLam = yTapa + LAMINA_SOLAPE;                          // canto superior de la lámina
  if (e > 0) {
    const ux = Math.cos(thT - Math.PI / 2), uy = Math.sin(thT - Math.PI / 2);    // dirección de la tangente (hacia arriba)
    const Tq = [cx + (r + e) * Math.cos(thT), cy + (r + e) * Math.sin(thT)];     // tangencia desplazada (círculo r + e)
    const k = (a - e - Tq[0]) / ux, Qe = [a - e, Tq[1] + k * uy];               // corte con x = a − e
    const thSe = Math.acos((a - e - cx) / (r + e));
    const ySe = cy + (r + e) * Math.sin(thSe), yS = cy + r * Math.sin(thS);
    if (!(Qe[1] > 0 && Qe[1] < Tq[1] && ySe < yTapa && yS < yTapa && yLam < Hg - RAN.y1 - 1)) throw new Error('Lámina acústica: geometría no válida para esta sección');
    // contorno de la lámina: cara de la cámara subiendo, cara del EPS bajando
    lamina = new Trazo(a - e, 0).L(a, 0).L(a, 20).L(cx + r * Math.cos(thT), cy + r * Math.sin(thT)).A(cx, cy, r, thS, false)
      .L(a, yLam).L(a - e, yLam).L(a - e, ySe).A(cx, cy, r + e, thT, true).L(...Qe).cerrar();
    // cara del EPS (subiendo) que sustituye al tramo (a,0) -> (a, Hg − y1) de la cara interior
    desarrollo = 20 + Math.hypot(cx + r * Math.cos(thT) - a, cy + r * Math.sin(thT) - 20) + r * Math.abs(barrido({ t: 'A', a0: thT, a1: thS, ccw: false }))
      + (yLam - yS);
    caraEPS = new Trazo(a - e, 0).L(...Qe).L(...Tq).A(cx, cy, r + e, thSe, false).L(a - e, yLam).L(a, yLam).L(a, Hg - RAN.y1).segs;
  }

  // --- Pared interior (EPS) ---
  const pi = new Trazo(0, H - 40.5);
  if (pm) pi.L(0, yP).L(xP, yP).L(xP, 0);          // alojamiento del premarco (sustituye al perfil T interior)
  else { pi.L(0, 1); ranuraClip(x => x).forEach(p => pi.L(...p)); pi.L(24, 1).L(24, 0); }
  if (e > 0) pi.S(caraEPS).S(ranura); else pi.L(a, 0).L(a, 20).S(caraInt);
  pi.L(a, H).L(9.5, H).L(9.5, H - 40.5);
  const paredInt = pi.cerrar();

  // --- Pared exterior (EPS): simétrica de la cara interior respecto al eje del rollo ---
  const caraExtBajando = espejo(caraInt, cx, true);              // (b, Hg+y1) -> (b, 20)
  const pe = new Trazo(P, 1).L(P, H - 30).L(P - 1, H - 30).L(P - 1, H - 1).L(b, H - 1).L(b, Hg + RAN.y1)
    .S(caraExtBajando);
  if (b < P - 24 - 1e-9) pe.L(b, 0).L(P - 24, 0).L(P - 24, 1);   // gran formato: la pared exterior es más ancha que la base del perfil T
  else pe.L(b, 1);
  ranuraClip(x => P - x).reverse().forEach(p => pe.L(...p));
  const paredExt = pe.cerrar();

  // --- Tapa superior (EPS) con lengüetas y cara inferior siguiendo el rollo ---
  const ex = Math.sqrt(r * r - (yTapa - cy) ** 2);
  const tp = new Trazo(a + h, yTapa).L(cx - ex, yTapa);
  tp.A(cx, cy, r, Math.atan2(yTapa - cy, ex), false);
  tp.L(b - h, yTapa).L(b - h, Hg - RAN.y1).S(espejo(lengIzq, cx, true)).L(b - h, H - 1).L(b - 6, H - 1).L(b - 6, H).L(a + h, H)
    .L(a + h, Hg + RAN.y1).S(lengIzq);
  const tapa = tp.cerrar();

  // --- Ángulo de refuerzo exterior (acero galvanizado 0,5 mm), en el rebaje de 1 mm de la esquina superior exterior ---
  // Alas de ANG.lado enrasadas con la coronación y la cara exterior; en el extremo de cada ala, pliegue de
  // ANG.pliegue mm doblado hacia dentro (doble chapa). El rebaje del CAD mide 30 × 30 × 1 mm.
  const { lado: la, e: ea, pliegue: pl } = ANG;
  const angulo = new Trazo(P - la, H).L(P, H).L(P, H - la).L(P - 2 * ea, H - la).L(P - 2 * ea, H - la + pl).L(P - ea, H - la + pl)
    .L(P - ea, H - ea).L(P - la + pl, H - ea).L(P - la + pl, H - 2 * ea).L(P - la, H - 2 * ea).cerrar();

  // --- Testero (OSB): todo el contorno salvo la pared exterior, el inserto OSB y el apoyo lateral (bajo la cámara) ---
  const te = new Trazo(xP, 0).L(a, 0).L(a, APOYO.e).L(b, APOYO.e).L(b, 20).S(espejo(caraInt, cx, false)).L(b, H).L(9.5, H).L(9.5, H - 40.5).L(0, H - 40.5);
  if (pm) te.L(0, yP).L(xP, yP);                   // el testero también lleva el rebaje del premarco
  const testero = te.cerrar();

  const piezas = [
    { id: 'paredInt', nombre: 'Pared interior', material: 'EPS', capa: 'EPS_PARED_INTERIOR', contorno: paredInt },
    { id: 'paredExt', nombre: 'Pared exterior', material: 'EPS', capa: 'EPS_PARED_EXTERIOR', contorno: paredExt },
    { id: 'tapa', nombre: 'Tapa superior', material: 'EPS', capa: 'EPS_TAPA', contorno: tapa },
    { id: 'inserto', nombre: 'Inserto superior OSB 9 × 40', material: 'OSB', capa: 'OSB_INSERTO', contorno: rect(0, H - 40, 9, H) },
    ...(pm ? [] : [{ id: 'perfilTInt', nombre: 'Perfil T acero galvanizado 0,5 mm · lado interior', material: 'ACERO', capa: 'ACERO_PERFIL_T', contorno: clip(x => x), islas: [rect(9, 28.75, 15, 38.85)], alojamiento: true }]),
    { id: 'perfilTExt', nombre: 'Perfil T acero galvanizado 0,5 mm · lado exterior', material: 'ACERO', capa: 'ACERO_PERFIL_T', contorno: clip(x => P - x), islas: [rect(P - 15, 28.75, P - 9, 38.85)], alojamiento: true },
    ...(lamina ? [{ id: 'laminaAcustica', nombre: `Lámina acústica de alta densidad ${e} mm`, material: 'ACUSTICA', capa: 'LAMINA_ACUSTICA', contorno: lamina, espesor: e }] : []),
    { id: 'angulo', nombre: `Ángulo de refuerzo ${ANG.lado} × ${ANG.lado} acero galvanizado ${ANG.e} mm`, material: 'ACERO', capa: 'ACERO_ANGULO', contorno: angulo },
  ];
  // Premarco (de obra, no se suministra): sus cámaras son aire. sinBorde: sus aristas no son contorno del modelo térmico
  // (quedan dentro del alojamiento, que se modela como holgura de aire).
  const anilloTrazo = r => { const t = new Trazo(...r[0]); r.slice(1).forEach(q => t.L(...q)); return t.cerrar(); };
  if (pm) piezas.push({ id: 'premarco', nombre: `Premarco ${pm.nombre} (de obra, no se suministra)`, material: 'ACERO', capa: 'PREMARCO', deObra: true, sinBorde: true, islasAire: true,
    contorno: anilloTrazo(pm.po.exterior), islas: pm.po.huecos.map(anilloTrazo) });
  // --- Regiones de aire para el cálculo térmico (no son piezas) ---
  const thSup = Math.atan2(yTapa - cy, ex);                    // ángulo del corte círculo / cara inferior de la tapa
  const cam = new Trazo(a, 0).L(b, 0).L(b, 20)
    .L(2 * cx - (cx + r * Math.cos(thT)), cy + r * Math.sin(thT))
    .A(cx, cy, r, Math.PI - thS, true).L(b, yTapa).L(cx + ex, yTapa)
    .A(cx, cy, r, Math.PI - thSup, true).L(a, yTapa).L(a, cy + r * Math.sin(thS))
    .A(cx, cy, r, thT, true).L(a, 20);
  const camara = cam.cerrar();
  // holgura de la lengüeta (0,5 mm) entre ranura de la pared y lengüeta de la tapa
  const gapLeng = (top) => new Trazo(a, yTapa).L(a, Hg - RAN.y1).S(ranura).L(a, top).L(a + h, top).L(a + h, Hg + RAN.y1)
    .S(lengIzq).L(a + h, yTapa).cerrar();
  const holguras = [
    gapLeng(H),
    espejo(gapLeng(H - 1), cx, true),
    // resto del rebaje de 30 × 30 × 1 mm que no ocupa el ángulo
    rect(b - 6, H - 1, P - la, H),
    new Trazo(P - la + pl, H - ea).L(P - ea, H - ea).L(P - ea, H - la + pl).L(P - 2 * ea, H - la + pl).L(P - 2 * ea, H - 2 * ea)
      .L(P - la + pl, H - 2 * ea).cerrar(),
    rect(P - 1, H - 30, P, H - la),
    rect(9, H - 40.5, 9.5, H), rect(0, H - 40.5, 9, H - 40),   // alrededor del inserto OSB
    ...(pm ? [rect(0, 0, xP, yP)] : []),                          // alojamiento del premarco (el acero va encima: gana el polígono menor)
  ];
  // --- Recrecidos. Sus caras de contacto pasan por TODOS los vértices del cajón en esa cara, para que el modelo
  // térmico vea aristas compartidas (una arista sin pareja se tomaría como contorno adiabático interior).
  const rec = { sup: espesorRec(recSup), int: espesorRec(recInt), ext: espesorRec(recExt) };
  const Ht = H + rec.sup;
  if (rec.sup || rec.int || rec.ext) {
    const vert = [];
    for (const c of [...piezas.filter(p => !p.sinBorde).flatMap(p => [p.contorno, ...(p.islas || [])]), camara, ...holguras]) for (const sg of c) vert.push(inicio(sg), fin(sg));
    const en = (eje, v, desde, hasta) => [...new Set(vert.filter(q => Math.abs(q[eje] - v) < 1e-9).map(q => q[1 - eje]).filter(u => u > desde + 1e-9 && u < hasta - 1e-9))].sort((m, n) => m - n);
    const extra = [];
    if (rec.sup) {
      const t = new Trazo(0, H); en(1, H, 0, P).forEach(x => t.L(x, H));
      extra.push({ id: 'recSup', nombre: `Recrecido superior · taco EPS grafitado ${rec.sup} mm`, material: 'NEOPOR', capa: 'EPS_RECRECIDO', recrecido: 'sup', espesor: rec.sup,
        contorno: t.L(P, H).L(P, Ht).L(0, Ht).cerrar() });
    }
    const lado = (x) => { const ys = en(0, x, 0, Ht); if (rec.sup && !ys.includes(H)) ys.push(H); return ys.sort((m, n) => m - n); };
    if (rec.int) {
      const t = new Trazo(-rec.int, 0).L(0, 0); lado(0).forEach(y => t.L(0, y));
      extra.push({ id: 'recInt', nombre: `Recrecido interior · taco EPS grafitado ${rec.int} mm`, material: 'NEOPOR', capa: 'EPS_RECRECIDO', recrecido: 'int', espesor: rec.int,
        contorno: t.L(0, Ht).L(-rec.int, Ht).cerrar() });
    }
    if (rec.ext) {
      const t = new Trazo(P, 0).L(P + rec.ext, 0).L(P + rec.ext, Ht).L(P, Ht); lado(P).reverse().forEach(y => t.L(P, y));
      extra.push({ id: 'recExt', nombre: `Recrecido exterior · taco EPS grafitado ${rec.ext} mm`, material: 'NEOPOR', capa: 'EPS_RECRECIDO', recrecido: 'ext', espesor: rec.ext,
        contorno: t.cerrar() });
    }
    piezas.push(...extra);
  }
  const envolvente = { x0: rec.int ? -rec.int : 0, x1: P + rec.ext, y0: 0, y1: Ht, ancho: P + rec.int + rec.ext, alto: Ht };
  return { P, L, H, a, b, rollo: { cx, cy, r, D: 2 * r }, piezas, testero, abertura: { x0: a, x1: b }, aire: { camara, holguras }, lamina: { espesor: e, desarrollo, yMax: e ? yLam : 0 },
    rec, envolvente, grande, formato: F, ext: F.ext, yTapa, catalogo: !grande && esCatalogo({ P, L, H }), premarco: pm ? { id: pm.id, nombre: pm.nombre, D: pm.po.D, H: pm.po.H, xP, yP } : null };
}

// Polilínea de un contorno (para áreas, 3D y SVG). tol = longitud máx. de cuerda en mm.
export function teselar(segs, tol = 0.5) {
  const out = [];
  for (const s of segs) {
    if (s.t === 'L') { out.push([s.x0, s.y0]); continue; }
    const sw = barrido(s), n = Math.max(2, Math.ceil(Math.abs(sw) * s.r / tol));
    for (let i = 0; i < n; i++) { const t = s.a0 + sw * i / n; out.push([s.cx + s.r * Math.cos(t), s.cy + s.r * Math.sin(t)]); }
  }
  return out;
}
export function area(pts) {
  let A = 0; for (let i = 0; i < pts.length; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length]; A += x1 * y2 - x2 * y1; }
  return A / 2;
}
export function areaPieza(p, tol = 0.2) {
  // Las «islas» del clip son una línea interior del boceto; se considera la cabeza maciza.
  return Math.abs(area(teselar(p.contorno, tol)));
}
